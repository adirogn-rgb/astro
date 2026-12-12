import { describe, expect, it, vi } from "vitest";
import * as THREE from "three";
import { createProceduralTextures, stripGlslComments } from "../materials/index.js";
import {
  ROAD_FRAGMENT_COLOR,
  ROAD_FRAGMENT_PARS,
  ROAD_VERTEX_MAIN,
  ROAD_VERTEX_PARS,
  STRUCT_FRAGMENT_COLOR,
  STRUCT_FRAGMENT_PARS,
  STRUCT_VERTEX_MAIN,
  buildBridgeMesh,
  buildBridgesMesh,
  buildRoadMesh,
  buildRoadNetworkMesh,
  buildUpLockedFrames,
  createBridgeStructureMaterial,
  createRoadMaterial,
  type HeightSampler,
  type RoadEra,
  type RoadNetworkInput,
  type RoadNodeInput,
} from "./index.js";

const textures = createProceduralTextures({ layerSize: 32, noiseSize: 128 });
const ERAS: RoadEra[] = ["dirt", "cobble", "asphalt"];
const flat: HeightSampler = () => 0;
const hilly: HeightSampler = (x, z) => 0.08 * x + 1.5 * Math.sin(x * 0.07) * Math.cos(z * 0.05);

function fakeShader(): THREE.WebGLProgramParametersWithUniforms {
  const lib = THREE.ShaderLib["standard"]!;
  return { vertexShader: lib.vertexShader, fragmentShader: lib.fragmentShader, uniforms: THREE.UniformsUtils.clone(lib.uniforms) } as unknown as THREE.WebGLProgramParametersWithUniforms;
}
const countSin = (s: string): number => (stripGlslComments(s).match(/\bsin\s*\(/g) ?? []).length;

function checkGeometry(g: THREE.BufferGeometry): void {
  for (const name of ["position", "normal", "uv", "aRoadEra", "aRoadFlags"]) {
    const a = g.getAttribute(name);
    expect(a, name).toBeDefined();
    for (const v of a.array as Float32Array) expect(Number.isFinite(v), name).toBe(true);
  }
  const vc = g.getAttribute("position").count;
  const idx = g.getIndex()!;
  expect(idx.count % 3).toBe(0);
  expect(idx.count).toBeGreaterThan(0);
  for (let i = 0; i < idx.count; i++) expect(idx.getX(i)).toBeLessThan(vc);
}

/** Every ground triangle faces up (no folded / flipped triangles). */
function allFacesUp(g: THREE.BufferGeometry): boolean {
  const p = g.getAttribute("position");
  const idx = g.getIndex()!;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < idx.count; i += 3) {
    a.fromBufferAttribute(p, idx.getX(i));
    b.fromBufferAttribute(p, idx.getX(i + 1));
    c.fromBufferAttribute(p, idx.getX(i + 2));
    const n = b.sub(a).cross(c.sub(a));
    if (n.y <= 0) return false;
  }
  return true;
}

/** Ribbon triangles (jm < 0.97) must keep one orientation of the (u,v) -> (x,z) map: no fold-over. */
function ribbonFolds(g: THREE.BufferGeometry): number {
  const p = g.getAttribute("position"), uv = g.getAttribute("uv"), f = g.getAttribute("aRoadFlags");
  const idx = g.getIndex()!;
  let pos = 0, neg = 0;
  for (let i = 0; i < idx.count; i += 3) {
    const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2);
    if (f.getX(a) >= 0.97 || f.getX(b) >= 0.97 || f.getX(c) >= 0.97) continue;
    const axz = (p.getX(b) - p.getX(a)) * (p.getZ(c) - p.getZ(a)) - (p.getZ(b) - p.getZ(a)) * (p.getX(c) - p.getX(a));
    const auv = (uv.getX(b) - uv.getX(a)) * (uv.getY(c) - uv.getY(a)) - (uv.getY(b) - uv.getY(a)) * (uv.getX(c) - uv.getX(a));
    if (Math.abs(auv) < 1e-6) continue;
    if (axz * auv > 0) pos++;
    else neg++;
  }
  return Math.min(pos, neg);
}

/** Plaza/cap triangles never paint curb/sidewalk by interpolating u across a fan: either fully inside
 *  the explicit outer band column, or entirely below the sidewalk/curb start. */
