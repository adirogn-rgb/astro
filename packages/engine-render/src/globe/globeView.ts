/**
 * GlobeView — mobile-friendly 3D Earth with live seasons, Planetary Annihilation-style.
 * Draw calls (idle, 10): relief terrain · glossy water sphere (r 1.0) · clouds (r 1.016) ·
 * atmosphere (r 1.055) · stars · Moon · pin instances · home halo · 3D trees (instanced) ·
 * 3D settlements (instanced). An active ExplosionVfxManager adds ≤ 3 and the home halo is
 * hidden meanwhile, so the total never exceeds GLOBE_MAX_DRAW_CALLS (12).
 */
import * as THREE from "three";
import { bakeContinentMap, type ContinentMap } from "./continentMap.js";
import { ExplosionVfxManager } from "./explosionVfx.js";
import { applyTreeSeason, createGlobeFeatureMeshes, nightFactorAt, type GlobeTreeInstance } from "./globeFeatures.js";
import { buildReliefSphereGeometry, terrainRadiusAt } from "./terrainRelief.js";
import {
  createAtmosphereMaterial,
  createCloudMaterial,
  createGlobeMaterial,
  createMoonMaterial,
  createStarMaterial,
  createWaterMaterial,
  type AtmosphereShaderMaterial,
  type CloudShaderMaterial,
  type GlobeShaderMaterial,
  type MoonShaderMaterial,
  type StarShaderMaterial,
  type WaterShaderMaterial,
} from "./globeMaterial.js";
import {
  DEFAULT_GLOBE_PINS,
  latLonToVec3,
  seasonStateFromYearProgress,
  shortestLonDelta,
  solarDeclinationRad,
  wrapLon,
  type GlobePin,
  type GlobeSeasonState,
  type GlobeViewOptions,
} from "./types.js";

export const GLOBE_EARTH_RADIUS = 1.0;
export const GLOBE_CLOUD_RADIUS = 1.016;
export const GLOBE_ATMOSPHERE_RADIUS = 1.055;
export const GLOBE_MOON_DISTANCE = 4.2;
export const GLOBE_MOON_RADIUS = 0.22;
/** Hard draw-call budget for globe mode (iPhone). */
export const GLOBE_MAX_DRAW_CALLS = 12;
/** World radius of a scale-1 explosion on the globe. */
export const GLOBE_EXPLOSION_SCALE = 0.06;

