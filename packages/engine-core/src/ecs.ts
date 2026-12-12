/**
 * Structure-of-Arrays Entity Component System.
 *
 * - Every component field is a pre-allocated TypedArray of length 'capacity',
 *   indexed by the entity's slot index (pure SoA, cache friendly, transferable).
 * - Entity handles pack slot index + generation into one uint32, so a handle to
 *   a despawned (and possibly recycled) slot is detected as stale.
 * - No per-frame allocations: spawn/despawn, component add/remove and query
 *   iteration only touch pre-allocated typed arrays.
 *
 * Headless: no Three.js, no DOM.
 */
import { asEntityId, type EntityId } from "./types.js";

export const ENTITY_INDEX_BITS = 20;
export const ENTITY_GENERATION_BITS = 12;
export const ENTITY_INDEX_MASK = (1 << ENTITY_INDEX_BITS) - 1;
export const ENTITY_GENERATION_MASK = (1 << ENTITY_GENERATION_BITS) - 1;
export const MAX_ENTITY_CAPACITY = 1 << ENTITY_INDEX_BITS;
/** The null entity handle. Never returned by EcsWorld.spawn as a valid entity. */
export const NULL_ENTITY = asEntityId(0);

export const packEntityId = (index: number, generation: number): EntityId =>
  asEntityId((((generation & ENTITY_GENERATION_MASK) << ENTITY_INDEX_BITS) | (index & ENTITY_INDEX_MASK)) >>> 0);
export const entityIndex = (id: EntityId): number => id & ENTITY_INDEX_MASK;
export const entityGeneration = (id: EntityId): number => (id >>> ENTITY_INDEX_BITS) & ENTITY_GENERATION_MASK;

export type FieldKind = "f32" | "f64" | "i8" | "u8" | "i16" | "u16" | "i32" | "u32";
export interface FieldArrayMap {
  f32: Float32Array; f64: Float64Array; i8: Int8Array; u8: Uint8Array;
  i16: Int16Array; u16: Uint16Array; i32: Int32Array; u32: Uint32Array;
}
export type ComponentSchema = Readonly<Record<string, FieldKind>>;
export type ComponentFields<S extends ComponentSchema> = { readonly [K in keyof S]: FieldArrayMap[S[K]] };
type AnyTypedArray = FieldArrayMap[FieldKind];

function allocField(kind: FieldKind, n: number): AnyTypedArray {
  switch (kind) {
    case "f32": return new Float32Array(n);
    case "f64": return new Float64Array(n);
    case "i8": return new Int8Array(n);
    case "u8": return new Uint8Array(n);
    case "i16": return new Int16Array(n);
    case "u16": return new Uint16Array(n);
    case "i32": return new Int32Array(n);
    case "u32": return new Uint32Array(n);
  }
}

export interface ComponentType<S extends ComponentSchema = ComponentSchema> {
  /** Bit index of this component in entity masks. */
  readonly id: number;
  readonly name: string;
  readonly schema: S;
  /** SoA storage, indexed by entityIndex(id) or the query callback index. */
  readonly fields: ComponentFields<S>;
}

export interface EcsWorldOptions {
  /** Entity slots, pre-allocated up front. Default 4096. */
  capacity?: number;
  /** Maximum number of component types. Default 64. */
  maxComponents?: number;
}

export type QueryCallback = (index: number, id: EntityId) => void;