function plazaFanLeaks(g: THREE.BufferGeometry): number {
  const uv = g.getAttribute("uv"), f = g.getAttribute("aRoadFlags"), era = g.getAttribute("aRoadEra");
  const idx = g.getIndex()!;
  let leaks = 0;
  for (let i = 0; i < idx.count; i += 3) {
    const v = [idx.getX(i), idx.getX(i + 1), idx.getX(i + 2)];
    if (v.some((k) => f.getX(k) < 0.999 || f.getY(k) > 0)) continue;
    const rel = v.map((k) => {
      const hw = f.getZ(k), sw = f.getW(k), e = era.getX(k);
      const start = e > 1.5 && sw > 0 ? hw - sw : e > 0.5 ? hw - 0.24 : hw - 0.1;
      return { u: Math.abs(uv.getX(k)), start, hw };
    });
    const inBand = rel.every((r) => r.u >= r.start - 0.35 - 1e-4);
    const clear = rel.every((r) => r.u < r.start - 0.02);
    if (!inBand && !clear) leaks++;
  }
  return leaks;
}

function star(era: RoadEra, arms: number): RoadNetworkInput {
  const nodes: RoadNodeInput[] = [{ id: "c", x: 0, z: 0 }];
  const edges = [];
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * Math.PI * 2 + (arms === 3 ? 0.2 : 0);
    nodes.push({ id: "n" + i, x: Math.cos(a) * 30, z: Math.sin(a) * 30 });
    edges.push({ id: "e" + i, from: "c", to: "n" + i, era });
  }
  return { nodes, edges };
}

const T_NET = (era: RoadEra): RoadNetworkInput => ({
  nodes: [
    { id: "w", x: -30, z: 0 }, { id: "c", x: 0, z: 0 }, { id: "e", x: 30, z: 0 }, { id: "s", x: 0, z: 30 },
  ],
  edges: [
    { id: "a", from: "w", to: "c", era }, { id: "b", from: "c", to: "e", era }, { id: "c", from: "c", to: "s", era },
  ],
});

describe("road ribbons", () => {
  for (const era of ERAS) {
    it("straight / curved / L-bend " + era + " roads are finite, upward and capped", () => {
      const net: RoadNetworkInput = {
        nodes: [
          { id: "a", x: 0, z: 0 }, { id: "b", x: 40, z: 0 }, { id: "c", x: 40, z: 40 },
          { id: "d", x: -50, z: 20 }, { id: "e", x: -10, z: 60 },
        ],
        edges: [
          { id: "ab", from: "a", to: "b", era },
          { id: "bc", from: "b", to: "c", era, controlPoints: [{ x: 50, z: 20 }] },
          { id: "de", from: "d", to: "e", era, controlPoints: [{ x: -40, z: 50 }, { x: -25, z: 45 }] },
        ],
      };
      const r = buildRoadMesh(net, hilly, { material: createRoadMaterial(undefined, { textures }) });
      checkGeometry(r.geometry);
      expect(allFacesUp(r.geometry)).toBe(true);
      expect(r.stats.ribbonCount).toBe(3);
      expect(r.stats.junctionCount).toBe(0);
      expect(r.stats.deadEndCount).toBe(4); // a, c, d, e (b is a smooth degree-2 bend)
      // drape: paved vertices sit exactly lift above terrain
      const p = r.geometry.getAttribute("position");
      const f = r.geometry.getAttribute("aRoadFlags");
      for (let i = 0; i < p.count; i += 7) {
        const lift = f.getY(i) > 0.5 ? -0.03 : 0.035;
        if (f.getY(i) === 0 || f.getY(i) === 1) expect(p.getY(i) - hilly(p.getX(i), p.getZ(i))).toBeCloseTo(lift, 5);
      }
      // arc length increases along ribbons
      const uv = r.geometry.getAttribute("uv");
      let maxV = 0;
      for (let i = 0; i < uv.count; i++) maxV = Math.max(maxV, uv.getY(i));
      expect(maxV).toBeGreaterThan(39);
      r.dispose();
      expect(r.disposed).toBe(true);
    });
  }

  it("degree-2 bend is tangent-continuous (no gap between the two ribbons)", () => {
    const net: RoadNetworkInput = {
      nodes: [{ id: "a", x: 0, z: 0 }, { id: "b", x: 20, z: 0 }, { id: "c", x: 30, z: 15 }],
      edges: [{ id: "ab", from: "a", to: "b", era: "cobble" }, { id: "bc", from: "b", to: "c", era: "cobble" }],
    };
    const r = buildRoadMesh(net, flat);
    const p = r.geometry.getAttribute("position");
    const uv = r.geometry.getAttribute("uv");
    // vertices at the shared node with u = +hw: both ribbons must agree
    const hits: THREE.Vector3[] = [];
    for (let i = 0; i < p.count; i++) {
      const at = Math.hypot(p.getX(i) - 20, p.getZ(i)) ;
      if (Math.abs(uv.getX(i) - 2.6) < 1e-4 && Math.abs(at - 2.6) < 0.03) hits.push(new THREE.Vector3().fromBufferAttribute(p, i));
    }
    expect(hits.length).toBeGreaterThanOrEqual(2);
    expect(hits[0]!.distanceTo(hits[1]!)).toBeLessThan(0.08);
    r.dispose();
  });
});