const UP = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createPinGeometry(): THREE.BufferGeometry {
  const profile = [
    [0, 0], [0.0045, 0], [0.0045, 0.05], [0.011, 0.054], [0.0155, 0.063], [0.016, 0.072], [0.0125, 0.082], [0.006, 0.0875], [0, 0.089],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(profile, 10);
}

interface PointerInfo { x: number; y: number }

export class GlobeView {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly group: THREE.Group;
  readonly earth: THREE.Mesh<THREE.SphereGeometry, GlobeShaderMaterial>;
  readonly clouds: THREE.Mesh<THREE.SphereGeometry, CloudShaderMaterial>;
  readonly atmosphere: THREE.Mesh<THREE.SphereGeometry, AtmosphereShaderMaterial>;
  readonly stars: THREE.Points<THREE.BufferGeometry, StarShaderMaterial>;
  readonly moon: THREE.Mesh<THREE.SphereGeometry, MoonShaderMaterial>;
  readonly pinMesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  readonly homeHalo: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  /** Glossy sea-level ocean sphere (radius GLOBE_EARTH_RADIUS). */
  readonly water: THREE.Mesh<THREE.SphereGeometry, WaterShaderMaterial>;
  /** 600–900 low-poly trees planted radially on the relief (1 draw call). */
  readonly trees: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  readonly treeData: readonly GlobeTreeInstance[];
  /** Miniature glowing settlements at every pin (1 draw call). */
  readonly settlements: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  /** Stylized PA explosions (0 draw calls idle, ≤ 3 active). */
  readonly explosions: ExplosionVfxManager;
  /** Sun light for the PBR (MeshStandardMaterial) trees, settlements and smoke. */
  readonly sunLight: THREE.DirectionalLight;
  readonly skyLight: THREE.HemisphereLight;
  readonly worldMap: ContinentMap;
  readonly pins: readonly GlobePin[];

  /** Camera orbit state (degrees / Earth radii). */
  lat: number;
  lon: number;
  distance: number;
  targetDistance: number;
  readonly minDistance: number;
  readonly maxDistance: number;
  readonly zoomToSurfaceThreshold: number;

  onZoomToSurface: ((siteId: string) => void) | undefined;
  /** When false, wheel / pinch do not change the distance (an external zoom driver owns it). */
  zoomInputEnabled = true;
  onSelectPin: ((pin: GlobePin) => void) | undefined;

  private velLat = 0;
  private velLon = 0;
  private focusTarget: { lat: number; lon: number } | null = null;
  private zoomFired = false;
  private sunLon: number;
  private sunDecl: number;
  private readonly dayLengthSec: number;
  private readonly moonPeriodSec: number;
  private moonAngle = 0.9;
  private time = 0;
  private season: GlobeSeasonState;
  private readonly sunDir = new THREE.Vector3(1, 0, 0);
  private readonly raycaster = new THREE.Raycaster();
  private readonly homePin: GlobePin | undefined;
  private pinScale = -1;
  private readonly pinRadii: number[];
  private readonly tmpV = new THREE.Vector3();
  private readonly tmpQ = new THREE.Quaternion();
  private readonly tmpM = new THREE.Matrix4();
  private readonly tmpS = new THREE.Vector3();
  private disposed = false;

  // controls
  private dom: HTMLElement | null = null;
  private readonly pointers = new Map<number, PointerInfo>();
  private pinchDist = 0;
  private downAt = 0;
  private downPos = { x: 0, y: 0 };
  private moved = 0;

  constructor(options: GlobeViewOptions = {}) {
    this.pins = options.pins ?? DEFAULT_GLOBE_PINS;
    this.homePin = this.pins.find((p) => p.isHome) ?? this.pins.find((p) => p.id === "nordfjord");
    this.lat = options.initialLat ?? this.homePin?.lat ?? 62.5;
    this.lon = options.initialLon ?? this.homePin?.lon ?? 7.1;
    this.minDistance = options.minDistance ?? 1.1;
    this.maxDistance = options.maxDistance ?? 8;
    this.distance = THREE.MathUtils.clamp(options.initialDistance ?? 3.2, this.minDistance, this.maxDistance);
    this.targetDistance = this.distance;
    this.zoomToSurfaceThreshold = options.zoomToSurfaceThreshold ?? 1.2;
    this.onZoomToSurface = options.onZoomToSurface;
    this.onSelectPin = options.onSelectPin;
    this.dayLengthSec = options.dayLengthSec ?? 180;
    this.moonPeriodSec = options.moonPeriodSec ?? 120;
    this.sunLon = options.initialSunLon ?? this.lon + 35;
    this.sunDecl = 0;

    this.scene = new THREE.Scene();
    this.scene.name = "AstroGlobeScene";
    this.scene.background = new THREE.Color(0.0, 0.002, 0.008);
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.01, 400);
    this.group = new THREE.Group();
    this.group.name = "AstroGlobe";
    this.scene.add(this.group);

    const texW = options.textureWidth ?? 512;
    const texH = options.textureHeight ?? 256;
    this.worldMap = bakeContinentMap({ width: texW, height: texH });

    // Earth: relief terrain sphere (land above sea level, sea floor below) + glossy water sphere
    const wSeg = Math.max(32, Math.floor(options.terrainWidthSegments ?? 256));
    const hSeg = Math.max(16, Math.floor(options.terrainHeightSegments ?? Math.round(wSeg / 2)));
    this.earth = new THREE.Mesh(
      buildReliefSphereGeometry(this.worldMap, wSeg, hSeg, GLOBE_EARTH_RADIUS),
      createGlobeMaterial({ worldMap: this.worldMap.texture, textureWidth: texW, textureHeight: texH, bumpStrength: 4 }),
    );
    this.earth.name = "GlobeEarth";
    this.earth.renderOrder = 0;
    this.water = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_EARTH_RADIUS, 128, 64), createWaterMaterial(this.worldMap.texture));
    this.water.name = "GlobeWater";
    this.water.renderOrder = 0;
    this.pinRadii = this.pins.map((p) => this.getTerrainRadius(p.lat, p.lon));
    // Clouds
    this.clouds = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_CLOUD_RADIUS, 96, 48), createCloudMaterial(this.worldMap.texture));
    this.clouds.name = "GlobeClouds";
    this.clouds.renderOrder = 2;
    // Atmosphere
    this.atmosphere = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_ATMOSPHERE_RADIUS, 64, 32), createAtmosphereMaterial(GLOBE_EARTH_RADIUS, GLOBE_ATMOSPHERE_RADIUS));
    this.atmosphere.name = "GlobeAtmosphere";
    this.atmosphere.renderOrder = 3;
    // Stars
    this.stars = this.createStars(options.starCount ?? 2600, options.pixelRatio ?? 1);
    // Moon
    this.moon = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_MOON_RADIUS, 48, 24), createMoonMaterial());
    this.moon.name = "GlobeMoon";
    // Pins
    const pinMat = new THREE.MeshBasicMaterial({ name: "AstroGlobePins", color: 0xffffff });
    this.pinMesh = new THREE.InstancedMesh(createPinGeometry(), pinMat, Math.max(1, this.pins.length));
    this.pinMesh.name = "GlobePins";
    this.pinMesh.count = this.pins.length;
    this.pinMesh.visible = this.pins.length > 0;
    this.pinMesh.renderOrder = 1;
    const col = new THREE.Color();
    this.pins.forEach((p, i) => {
      if (p.isHome) col.setRGB(1.0, 0.62, 0.12);
      else if (p.unlocked) col.setRGB(0.55, 0.95, 1.0);
      else col.setRGB(0.42, 0.44, 0.5);
      this.pinMesh.setColorAt(i, col);
    });
    // Home halo
    this.homeHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.018, 0.026, 48),
      new THREE.MeshBasicMaterial({ name: "AstroGlobeHomeHalo", color: new THREE.Color(1.0, 0.65, 0.15), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    );
    this.homeHalo.name = "GlobeHomeHalo";
    this.homeHalo.renderOrder = 1;
    this.homeHalo.visible = this.homePin !== undefined;
    if (this.homePin) {
      const n = latLonToVec3(this.homePin.lat, this.homePin.lon, 1);
      this.homeHalo.position.copy(n).multiplyScalar(Math.max(GLOBE_EARTH_RADIUS, this.getTerrainRadius(this.homePin.lat, this.homePin.lon)) + 0.002);
      this.homeHalo.quaternion.setFromUnitVectors(Z, n);
    }

    // Real 3D trees + settlements on the sphere
    const feats = createGlobeFeatureMeshes(this.worldMap, this.pins, options.treeCount);
    this.trees = feats.trees;
    this.treeData = feats.treeData;
    this.settlements = feats.settlements;
    this.trees.renderOrder = 0;
    this.settlements.renderOrder = 0;
    // Explosions (hidden, 0 draw calls until spawned)
    this.explosions = new ExplosionVfxManager({ baseScale: GLOBE_EXPLOSION_SCALE });
    // Lights for PBR materials (lights add no draw calls; no shadow maps)
    this.sunLight = new THREE.DirectionalLight(0xfff3e2, 3.0);
    this.sunLight.name = "GlobeSun";
    this.skyLight = new THREE.HemisphereLight(0x9fc4ff, 0x2a2018, 0.35);
    this.skyLight.name = "GlobeSkyLight";

    this.group.add(this.earth, this.water, this.trees, this.settlements, this.pinMesh, this.homeHalo, this.clouds, this.atmosphere, this.moon, this.explosions.group);
    this.scene.add(this.stars, this.sunLight, this.sunLight.target, this.skyLight);

    this.season = seasonStateFromYearProgress(0.5);
    this.setSeasonState(this.season);
    this.updatePinMatrices(true);
    this.update(0);
  }

  private createStars(count: number, pixelRatio: number): THREE.Points<THREE.BufferGeometry, StarShaderMaterial> {
    const rnd = mulberry32(0xa57120);
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const phase = new Float32Array(count);
    const color = new Float32Array(count * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const u = rnd() * 2 - 1;
      const th = rnd() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      v.set(s * Math.cos(th), u, s * Math.sin(th)).multiplyScalar(120);
      pos.set([v.x, v.y, v.z], i * 3);
      const mag = Math.pow(rnd(), 3.2);
      size[i] = 1.2 + mag * 3.4;
      phase[i] = rnd();
      const temp = rnd();
      const b = 0.25 + mag * 2.2;
      color.set(temp < 0.2 ? [b * 0.75, b * 0.85, b * 1.2] : temp > 0.85 ? [b * 1.2, b * 0.95, b * 0.7] : [b, b, b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 121);
    const pts = new THREE.Points(geo, createStarMaterial(pixelRatio));
    pts.name = "GlobeStars";
    pts.frustumCulled = false;
    pts.renderOrder = -1;
    return pts;
  }

  // -------------------------------------------------------------------------
  // Seasons & sun
  // -------------------------------------------------------------------------

  setSeasonState(state: GlobeSeasonState): void {
    this.season = { ...state };
    const u = this.earth.material.uniforms;
    const yp = ((state.yearProgress % 1) + 1) % 1;
    u.uYearProgress.value = yp;
    u.uSnowCoverage.value = THREE.MathUtils.clamp(state.snowCoverage, 0, 1);
    u.uAutumnWarmth.value = THREE.MathUtils.clamp(state.autumnWarmth, 0, 1);
    u.uSpringTint.value = THREE.MathUtils.clamp(state.springTint, 0, 1);
    u.uCityGlow.value = Math.max(0, state.cityGlow ?? 1);
    const winterN = 0.5 + 0.5 * Math.cos(2 * Math.PI * yp);
    u.uAuroraStrength.value = 0.25 + 0.75 * Math.max(winterN, u.uAutumnWarmth.value);
    this.water.material.uniforms.uYearProgress.value = yp;
    this.water.material.uniforms.uSnowCoverage.value = u.uSnowCoverage.value;
    applyTreeSeason(this.trees, this.treeData, this.season);
    this.sunDecl = state.sunTiltRad ?? solarDeclinationRad(yp);
    this.updateSun();
  }

  getSeasonState(): GlobeSeasonState { return { ...this.season }; }

  /** Sub-solar longitude in degrees (drives the day/night terminator). */
  setSunLongitude(lonDeg: number): void { this.sunLon = wrapLon(lonDeg); this.updateSun(); }
  getSunDirection(out = new THREE.Vector3()): THREE.Vector3 { return out.copy(this.sunDir); }

  private updateSun(): void {
    latLonToVec3((this.sunDecl * 180) / Math.PI, this.sunLon, 1, this.sunDir).normalize();
    this.earth.material.uniforms.uSunDir.value.copy(this.sunDir);
    this.clouds.material.uniforms.uSunDir.value.copy(this.sunDir);
    this.atmosphere.material.uniforms.uSunDir.value.copy(this.sunDir);
    this.water.material.uniforms.uSunDir.value.copy(this.sunDir);
    this.sunLight.position.copy(this.sunDir).multiplyScalar(10);
  }

  // -------------------------------------------------------------------------
  // Terrain + explosions
  // -------------------------------------------------------------------------

  /** Terrain radius (Earth radii) at a lat/lon, matching the relief mesh. */
  getTerrainRadius(lat: number, lon: number): number {
    return terrainRadiusAt(this.worldMap, lat, lon) * GLOBE_EARTH_RADIUS;
  }

  /** Spawn a stylized explosion on the surface (sea level over water). */
  triggerExplosion(lat: number, lon: number, scale = 1): void {
    const n = latLonToVec3(lat, lon, 1, this.tmpV);
    const r = Math.max(GLOBE_EARTH_RADIUS, this.getTerrainRadius(lat, lon));
    this.tmpS.copy(n).multiplyScalar(r);
    this.explosions.spawnExplosion(this.tmpS, n, scale);
    this.homeHalo.visible = false;
  }

  // -------------------------------------------------------------------------
  // Camera
  // -------------------------------------------------------------------------

  focusLatLon(lat: number, lon: number, immediate = false): void {
    const tLat = THREE.MathUtils.clamp(lat, -85, 85);
    if (immediate) {
      this.lat = tLat;
      this.lon = wrapLon(lon);
      this.focusTarget = null;
      this.velLat = this.velLon = 0;
      this.applyCamera();
    } else {
      this.focusTarget = { lat: tLat, lon: wrapLon(lon) };
    }
  }

  setDistance(distance: number, immediate = false): void {
    this.targetDistance = THREE.MathUtils.clamp(distance, this.minDistance, this.maxDistance);
    if (immediate) { this.distance = this.targetDistance; this.applyCamera(); }
  }

  /** Place the camera immediately (continuous zoom driver). */
  setView(lat: number, lon: number, distance: number): void {
    this.lat = THREE.MathUtils.clamp(lat, -85, 85);
    this.lon = wrapLon(lon);
    this.focusTarget = null;
    this.velLat = this.velLon = 0;
    this.targetDistance = this.distance = THREE.MathUtils.clamp(distance, this.minDistance, this.maxDistance);
    this.applyCamera();
  }

  get controlsAttached(): boolean { return this.dom !== null; }

  zoomBy(factor: number): void { this.setDistance(this.targetDistance * factor); }

  private applyCamera(): void {
    latLonToVec3(this.lat, this.lon, this.distance, this.camera.position);
    this.camera.up.copy(UP);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld(true);
  }

  resize(width: number, height: number): void {
    this.camera.aspect = Math.max(1e-3, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  // -------------------------------------------------------------------------
  // Frame update
  // -------------------------------------------------------------------------

  update(dtSec: number): void {
    if (this.disposed) return;
    const dt = Math.min(Math.max(dtSec, 0), 0.1);
    this.time += dt;

    // inertia / focus
    if (this.focusTarget) {
      const k = 1 - Math.exp(-dt * 3.2);
      const dLon = shortestLonDelta(this.lon, this.focusTarget.lon);
      const dLat = this.focusTarget.lat - this.lat;
      this.lon = wrapLon(this.lon + dLon * k);
      this.lat += dLat * k;
      if (Math.abs(dLon) < 0.02 && Math.abs(dLat) < 0.02) { this.lat = this.focusTarget.lat; this.lon = this.focusTarget.lon; this.focusTarget = null; }
    } else if (this.pointers.size === 0) {
      this.lon = wrapLon(this.lon + this.velLon * dt);
      this.lat = THREE.MathUtils.clamp(this.lat + this.velLat * dt, -85, 85);
      const damp = Math.exp(-dt * 3.5);
      this.velLon *= damp;
      this.velLat *= damp;
    }
    this.distance += (this.targetDistance - this.distance) * (1 - Math.exp(-dt * 8));
    if (Math.abs(this.targetDistance - this.distance) < 1e-4) this.distance = this.targetDistance;
    this.applyCamera();

    // sun / day cycle
    if (this.dayLengthSec > 0) { this.sunLon = wrapLon(this.sunLon - (360 / this.dayLengthSec) * dt); this.updateSun(); }

    // materials
    this.earth.material.uniforms.uTime.value = this.time;
    this.clouds.material.uniforms.uTime.value = this.time;
    this.stars.material.uniforms.uTime.value = this.time;
    this.water.material.uniforms.uTime.value = this.time;
    // settlement windows glow brighter when the focused region is in night
    const nf = nightFactorAt(this.lat, this.lon, this.sunDir, this.tmpV);
    this.settlements.material.emissiveIntensity = 0.55 + 2.4 * nf;
    // explosions (home halo yields its draw call while explosions are alive → ≤ 12 total)
    this.explosions.update(dt);
    this.homeHalo.visible = this.homePin !== undefined && this.explosions.activeCount === 0;
    this.clouds.rotation.y = this.time * 0.006;

    // moon orbit (slightly inclined, tidally locked)
    this.moonAngle += this.moonPeriodSec > 0 ? ((Math.PI * 2) / this.moonPeriodSec) * dt : 0;
    const a = this.moonAngle;
    this.moon.position.set(Math.cos(a) * GLOBE_MOON_DISTANCE, Math.sin(a) * GLOBE_MOON_DISTANCE * 0.09, -Math.sin(a) * GLOBE_MOON_DISTANCE);
    this.moon.rotation.y = a + Math.PI;
    this.moon.updateMatrixWorld(true);
    const inv = this.tmpQ.copy(this.moon.quaternion).invert();
    this.moon.material.uniforms.uSunDirLocal.value.copy(this.sunDir).applyQuaternion(inv);

    // pins + beacon
    this.updatePinMatrices(false);
    if (this.homePin) {
      const phase = (this.time * 0.8) % 1;
      const s = this.pinScale * (1 + phase * 1.6);
      this.homeHalo.scale.setScalar(s);
      this.homeHalo.material.opacity = 0.85 * (1 - phase) * (1 - phase);
    }

    this.checkZoomToSurface();
  }

  private updatePinMatrices(force: boolean): void {
    const s = THREE.MathUtils.clamp((this.distance - 0.95) / 2.25, 0.18, 1.4);
    if (!force && Math.abs(s - this.pinScale) < 0.004) return;
    this.pinScale = s;
    const m = this.tmpM;
    const q = this.tmpQ;
    const n = this.tmpV;
    const scl = this.tmpS.set(s, s, s);
    const pos = new THREE.Vector3();
    this.pins.forEach((p, i) => {
      latLonToVec3(p.lat, p.lon, 1, n);
      q.setFromUnitVectors(UP, n);
      m.compose(pos.copy(n).multiplyScalar(Math.max(GLOBE_EARTH_RADIUS, (this.pinRadii[i] ?? GLOBE_EARTH_RADIUS) - 0.001)), q, scl);
      this.pinMesh.setMatrixAt(i, m);
    });
    this.pinMesh.instanceMatrix.needsUpdate = true;
    this.pinMesh.computeBoundingSphere();
  }

  private closestUnlockedPin(): GlobePin | undefined {
    const camDir = latLonToVec3(this.lat, this.lon, 1);
    let best: GlobePin | undefined;
    let bestDot = -2;
    const v = new THREE.Vector3();
    for (const p of this.pins) {
      if (!p.unlocked && !p.isHome) continue;
      const d = latLonToVec3(p.lat, p.lon, 1, v).dot(camDir);
      if (d > bestDot) { bestDot = d; best = p; }
    }
    return best;
  }

  private checkZoomToSurface(): void {
    const thr = this.zoomToSurfaceThreshold;
    if (!this.zoomFired && this.targetDistance <= thr && this.distance <= thr + 0.01) {
      this.zoomFired = true;
      const pin = this.closestUnlockedPin();
      this.onZoomToSurface?.(pin?.id ?? this.homePin?.id ?? "nordfjord");
    } else if (this.zoomFired && this.distance > thr * 1.12) {
      this.zoomFired = false;
    }
  }

  // -------------------------------------------------------------------------
  // Picking
  // -------------------------------------------------------------------------

  /** Raycast pins at normalized device coords (-1..1). Occluded (far-side) pins are ignored. */
  pickPin(ndcX: number, ndcY: number): GlobePin | null {
    this.camera.updateMatrixWorld(true);
    this.pinMesh.updateMatrixWorld(true);
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const ray = this.raycaster.ray;
    // Earth occlusion distance (analytic sphere hit)
    const hit = ray.intersectSphere(new THREE.Sphere(new THREE.Vector3(), GLOBE_EARTH_RADIUS), new THREE.Vector3());
    const earthDist = hit ? hit.distanceTo(ray.origin) : Infinity;
    const hits = this.raycaster.intersectObject(this.pinMesh, false);
    for (const h of hits) {
      if (h.instanceId === undefined) continue;
      if (h.distance > earthDist + 0.02) continue;
      const p = this.pins[h.instanceId];
      if (p) return p;
    }
    // Touch-friendly fallback: nearest front-facing pin in screen space.
    const camDir = this.camera.position.clone().normalize();
    const aspect = this.camera.aspect;
    let best: GlobePin | null = null;
    let bestD = 0.075;
    const v = new THREE.Vector3();
    for (const p of this.pins) {
      latLonToVec3(p.lat, p.lon, 1, v);
      if (v.dot(camDir) < 0.2) continue;
      v.multiplyScalar(1 + 0.06 * this.pinScale).project(this.camera);
      const d = Math.hypot((v.x - ndcX) * aspect, v.y - ndcY);
      if (d < bestD) { bestD = d; best = p; }
    }
    return best;
  }

  /** Select a pin at NDC: fires onSelectPin, and onZoomToSurface for unlocked pins. */
  selectAt(ndcX: number, ndcY: number): GlobePin | null {
    const pin = this.pickPin(ndcX, ndcY);
    if (!pin) return null;
    this.onSelectPin?.(pin);
    if (pin.unlocked) {
      this.focusLatLon(pin.lat, pin.lon);
      this.onZoomToSurface?.(pin.id);
    }
    return pin;
  }

  // -------------------------------------------------------------------------
  // Controls (Pointer Events: mouse + touch, wheel)
  // -------------------------------------------------------------------------

  attachControls(domElement: HTMLElement): void {
    this.detachControls();
    this.dom = domElement;
    domElement.style.touchAction = "none";
    domElement.addEventListener("pointerdown", this.onPointerDown);
    domElement.addEventListener("pointermove", this.onPointerMove);
    domElement.addEventListener("pointerup", this.onPointerUp);
    domElement.addEventListener("pointercancel", this.onPointerUp);
    domElement.addEventListener("pointerleave", this.onPointerUp);
    domElement.addEventListener("wheel", this.onWheel, { passive: false });
  }

  detachControls(): void {
    const d = this.dom;
    if (!d) return;
    d.removeEventListener("pointerdown", this.onPointerDown);
    d.removeEventListener("pointermove", this.onPointerMove);
    d.removeEventListener("pointerup", this.onPointerUp);
    d.removeEventListener("pointercancel", this.onPointerUp);
    d.removeEventListener("pointerleave", this.onPointerUp);
    d.removeEventListener("wheel", this.onWheel);
    this.dom = null;
    this.pointers.clear();
  }

  private degPerPixel(): number {
    const h = this.dom?.clientHeight || 800;
    const fov = (this.camera.fov * Math.PI) / 180;
    // angle of globe surface swept per pixel ≈ (distance - 1) * fov / height, in degrees
    return (((this.distance - 0.92) * fov) / h) * (180 / Math.PI) * 1.1;
  }

  private readonly onPointerDown = (e: PointerEvent): void => {
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { this.dom?.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
    this.focusTarget = null;
    this.velLat = this.velLon = 0;
    if (this.pointers.size === 1) { this.downAt = performance.now(); this.downPos = { x: e.clientX, y: e.clientY }; this.moved = 0; }
    if (this.pointers.size === 2) this.pinchDist = this.currentPinchDist();
  };

  private readonly onPointerMove = (e: PointerEvent): void => {
    const prev = this.pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    prev.x = e.clientX; prev.y = e.clientY;
    if (this.pointers.size >= 2) {
      const d = this.currentPinchDist();
      if (this.zoomInputEnabled && this.pinchDist > 0 && d > 0) {
        const ratio = this.pinchDist / d;
        this.targetDistance = THREE.MathUtils.clamp(1 + (this.targetDistance - 1) * ratio, this.minDistance, this.maxDistance);
      }
      this.pinchDist = d;
      this.moved += 100;
      return;
    }
    this.moved += Math.abs(dx) + Math.abs(dy);
    const k = this.degPerPixel();
    this.lon = wrapLon(this.lon - dx * k);
    this.lat = THREE.MathUtils.clamp(this.lat + dy * k, -85, 85);
    this.velLon = -dx * k * 60;
    this.velLat = dy * k * 60;
  };

  private readonly onPointerUp = (e: PointerEvent): void => {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.delete(e.pointerId);
    if (this.pointers.size === 1) { this.pinchDist = 0; return; }
    if (this.pointers.size === 0 && e.type === "pointerup" && this.moved < 8 && performance.now() - this.downAt < 400 && this.dom) {
      const r = this.dom.getBoundingClientRect();
      const nx = ((this.downPos.x - r.left) / Math.max(1, r.width)) * 2 - 1;
      const ny = -(((this.downPos.y - r.top) / Math.max(1, r.height)) * 2 - 1);
      this.selectAt(nx, ny);
    }
  };

  private readonly onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    if (!this.zoomInputEnabled) return;
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    const f = Math.exp(THREE.MathUtils.clamp(dy, -200, 200) * 0.0015);
    this.targetDistance = THREE.MathUtils.clamp(1 + (this.targetDistance - 1) * f, this.minDistance, this.maxDistance);
  };

  private currentPinchDist(): number {
    const it = [...this.pointers.values()];
    const a = it[0], b = it[1];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  // -------------------------------------------------------------------------
  // Render / stats / dispose
  // -------------------------------------------------------------------------

  render(renderer: THREE.WebGLRenderer): void {
    renderer.render(this.scene, this.camera);
  }

  /** Draw calls issued by this view (visible meshes/points; instanced mesh = 1). */
  getDrawCallCount(): number {
    let n = 0;
    this.scene.traverseVisible((o) => {
      if (o instanceof THREE.InstancedMesh) { if (o.count > 0) n++; }
      else if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line || o instanceof THREE.Sprite) n++;
    });
    return n;
  }

  get isDisposed(): boolean { return this.disposed; }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.detachControls();
    this.explosions.dispose();
    this.settlements.material.emissiveMap?.dispose();
    this.trees.dispose();
    this.settlements.dispose();
    this.scene.traverse((o) => {
      const any = o as THREE.Object3D & { geometry?: THREE.BufferGeometry; material?: THREE.Material | THREE.Material[] };
      any.geometry?.dispose();
      const m = any.material;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m?.dispose();
    });
    this.pinMesh.dispose();
    this.worldMap.dispose();
    this.scene.clear();
  }
}