/** Cached component query: create once, iterate every frame without allocating. */
export class Query {
  private readonly words: Uint32Array;
  private readonly excludeWords: Uint32Array;
  constructor(private readonly world: EcsWorld, include: readonly ComponentType[], exclude: readonly ComponentType[] = []) {
    this.words = world.buildMask(include);
    this.excludeWords = world.buildMask(exclude);
  }
  matchesIndex(index: number): boolean {
    return this.world.maskMatches(index, this.words, this.excludeWords);
  }
  /** Calls fn(index, id) for every alive matching entity. Safe to despawn the current entity. */
  forEach(fn: QueryCallback): void {
    const w = this.world;
    const dense = w.denseIndices;
    for (let i = w.aliveCount - 1; i >= 0; i--) {
      if (i >= w.aliveCount) continue;
      const index = dense[i]!;
      if (w.maskMatches(index, this.words, this.excludeWords)) fn(index, w.idAtIndex(index));
    }
  }
  /** Writes matching slot indices into out; returns count (capped at out.length). */
  collect(out: Int32Array): number {
    const w = this.world;
    const dense = w.denseIndices;
    let k = 0;
    for (let i = 0; i < w.aliveCount && k < out.length; i++) {
      const index = dense[i]!;
      if (w.maskMatches(index, this.words, this.excludeWords)) out[k++] = index;
    }
    return k;
  }
  count(): number {
    const w = this.world;
    const dense = w.denseIndices;
    let k = 0;
    for (let i = 0; i < w.aliveCount; i++) if (w.maskMatches(dense[i]!, this.words, this.excludeWords)) k++;
    return k;
  }
}

/** SoA ECS world with fixed capacity and generational entity ids. */
export class EcsWorld {
  readonly capacity: number;
  readonly maxComponents: number;
  readonly maskWordCount: number;
  private readonly generations: Uint16Array;
  private readonly alive: Uint8Array;
  private readonly masks: Uint32Array;
  private readonly freeList: Int32Array;
  private freeCount = 0;
  private nextFresh = 0;
  /** Dense list of alive slot indices (swap-remove) for tight iteration. */
  readonly denseIndices: Int32Array;
  private readonly densePos: Int32Array;
  private aliveN = 0;
  private readonly components: ComponentType[] = [];
  private readonly byName = new Map<string, ComponentType>();