describe("junction plazas & dead ends", () => {
  for (const era of ERAS) {
    for (const [label, net] of [["T", T_NET(era)], ["X", star(era, 4)], ["Y", star(era, 3)]] as const) {
      it(label + "-junction " + era, () => {
        const r = buildRoadMesh(net, hilly, { material: createRoadMaterial(undefined, { textures }) });
        checkGeometry(r.geometry);
        expect(allFacesUp(r.geometry)).toBe(true);
        expect(r.stats.junctionCount).toBe(1);
        const j = r.junctions[0]!;
        expect(j.degree).toBe(label === "X" ? 4 : 3);
        const f = r.geometry.getAttribute("aRoadFlags");
        const p = r.geometry.getAttribute("position");
        const uv = r.geometry.getAttribute("uv");
        let plaza = 0;
        const minSet = Math.min(...j.setbacks.map((s) => s.setback));
        for (const s of j.setbacks) expect(s.setback).toBeGreaterThan(1);
        for (let i = 0; i < p.count; i++) {
          if (f.getX(i) > 0.5) plaza++;
          // trimmed arms: centre-line ribbon vertices never enter the plaza
          if (f.getX(i) < 0.97 && Math.abs(uv.getX(i)) < 1e-6) {
            expect(Math.hypot(p.getX(i) - j.x, p.getZ(i) - j.z)).toBeGreaterThan(minSet - 1e-3);
          }
        }
        expect(plaza).toBeGreaterThan(20);
        expect(r.stats.deadEndCount).toBe(label === "X" ? 4 : 3);
        r.dispose();
      });
    }
  }

  it("dead-end caps are rounded and match road width", () => {
    const net: RoadNetworkInput = { nodes: [{ id: "a", x: 0, z: 0 }, { id: "b", x: 20, z: 0 }], edges: [{ id: "ab", from: "a", to: "b", era: "asphalt" }] };
    const r = buildRoadMesh(net, flat);
    expect(r.deadEnds.length).toBe(2);
    const p = r.geometry.getAttribute("position");
    let beyond = 0;
    for (let i = 0; i < p.count; i++) if (p.getX(i) < -1 || p.getX(i) > 21) beyond++;
    expect(beyond).toBeGreaterThan(10);
    for (let i = 0; i < p.count; i++) expect(p.getX(i)).toBeGreaterThan(-(4.8 + 0.35) - 1e-3);
    r.dispose();
  });
});

const river: HeightSampler = (x) => (Math.abs(x) < 8 ? -2 : 0.4);
const ravine: HeightSampler = (x) => (Math.abs(x) < 10 ? -14 + Math.abs(x) * 0.2 : x < 0 ? 3 : -1);

