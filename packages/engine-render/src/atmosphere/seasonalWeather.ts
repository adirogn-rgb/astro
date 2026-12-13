/**
 * SeasonalWeatherSystem — one-draw-call GPU particles for the seasons:
 * soft drifting snowflakes in winter, tumbling golden leaves in autumn,
 * hidden (0 GPU cost) in spring and summer.
 * Owner: Astro Vær & Atmosfære.
 *
 * All fall / wind drift / swirl / wrap animation runs in the vertex shader from
 * uTime + uCenter; the CPU only writes a few uniforms per frame.
 */
import * as THREE from "three";

/** Season values (structurally identical to materials' SeasonUniforms). */
export interface SeasonalWeatherInputs {
  readonly snowCoverage: number;
  readonly autumnWarmth: number;
  readonly springTint: number;
}

export type SeasonalWeatherMode = "none" | "snow" | "leaves";

export interface SeasonalWeatherOptions {
  /** Particle count (snow uses all, leaves ~40 %). Default 1000 (mobile friendly). */
  readonly count?: number;
  /** Side length of the square particle box around the centre, world units. Default 90. */
  readonly areaSize?: number;
  /** Height of the particle box, world units. Default 40. */
  readonly height?: number;
  /** Bottom of the box relative to the centre's y. Default -6. */
  readonly baseOffset?: number;
  /** Base point size in world units (perspective scaled). Default 0.32. */
  readonly size?: number;
  /** Deterministic seed for particle placement. Default 1337. */
  readonly seed?: number;
}

/** Season value above which snow / leaves start to appear. */
export const SEASONAL_WEATHER_THRESHOLD = 0.35;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform vec3 uCenter;
uniform float uArea;
uniform float uHeight;
uniform float uBase;
uniform vec2 uWind;
uniform float uMode;
uniform float uSize;
uniform float uPixelScale;
uniform float uOpacity;
attribute vec4 aRand;
varying float vAlpha;
varying vec3 vTint;
varying float vRot;
varying float vMode;

void main() {
  float leaf = step( 0.5, uMode );
  float fall = mix( 1.1, 1.6, leaf ) * ( 0.65 + 0.7 * aRand.x );
  float y01 = fract( position.y - uTime * fall / uHeight );

  // Wind drift (leaves are pushed harder sideways) + organic swirl.
  vec2 drift = uWind * uTime * mix( 0.45, 1.1, leaf ) * ( 0.6 + 0.8 * aRand.y );
  float ph = aRand.w * 6.2831853;
  float sw = uTime * ( 0.6 + aRand.z * 1.1 ) + ph;
  vec2 swirl = vec2( sin( sw ), cos( sw * 0.83 + ph ) ) * mix( 0.6, 1.6, leaf ) * ( 0.5 + aRand.z );

  // Wrap in a box that stays centred on uCenter (world-stable particles).
  vec2 rel = fract( position.xz + ( drift + swirl ) / uArea - uCenter.xz / uArea + 0.5 ) - 0.5;
  vec3 world = vec3( uCenter.x + rel.x * uArea, uCenter.y + uBase + y01 * uHeight, uCenter.z + rel.y * uArea );

  vec4 mv = viewMatrix * vec4( world, 1.0 );
  gl_Position = projectionMatrix * mv;
  float size = uSize * mix( 1.0, 2.2, leaf ) * ( 0.55 + 0.9 * aRand.x );
  gl_PointSize = clamp( size * uPixelScale / max( -mv.z, 0.1 ), 1.0, 48.0 );

  // Soft fades: top/bottom of the box, box edges and very close to the camera.
  float edge = 1.0 - smoothstep( 0.38, 0.5, max( abs( rel.x ), abs( rel.y ) ) );
  float vfade = smoothstep( 0.0, 0.08, y01 ) * ( 1.0 - smoothstep( 0.88, 1.0, y01 ) );
  float near = smoothstep( 0.6, 2.5, -mv.z );
  vAlpha = uOpacity * edge * vfade * near * mix( 0.55 + 0.45 * aRand.y, 1.0, leaf );

  // Leaf colours: gold, ochre, copper, rust-red.
  float k = aRand.z * 4.0;
  vec3 c = mix( vec3( 0.78, 0.52, 0.08 ), vec3( 0.66, 0.36, 0.07 ), smoothstep( 0.0, 1.0, k ) );
  c = mix( c, vec3( 0.66, 0.24, 0.06 ), smoothstep( 1.0, 2.0, k ) );
  c = mix( c, vec3( 0.52, 0.11, 0.05 ), smoothstep( 2.0, 3.0, k ) );
  c = mix( c, vec3( 0.80, 0.56, 0.12 ), smoothstep( 3.0, 4.0, k ) );
  vTint = mix( vec3( 0.88, 0.91, 0.96 ), c, leaf );
  vRot = uTime * ( 1.5 + 2.5 * aRand.y ) * ( aRand.w > 0.5 ? 1.0 : -1.0 ) + ph;
  vMode = leaf;
}
`;

const FRAGMENT = /* glsl */ `
varying float vAlpha;
varying vec3 vTint;
varying float vRot;
varying float vMode;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  float a;
  vec3 col = vTint;
  if ( vMode < 0.5 ) {
    // Soft round snowflake with a gentle glow falloff.
    float d = length( q );
    a = smoothstep( 0.5, 0.0, d );
    a *= a;
  } else {
    // Tumbling leaf: rotate, then a pointed ellipse that flips (cos scale) as it flutters.
    float c = cos( vRot ), s = sin( vRot );
    vec2 r = vec2( c * q.x - s * q.y, s * q.x + c * q.y );
    float flip = 0.35 + 0.65 * abs( cos( vRot * 0.7 ) );
    r.x /= flip;
    float shape = length( vec2( r.x * 2.1, r.y * 1.05 ) ) + abs( r.x ) * 0.9 * ( 0.5 - abs( r.y ) );
    a = 1.0 - smoothstep( 0.4, 0.47, shape );
    float vein = 1.0 - smoothstep( 0.0, 0.035, abs( r.x ) );
    col *= ( 1.0 - 0.25 * vein ) * ( 0.8 + 0.4 * flip );
  }
  a *= vAlpha;
  if ( a < 0.02 ) discard;
  gl_FragColor = vec4( col, a );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Small deterministic PRNG (mulberry32). */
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