  constructor(options: EcsWorldOptions = {}) {
    const capacity = options.capacity ?? 4096;
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > MAX_ENTITY_CAPACITY) {
      throw new RangeError("EcsWorld capacity must be an integer in [1, " + MAX_ENTITY_CAPACITY + "]");
    }
    this.capacity = capacity;
    this.maxComponents = options.maxComponents ?? 64;
    this.maskWordCount = Math.max(1, Math.ceil(this.maxComponents / 32));
    this.generations = new Uint16Array(capacity);
    this.alive = new Uint8Array(capacity);
    this.masks = new Uint32Array(capacity * this.maskWordCount);
    this.freeList = new Int32Array(capacity);
    this.denseIndices = new Int32Array(capacity);
    this.densePos = new Int32Array(capacity).fill(-1);
  }

  get aliveCount(): number { return this.aliveN; }
  get componentCount(): number { return this.components.length; }

  registerComponent<S extends ComponentSchema>(name: string, schema: S): ComponentType<S> {
    if (this.byName.has(name)) throw new Error("Component already registered: " + name);
    if (this.components.length >= this.maxComponents) throw new RangeError("Too many component types (max " + this.maxComponents + ")");
    const fields: Record<string, AnyTypedArray> = {};
    for (const key of Object.keys(schema)) fields[key] = allocField(schema[key]!, this.capacity);
    const type = { id: this.components.length, name, schema, fields } as unknown as ComponentType<S>;
    this.components.push(type as unknown as ComponentType);
    this.byName.set(name, type as unknown as ComponentType);
    return type;
  }

  getComponent(name: string): ComponentType | undefined { return this.byName.get(name); }

  /** Spawn an entity; returns NULL_ENTITY when full. */
  spawn(): EntityId {
    let index: number;
    if (this.freeCount > 0) index = this.freeList[--this.freeCount]!;
    else if (this.nextFresh < this.capacity) {
      index = this.nextFresh++;
      this.generations[index] = 1;
    } else return NULL_ENTITY;
    this.alive[index] = 1;
    const mw = this.maskWordCount;
    this.masks.fill(0, index * mw, index * mw + mw);
    this.densePos[index] = this.aliveN;
    this.denseIndices[this.aliveN++] = index;
    return packEntityId(index, this.generations[index]!);
  }

  spawnOrThrow(): EntityId {
    const id = this.spawn();
    if (id === NULL_ENTITY) throw new RangeError("EcsWorld is full (capacity " + this.capacity + ")");
    return id;
  }

  /** True if id refers to a currently alive entity (stale handles return false). */
  isAlive(id: EntityId): boolean {
    const index = id & ENTITY_INDEX_MASK;
    return index < this.capacity && this.alive[index] === 1 &&
      this.generations[index] === ((id >>> ENTITY_INDEX_BITS) & ENTITY_GENERATION_MASK);
  }

  idAtIndex(index: number): EntityId { return packEntityId(index, this.generations[index]!); }

  despawn(id: EntityId): boolean {
    if (!this.isAlive(id)) return false;
    const index = id & ENTITY_INDEX_MASK;
    this.alive[index] = 0;
    const mw = this.maskWordCount;
    this.masks.fill(0, index * mw, index * mw + mw);
    let g = (this.generations[index]! + 1) & ENTITY_GENERATION_MASK;
    if (g === 0) g = 1;
    this.generations[index] = g;
    const pos = this.densePos[index]!;
    const lastIndex = this.denseIndices[--this.aliveN]!;
    this.denseIndices[pos] = lastIndex;
    this.densePos[lastIndex] = pos;
    this.densePos[index] = -1;
    this.freeList[this.freeCount++] = index;
    return true;
  }

  /** Attach a component (fields zeroed unless keepValues). False for stale handles. */
  addComponent(id: EntityId, type: ComponentType, keepValues = false): boolean {
    if (!this.isAlive(id)) return false;
    const index = id & ENTITY_INDEX_MASK;
    const w = index * this.maskWordCount + (type.id >>> 5);
    this.masks[w] = (this.masks[w]! | (1 << (type.id & 31))) >>> 0;
    if (!keepValues) {
      const f = type.fields as Record<string, AnyTypedArray>;
      for (const key in f) f[key]![index] = 0;
    }
    return true;
  }

  removeComponent(id: EntityId, type: ComponentType): boolean {
    if (!this.isAlive(id)) return false;
    const index = id & ENTITY_INDEX_MASK;
    const w = index * this.maskWordCount + (type.id >>> 5);
    this.masks[w] = (this.masks[w]! & ~(1 << (type.id & 31))) >>> 0;
    return true;
  }

  hasComponent(id: EntityId, type: ComponentType): boolean {
    if (!this.isAlive(id)) return false;
    const index = id & ENTITY_INDEX_MASK;
    return (this.masks[index * this.maskWordCount + (type.id >>> 5)]! & (1 << (type.id & 31))) !== 0;
  }

  query(include: readonly ComponentType[], exclude: readonly ComponentType[] = []): Query {
    return new Query(this, include, exclude);
  }

  /** @internal */
  buildMask(types: readonly ComponentType[]): Uint32Array {
    const m = new Uint32Array(this.maskWordCount);
    for (const t of types) {
      if (this.components[t.id] !== t) throw new Error("Component " + t.name + " is not registered in this world");
      m[t.id >>> 5] = (m[t.id >>> 5]! | (1 << (t.id & 31))) >>> 0;
    }
    return m;
  }

  /** @internal */
  maskMatches(index: number, include: Uint32Array, exclude: Uint32Array): boolean {
    const mw = this.maskWordCount;
    const base = index * mw;
    for (let k = 0; k < mw; k++) {
      const m = this.masks[base + k]!;
      const inc = include[k]!;
      if ((m & inc) >>> 0 !== inc || (m & exclude[k]!) !== 0) return false;
    }
    return true;
  }

  /** Despawn every entity. */
  clear(): void {
    for (let i = this.aliveN - 1; i >= 0; i--) this.despawn(this.idAtIndex(this.denseIndices[i]!));
  }
}