describe("bridges", () => {
  for (const era of ERAS) {
    for (const [label, H, water] of [["river", river, -0.6], ["ravine", ravine, undefined]] as const) {
      it(era + " bridge over " + label, () => {
        const from = { id: "a", x: -14, z: 0 };
        const to = { id: "b", x: 14, z: 3 };
        const b = buildBridgeMesh({ id: "br", from: "a", to: "b", era, isBridge: true }, from, to, H, {
          ...(water !== undefined ? { waterLevel: water } : {}),
          roadMaterial: createRoadMaterial(undefined, { textures }),
          structureMaterial: createBridgeStructureMaterial(undefined, { textures }),
        });
        checkGeometry(b.deckGeometry);
        for (const v of b.structureGeometry.getAttribute("position").array as Float32Array) expect(Number.isFinite(v)).toBe(true);
        // smooth continuous deck (no stairs): bounded slope change between samples
        for (let k = 1; k < b.profile.length; k++) {
          const a = b.profile[k - 1]!, c = b.profile[k]!;
          const ds = Math.hypot(c.x - a.x, c.z - a.z);
          expect(Math.abs(c.y - a.y)).toBeLessThan(ds * 0.8 + 1e-6);
          expect(b.deckHeightAt(c.s)).toBeCloseTo(c.y, 6);
        }
        if (label === "river") {
          const mid = b.profile[Math.floor(b.profile.length / 2)]!;
          expect(mid.y).toBeGreaterThan(-0.6 + 1.8);
        }
        // ends anchored to the banks
        expect(b.profile[0]!.y).toBeCloseTo(H(-14, 0) + 0.035, 5);
        expect(b.profile[b.profile.length - 1]!.y).toBeCloseTo(H(14, 3) + 0.035, 5);
        // posts start exactly on the deck
        const posts = b.verticals.filter((v) => v.kind === "post");
        expect(posts.length).toBeGreaterThan(4);
        for (const p of posts) {
          const yDeck = Math.min(...b.profile.map((s) => Math.abs(Math.hypot(s.x - p.x, s.z - p.z))));
          expect(yDeck).toBeLessThan(6);
          expect(p.top).toBeGreaterThan(p.bottom);
        }
        // piers reach into the ground
        for (const v of b.verticals.filter((q) => q.kind === "pier" || q.kind === "abutmentPier")) {
          expect(v.bottom).toBeCloseTo(v.groundY - 0.3, 6);
          expect(v.top).toBeGreaterThan(v.groundY);
        }
        // abutments are compact
        const abut = b.verticals.filter((v) => v.kind === "abutment");
        expect(abut.length).toBe(2);
        for (const a of abut) expect(a.top - a.bottom).toBeLessThanOrEqual(0.75 + 1e-6);
        if (label === "ravine") {
          expect(b.verticals.some((v) => v.kind === "pier" || v.kind === "abutmentPier" || v.kind === "spandrel")).toBe(true);
        }
        expect(b.instanced.length).toBeGreaterThan(0);
        for (const im of b.instanced) expect(im).toBeInstanceOf(THREE.InstancedMesh);
        const spy = vi.spyOn(b.deckGeometry, "dispose");
        b.dispose();
        b.dispose();
        expect(spy).toHaveBeenCalledTimes(1);
        expect(b.disposed).toBe(true);
      });
    }
  }

  it("up-locked frames stay orthonormal with horizontal right vectors", () => {
    const pts = [0, 1, 2, 3, 4].map((i) => new THREE.Vector3(i * 2, i * i * 0.3, i));
    for (const f of buildUpLockedFrames(pts)) {
      expect(Math.abs(f.r.y)).toBeLessThan(1e-9);
      expect(f.r.dot(f.t)).toBeCloseTo(0, 9);
      expect(f.u.dot(f.t)).toBeCloseTo(0, 9);
      expect(f.u.y).toBeGreaterThan(0);
    }
  });

  it("network: bridges start at junction plaza mouths and share materials", () => {
    const net: RoadNetworkInput = {
      nodes: [{ id: "w", x: -40, z: 0 }, { id: "c", x: -14, z: 0 }, { id: "n", x: -14, z: 25 }, { id: "e", x: 14, z: 0 }, { id: "f", x: 40, z: 0 }],
      edges: [
        { id: "a", from: "w", to: "c", era: "asphalt" },
        { id: "b", from: "c", to: "n", era: "asphalt" },
        { id: "br", from: "c", to: "e", era: "asphalt", isBridge: true },
        { id: "d", from: "e", to: "f", era: "asphalt" },
      ],
    };
    const r = buildRoadNetworkMesh(net, river, { bridge: { waterLevel: -0.6 } });
    expect(r.roads.stats.junctionCount).toBe(1);
    expect(r.roads.stats.bridgeEdgesSkipped).toBe(1);
    expect(r.bridges.bridges.length).toBe(1);
    const br = r.bridges.bridges[0]!;
    const setback = r.roads.junctions[0]!.setbacks.find((s) => s.edgeId === "br")!.setback;
    expect(br.length).toBeCloseTo(28 - setback, 1);
    expect(br.deckMesh.material).not.toBe(br.structureMesh.material);
    expect(br.deckMesh.material).toBe(r.bridges.bridges[0]!.deckMesh.material);
    r.dispose();
    expect(r.disposed).toBe(true);
    const all = buildBridgesMesh(net, river);
    expect(all.bridges.length).toBe(1);
    all.dispose();
  });
});