const clamp01 = (x: number | undefined): number => (x !== undefined && Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0);

export class SeasonalWeatherSystem {
  /** The single THREE.Points (one draw call). Add it to the scene, or use attach(). */
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  readonly geometry: THREE.BufferGeometry;
  readonly material: THREE.ShaderMaterial;
  readonly count: number;
  private readonly leafCount: number;
  private modeValue: SeasonalWeatherMode = "none";
  private opacityValue = 0;
  private season: SeasonalWeatherInputs = { snowCoverage: 0, autumnWarmth: 0, springTint: 0 };
  private time = 0;
  private disposed = false;

  constructor(options: SeasonalWeatherOptions = {}) {
    this.count = Math.max(1, Math.floor(options.count ?? 1000));
    this.leafCount = Math.max(1, Math.round(this.count * 0.4));
    const rnd = mulberry32(options.seed ?? 1337);
    const pos = new Float32Array(this.count * 3);
    const rand = new Float32Array(this.count * 4);
    for (let i = 0; i < this.count; i++) {
      pos[i * 3] = rnd();
      pos[i * 3 + 1] = rnd();
      pos[i * 3 + 2] = rnd();
      for (let k = 0; k < 4; k++) rand[i * 4 + k] = rnd();
    }
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    const area = Math.max(1, options.areaSize ?? 90);
    const height = Math.max(1, options.height ?? 40);
    this.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), Math.hypot(area, height));
    this.material = new THREE.ShaderMaterial({
      name: "AstroSeasonalWeather",
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      fog: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uCenter: { value: new THREE.Vector3() },
        uArea: { value: area },
        uHeight: { value: height },
        uBase: { value: options.baseOffset ?? -6 },
        uWind: { value: new THREE.Vector2(0.8, 0.6) },
        uMode: { value: 0 },
        uSize: { value: options.size ?? 0.32 },
        uPixelScale: { value: 800 },
        uOpacity: { value: 0 },
      },
    });
    this.points = new THREE.Points(this.geometry, this.material);
    this.points.name = "AstroSeasonalWeather";
    this.points.frustumCulled = false;
    this.points.renderOrder = 10;
    this.points.visible = false;
  }

  /** Same object as {@link points}. */
  get object(): THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
    return this.points;
  }

  /** "snow", "leaves" or "none" (hidden). */
  get mode(): SeasonalWeatherMode {
    return this.modeValue;
  }

  /** Current particle opacity in [0, 1]. */
  get opacity(): number {
    return this.opacityValue;
  }

  attach(parent: THREE.Object3D): void {
    if (!this.disposed) parent.add(this.points);
  }

  detach(): void {
    this.points.removeFromParent();
  }

  /**
   * Choose the effect from season values:
   * snowCoverage > 0.35 → snowflakes; else autumnWarmth > 0.35 → leaves; else hidden.
   * Strength ramps smoothly from 0 at the threshold to full at 1.
   */
  setSeasonUniforms(params: Partial<SeasonalWeatherInputs>): void {
    this.season = {
      snowCoverage: params.snowCoverage !== undefined ? clamp01(params.snowCoverage) : this.season.snowCoverage,
      autumnWarmth: params.autumnWarmth !== undefined ? clamp01(params.autumnWarmth) : this.season.autumnWarmth,
      springTint: params.springTint !== undefined ? clamp01(params.springTint) : this.season.springTint,
    };
    const t = SEASONAL_WEATHER_THRESHOLD;
    const ramp = (v: number): number => {
      const x = Math.min(1, Math.max(0, (v - t) / (1 - t)));
      return x * x * (3 - 2 * x);
    };
    const { snowCoverage: snow, autumnWarmth: autumn } = this.season;
    if (snow > t) {
      this.modeValue = "snow";
      this.opacityValue = ramp(snow);
      this.material.uniforms["uMode"]!.value = 0;
      this.geometry.setDrawRange(0, this.count);
    } else if (autumn > t) {
      this.modeValue = "leaves";
      this.opacityValue = ramp(autumn);
      this.material.uniforms["uMode"]!.value = 1;
      this.geometry.setDrawRange(0, this.leafCount);
    } else {
      this.modeValue = "none";
      this.opacityValue = 0;
    }
    this.material.uniforms["uOpacity"]!.value = this.opacityValue;
    this.points.visible = this.modeValue !== "none" && this.opacityValue > 0.001 && !this.disposed;
  }

  /** Wind (XZ direction, any length) and speed in world units per second. */
  setWind(x: number, z: number, speed = 2.5): void {
    const len = Math.hypot(x, z);
    if (!(len > 1e-6) || !Number.isFinite(speed)) return;
    const sp = Math.min(Math.max(speed, 0), 16) * 0.35;
    (this.material.uniforms["uWind"]!.value as THREE.Vector2).set((x / len) * sp, (z / len) * sp);
  }

  /** Convenience: take wind from an AtmosphereState-like object. */
  setWeatherState(state: { readonly wind: { readonly x: number; readonly z: number; readonly speed: number } }): void {
    this.setWind(state.wind.x, state.wind.z, state.wind.speed);
  }

  /** Move the particle box (e.g. to the camera target). */
  setCenter(center: { readonly x: number; readonly y: number; readonly z: number }): void {
    (this.material.uniforms["uCenter"]!.value as THREE.Vector3).set(center.x, center.y, center.z);
  }

  /** Perspective size scale: viewport height in px and vertical FOV in degrees. */
  setViewport(heightPx: number, fovDegrees = 50): void {
    if (!(heightPx > 0) || !(fovDegrees > 0)) return;
    this.material.uniforms["uPixelScale"]!.value = heightPx / (2 * Math.tan((fovDegrees * Math.PI) / 360));
  }

  /** Advance animation (seconds) and optionally re-centre. Near-zero CPU cost. */
  update(dt: number, center?: { readonly x: number; readonly y: number; readonly z: number }): void {
    if (this.disposed) return;
    if (Number.isFinite(dt) && dt > 0) this.time = (this.time + Math.min(dt, 0.25)) % 3600;
    this.material.uniforms["uTime"]!.value = this.time;
    if (center) this.setCenter(center);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.points.visible = false;
    this.points.removeFromParent();
    this.geometry.dispose();
    this.material.dispose();
  }
}
