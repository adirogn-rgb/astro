import { describe, expect, it } from "vitest";
import { EcsWorld, NULL_ENTITY, entityGeneration, entityIndex, packEntityId, ENTITY_GENERATION_MASK } from "./ecs.js";
import { asEntityId, type EntityId } from "./types.js";

describe("EcsWorld", () => {
  it("spawns unique, alive, non-null entities", () => {
    const w = new EcsWorld({ capacity: 8 });
    const ids = new Set<number>();
    for (let i = 0; i < 8; i++) {
      const id = w.spawn();
      expect(id).not.toBe(NULL_ENTITY);
      expect(w.isAlive(id)).toBe(true);
      ids.add(id);
    }
    expect(ids.size).toBe(8);
    expect(w.aliveCount).toBe(8);
  });
  it("returns NULL_ENTITY when full", () => {
    const w = new EcsWorld({ capacity: 2 });
    w.spawn(); w.spawn();
    expect(w.spawn()).toBe(NULL_ENTITY);
    expect(() => w.spawnOrThrow()).toThrow(RangeError);
  });
  it("despawn invalidates handle and recycles slot with new generation", () => {
    const w = new EcsWorld({ capacity: 4 });
    const a = w.spawn();
    expect(w.despawn(a)).toBe(true);
    expect(w.isAlive(a)).toBe(false);
    expect(w.despawn(a)).toBe(false);
    const b = w.spawn();
    expect(entityIndex(b)).toBe(entityIndex(a));
    expect(entityGeneration(b)).toBe(entityGeneration(a) + 1);
    expect(w.isAlive(b)).toBe(true);
    expect(w.isAlive(a)).toBe(false);
  });
  it("generation wraps but never yields NULL_ENTITY", () => {
    const w = new EcsWorld({ capacity: 1 });
    let id = w.spawn();
    for (let i = 0; i < ENTITY_GENERATION_MASK + 5; i++) {
      w.despawn(id);
      id = w.spawn();
      expect(id).not.toBe(NULL_ENTITY);
      expect(entityGeneration(id)).toBeGreaterThan(0);
    }
  });
  it("packs and unpacks ids", () => {
    const id = packEntityId(12345, 77);
    expect(entityIndex(id)).toBe(12345);
    expect(entityGeneration(id)).toBe(77);
    expect(new EcsWorld({ capacity: 4 }).isAlive(asEntityId(0xffffffff))).toBe(false);
  });
  it("stores SoA component data and zeroes on add", () => {
    const w = new EcsWorld({ capacity: 16 });
    const Pos = w.registerComponent("pos", { x: "f32", z: "f32" });
    const Hp = w.registerComponent("hp", { value: "u16" });
    expect(Pos.fields.x).toBeInstanceOf(Float32Array);
    expect(Hp.fields.value).toBeInstanceOf(Uint16Array);
    expect(Pos.fields.x.length).toBe(16);
    const e = w.spawn();
    w.addComponent(e, Pos);
    const i = entityIndex(e);
    Pos.fields.x[i] = 3.5;
    expect(w.hasComponent(e, Pos)).toBe(true);
    expect(w.hasComponent(e, Hp)).toBe(false);
    w.despawn(e);
    const e2 = w.spawn();
    expect(entityIndex(e2)).toBe(i);
    expect(w.hasComponent(e2, Pos)).toBe(false);
    w.addComponent(e2, Pos);
    expect(Pos.fields.x[i]).toBe(0);
    expect(w.addComponent(e, Pos)).toBe(false);
    expect(() => w.registerComponent("pos", { x: "f32" })).toThrow();
  });
  it("queries include/exclude sets, collect and count", () => {
    const w = new EcsWorld({ capacity: 100 });
    const A = w.registerComponent("a", { v: "i32" });
    const B = w.registerComponent("b", { v: "i32" });
    const ids: EntityId[] = [];
    for (let i = 0; i < 30; i++) {
      const e = w.spawn();
      ids.push(e);
      if (i % 2 === 0) w.addComponent(e, A);
      if (i % 3 === 0) w.addComponent(e, B);
    }
    expect(w.query([A]).count()).toBe(15);
    expect(w.query([A, B]).count()).toBe(5);
    expect(w.query([A], [B]).count()).toBe(10);
    expect(w.query([B]).collect(new Int32Array(64))).toBe(10);
    expect(w.query([B]).collect(new Int32Array(3))).toBe(3);
    w.removeComponent(ids[0]!, A);
    expect(w.query([A, B]).count()).toBe(4);
  });
  it("forEach tolerates despawning during iteration", () => {
    const w = new EcsWorld({ capacity: 50 });
    const A = w.registerComponent("a", { v: "f32" });
    for (let i = 0; i < 50; i++) w.addComponent(w.spawn(), A);
    let visited = 0;
    w.query([A]).forEach((index, id) => {
      visited++;
      if (index % 2 === 0) w.despawn(id);
    });
    expect(visited).toBe(50);
    expect(w.aliveCount).toBe(25);
    expect(w.query([A]).count()).toBe(25);
  });
  it("supports more than 32 component types", () => {
    const w = new EcsWorld({ capacity: 4, maxComponents: 40 });
    const types = Array.from({ length: 40 }, (_, i) => w.registerComponent("c" + i, { v: "u8" }));
    const e = w.spawn();
    w.addComponent(e, types[35]!);
    expect(w.hasComponent(e, types[35]!)).toBe(true);
    expect(w.hasComponent(e, types[3]!)).toBe(false);
    expect(w.query([types[35]!]).count()).toBe(1);
    expect(() => w.registerComponent("x", { v: "u8" })).toThrow(RangeError);
  });
  it("recycles capacity indefinitely; clear() empties", () => {
    const w = new EcsWorld({ capacity: 32 });
    const live: EntityId[] = [];
    for (let round = 0; round < 200; round++) {
      while (live.length < 32) live.push(w.spawn());
      for (let k = 0; k < 10; k++) w.despawn(live.splice((round * 7 + k) % live.length, 1)[0]!);
    }
    expect(w.aliveCount).toBe(live.length);
    for (const id of live) expect(w.isAlive(id)).toBe(true);
    w.clear();
    expect(w.aliveCount).toBe(0);
    for (const id of live) expect(w.isAlive(id)).toBe(false);
  });
  it("rejects invalid capacity", () => {
    expect(() => new EcsWorld({ capacity: 0 })).toThrow(RangeError);
    expect(() => new EcsWorld({ capacity: 1.5 })).toThrow(RangeError);
  });
});