describe("M2 polish: junction slivers, folds, shoulders & bridgeheads", () => {
  for (const era of ERAS) {
    it("tight L-bends and hairpins never fold inner-bend vertices (" + era + ")", () => {
      const net: RoadNetworkInput = {
        nodes: [
          { id: "a", x: 0, z: 0 }, { id: "b", x: 14, z: 0 }, { id: "c", x: 14, z: 14 },
          { id: "d", x: 40, z: 0 }, { id: "e", x: 40, z: 3 },
        ],
        edges: [
          { id: "ab", from: "a", to: "b", era }, { id: "bc", from: "b", to: "c", era },
          { id: "hp", from: "d", to: "e", era, controlPoints: [{ x: 52, z: -2 }, { x: 54, z: 2 }, { x: 52, z: 5 }] },
        ],
      };
      const r = buildRoadMesh(net, hilly, { material: createRoadMaterial(undefined, { textures }) });
      checkGeometry(r.geometry);
      expect(ribbonFolds(r.geometry)).toBe(0);
      r.dispose();
    });

    it("sharp-angle (26 deg) Y- and X-junctions stay clean: no folds, no fan-interpolated curb slivers (" + era + ")", () => {
      for (const angles of [[0, 0.45, Math.PI], [0, 0.45, Math.PI, Math.PI * 1.5]]) {
        const nodes: RoadNodeInput[] = [{ id: "c", x: 0, z: 0 }];
        const edges = angles.map((a, i) => {
          nodes.push({ id: "n" + i, x: Math.cos(a) * 40, z: Math.sin(a) * 40 });
          return { id: "e" + i, from: "c", to: "n" + i, era };
        });
        const r = buildRoadMesh({ nodes, edges }, hilly, { material: createRoadMaterial(undefined, { textures }) });
        checkGeometry(r.geometry);
        expect(allFacesUp(r.geometry)).toBe(true);
        expect(ribbonFolds(r.geometry)).toBe(0);
        expect(plazaFanLeaks(r.geometry)).toBe(0);
        expect(r.stats.junctionCount).toBe(1);
        // acute pair gets a longer setback than the straight-through arm
        const sb = new Map(r.junctions[0]!.setbacks.map((s) => [s.edgeId, s.setback]));
        expect(sb.get("e1")!).toBeGreaterThan(sb.get("e2")!);
        r.dispose();
      }
    });
  }

  it("T/X junctions: no fan-interpolated curb/sidewalk inside plazas; markings ramp out before the plaza", () => {
    for (const net of [T_NET("asphalt"), star("asphalt", 4), T_NET("cobble")]) {
      const r = buildRoadMesh(net, flat);
      expect(plazaFanLeaks(r.geometry)).toBe(0);
      const f = r.geometry.getAttribute("aRoadFlags");
      const uv = r.geometry.getAttribute("uv");
      const p = r.geometry.getAttribute("position");
      const j = r.junctions[0]!;
      for (let i = 0; i < f.count; i++) {
        const jm = f.getX(i);
        if (jm >= 0.97 || Math.abs(uv.getX(i)) > 1e-6) continue;
        const dist = Math.hypot(p.getX(i) - j.x, p.getZ(i) - j.z);
        const sb = Math.max(...j.setbacks.map((s) => s.setback));
        if (dist > sb + 4 + 0.7) expect(jm).toBe(0);
      }
      r.dispose();
    }
    // shader: centre/edge lines are gone (jm >= 0.22) before the crosswalk band starts (jm 0.3)
    expect(ROAD_FRAGMENT_COLOR).toContain("noJunction = 1.0 - smoothstep( 0.1, 0.22, jm )");
    expect(ROAD_FRAGMENT_COLOR).toContain("astroBand( jm, 0.3, 0.85, jmAa )");
    expect(ROAD_FRAGMENT_COLOR).toContain("* ( 1.0 - plaza )");
  });

  it("feathered shoulders tuck under the terrain while the paved crown stays above it", () => {
    for (const era of ERAS) {
      const r = buildRoadMesh(T_NET(era), hilly);
      const p = r.geometry.getAttribute("position");
      const f = r.geometry.getAttribute("aRoadFlags");
      let outer = 0;
      for (let i = 0; i < p.count; i++) {
        const dy = p.getY(i) - hilly(p.getX(i), p.getZ(i));
        if (f.getY(i) === 1) {
          outer++;
          expect(dy).toBeLessThan(-0.02);
          expect(dy).toBeGreaterThan(-0.045);
        } else expect(dy).toBeGreaterThan(0.02);
      }
      expect(outer).toBeGreaterThan(50);
      r.dispose();
    }
    // alpha is pinned to 0 at the outer edge: the noise term vanishes at shoulder = 1
    expect(ROAD_FRAGMENT_COLOR).toContain("4.0 * shoulder * ( 1.0 - shoulder )");
  });

  const crossSlope: HeightSampler = (x, z) => (Math.abs(x) < 8 ? -2 : 0.4) + 0.12 * z + 0.03 * x;
  const nearest = (g: THREE.BufferGeometry, q: THREE.Vector3): number => {
    const p = g.getAttribute("position");
    let best = Infinity;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) best = Math.min(best, v.fromBufferAttribute(p, i).distanceTo(q));
    return best;
  };
  const deckEndRows = (g: THREE.BufferGeometry): [THREE.Vector3[], THREE.Vector3[]] => {
    const p = g.getAttribute("position"), uv = g.getAttribute("uv");
    let maxS = 0;
    for (let i = 0; i < uv.count; i++) maxS = Math.max(maxS, uv.getY(i));
    const s0: THREE.Vector3[] = [], s1: THREE.Vector3[] = [];
    for (let i = 0; i < p.count; i++) {
      if (uv.getY(i) === 0) s0.push(new THREE.Vector3().fromBufferAttribute(p, i));
      if (Math.abs(uv.getY(i) - maxS) < 1e-6) s1.push(new THREE.Vector3().fromBufferAttribute(p, i));
    }
    return [s0, s1];
  };

  for (const era of ERAS) {
    it("degree-2 bridgeheads on a cross slope are seamless (position, height, width, tangent) - " + era, () => {
      const net: RoadNetworkInput = {
        nodes: [{ id: "w", x: -40, z: -4 }, { id: "a", x: -14, z: 0 }, { id: "b", x: 14, z: 3 }, { id: "e", x: 40, z: 9 }],
        edges: [
          { id: "g1", from: "w", to: "a", era },
          { id: "br", from: "a", to: "b", era, isBridge: true, controlPoints: [{ x: 0, z: 2.5 }] },
          { id: "g2", from: "b", to: "e", era },
        ],
      };
      const r = buildRoadNetworkMesh(net, crossSlope, { bridge: { waterLevel: -0.6 } });
      const deck = r.bridges.bridges[0]!.deckGeometry;
      const [s0, s1] = deckEndRows(deck);
      expect(s0.length).toBe(5);
      expect(s1.length).toBe(5);
      for (const q of [...s0, ...s1]) expect(nearest(r.roads.geometry, q)).toBeLessThan(2e-3);
      // the deck end rows themselves are level across (flat bridgehead, the ribbon blends to it)
      for (const row of [s0, s1]) {
        const ys = row.map((q) => q.y);
        expect(Math.max(...ys) - Math.min(...ys)).toBeLessThan(1e-4);
      }
      r.dispose();
    });
  }

  it("junction-plaza bridgehead: deck end row lands exactly on the plaza mouth", () => {
    const net: RoadNetworkInput = {
      nodes: [{ id: "w", x: -40, z: 0 }, { id: "c", x: -14, z: 0 }, { id: "n", x: -14, z: 25 }, { id: "e", x: 14, z: 0 }, { id: "f", x: 40, z: 0 }],
      edges: [
        { id: "a", from: "w", to: "c", era: "asphalt" },
        { id: "b", from: "c", to: "n", era: "asphalt" },
        { id: "br", from: "c", to: "e", era: "asphalt", isBridge: true },
        { id: "d", from: "e", to: "f", era: "asphalt" },
      ],
    };
    const r = buildRoadNetworkMesh(net, crossSlope, { bridge: { waterLevel: -0.6 } });
    const [s0, s1] = deckEndRows(r.bridges.bridges[0]!.deckGeometry);
    for (const q of [...s0, ...s1]) expect(nearest(r.roads.geometry, q)).toBeLessThan(2e-3);
    r.dispose();
  });

  it("warm, toned-down curb / sidewalk / marking colours and a bumped program cache key", () => {
    const m = createRoadMaterial(undefined, { textures });
    expect(m.type).toBe("MeshStandardMaterial");
    expect(m.customProgramCacheKey()).toBe("astro-road-v2");
    const lum = (v: THREE.Vector3): number => 0.2126 * v.x + 0.7152 * v.y + 0.0722 * v.z;
    expect(lum(m.astroUniforms.uRoadSidewalk.value)).toBeLessThan(0.45);
    expect(lum(m.astroUniforms.uRoadCurb.value)).toBeLessThan(0.42);
    expect(lum(m.astroUniforms.uRoadMarking.value)).toBeLessThan(0.62);
    for (const k of ["uRoadSidewalk", "uRoadCurb", "uRoadMarking"] as const) {
      const v = m.astroUniforms[k].value;
      expect(v.x).toBeGreaterThan(v.z); // warm, not blue-white
    }
    expect(countSin(ROAD_FRAGMENT_COLOR) + countSin(ROAD_FRAGMENT_PARS)).toBe(0);
    m.dispose();
  });
});

describe("road materials", () => {
  it("road material keeps MeshStandardMaterial type, patches without sin-hash", () => {
    const m = createRoadMaterial(undefined, { textures });
    expect(m.type).toBe("MeshStandardMaterial");
    expect(m.name).toBe("AstroRoadMaterial");
    expect(m.customProgramCacheKey()).toBe("astro-road-v2");
    expect(m.polygonOffset).toBe(true);
    expect(m.polygonOffsetFactor).toBe(-1);
    expect(m.polygonOffsetUnits).toBe(-2);
    expect(m.transparent).toBe(true);
    const s = fakeShader();
    const before = countSin(s.vertexShader) + countSin(s.fragmentShader);
    m.onBeforeCompile(s);
    expect(countSin(s.vertexShader) + countSin(s.fragmentShader)).toBe(before);
    expect(s.vertexShader).toContain("aRoadFlags");
    expect(s.fragmentShader).toContain("astroRoadRoughness");
    expect(s.fragmentShader).not.toContain("#include <roughnessmap_fragment>");
    expect(s.uniforms["uNoiseTex"]?.value).toBe(textures.noise);
    for (const g of [ROAD_VERTEX_PARS, ROAD_VERTEX_MAIN, ROAD_FRAGMENT_PARS, ROAD_FRAGMENT_COLOR]) expect(countSin(g)).toBe(0);
    const spy = vi.fn();
    m.addEventListener("dispose", spy);
    m.dispose();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("bridge structure material is a vertex-coloured MeshStandardMaterial with unique cache key", () => {
    const m = createBridgeStructureMaterial(undefined, { textures });
    expect(m.type).toBe("MeshStandardMaterial");
    expect(m.vertexColors).toBe(true);
    expect(m.customProgramCacheKey()).not.toBe(createRoadMaterial(undefined, { textures }).customProgramCacheKey());
    const s = fakeShader();
    const before = countSin(s.vertexShader) + countSin(s.fragmentShader);
    m.onBeforeCompile(s);
    expect(countSin(s.vertexShader) + countSin(s.fragmentShader)).toBe(before);
    expect(s.fragmentShader).toContain("metalnessFactor = vAstroStruct.y");
    for (const g of [STRUCT_VERTEX_MAIN, STRUCT_FRAGMENT_PARS, STRUCT_FRAGMENT_COLOR]) expect(countSin(g)).toBe(0);
    m.dispose();
  });
});
