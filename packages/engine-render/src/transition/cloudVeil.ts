/**
 * Procedural sunlit atmospheric cloud veil + Surface ↔ Globe compositor shader.
 *
 * One fullscreen pass: cross-blends the surface and globe render targets (linear HDR)
 * under drifting fBM cumulus layers that rush radially past the lens as zoomT changes,
 * plus a soft blue/golden atmospheric scatter. Tinted by the active season.
 * ACES tone mapping + sRGB output are applied here (render targets stay linear).
 */
import * as THREE from "three";

export interface CloudVeilUniforms {
  [uniform: string]: THREE.IUniform;
  tSurface: THREE.IUniform<THREE.Texture | null>;
  tGlobe: THREE.IUniform<THREE.Texture | null>;
  /** 0 = surface only … 1 = globe only. */
  uBlend: THREE.IUniform<number>;
  /** Cloud veil strength 0..1 (peaks mid-transition). */
  uVeil: THREE.IUniform<number>;
  /** Continuous zoom parameter (drives the radial cloud rush). */
  uZoom: THREE.IUniform<number>;
  uTime: THREE.IUniform<number>;
  /** Viewport aspect (width / height). */
  uAspect: THREE.IUniform<number>;
  /** Season tint of the cloud body. */
  uTint: THREE.IUniform<THREE.Color>;
}

export type CloudVeilMaterial = THREE.ShaderMaterial & { uniforms: CloudVeilUniforms };

export const CLOUD_VEIL_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const CLOUD_VEIL_FRAGMENT = /* glsl */ `
uniform sampler2D tSurface;
uniform sampler2D tGlobe;
uniform float uBlend;
uniform float uVeil;
uniform float uZoom;
uniform float uTime;
uniform float uAspect;
uniform vec3 uTint;
varying vec2 vUv;

float veilHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float veilNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = veilHash(i);
  float b = veilHash(i + vec2(1.0, 0.0));
  float c = veilHash(i + vec2(0.0, 1.0));
  float d = veilHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float veilFbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    sum += amp * veilNoise(p);
    p = rot * p;
    amp *= 0.5;
  }
  return sum;
}

void main() {
  vec3 surf = texture2D(tSurface, vUv).rgb;
  vec3 glob = texture2D(tGlobe, vUv).rgb;
  vec3 col = mix(surf, glob, clamp(uBlend, 0.0, 1.0));

  float veil = clamp(uVeil, 0.0, 1.0);
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float r = length(p);

  // Atmospheric scatter: soft sky-blue haze with a warm sunlit glow towards the sun side.
  vec2 sunDir = normalize(vec2(0.55, 0.8));
  float sunSide = clamp(dot(normalize(p + vec2(1e-4)), sunDir) * 0.5 + 0.5, 0.0, 1.0);
  vec3 sky = mix(vec3(0.42, 0.62, 0.98), vec3(1.0, 0.82, 0.55) * uTint, sunSide * sunSide * 0.55);
  float haze = veil * (0.18 + 0.2 * r);
  col = mix(col, sky * 1.1, clamp(haze, 0.0, 0.6));

  // Three cumulus layers that expand radially through the lens as zoomT changes.
  float phase = uZoom * 7.0;
  vec3 cloud = vec3(0.0);
  float cover = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float lp = phase + fi / 3.0;
    float s = fract(lp);
    float life = smoothstep(0.0, 0.22, s) * smoothstep(1.0, 0.72, s);
    float scale = mix(3.4, 0.42, s);
    vec2 q = p * scale + vec2(fi * 17.3 + floor(lp) * 5.17, fi * 9.71 - floor(lp) * 3.3) + vec2(uTime * 0.018, uTime * 0.007);
    float d = veilFbm(q * 2.1);
    float thr = mix(0.84, 0.5, veil);
    float dens = smoothstep(thr, thr + 0.26, d) * life;
    float dl = veilFbm(q * 2.1 + sunDir * 0.14);
    float lit = clamp(0.6 + (d - dl) * 4.0, 0.2, 1.2);
    vec3 c = uTint * (0.85 + 0.5 * lit);
    c = mix(c * vec3(0.6, 0.68, 0.84), c, smoothstep(0.2, 0.9, lit));
    c += vec3(1.0, 0.8, 0.5) * uTint * pow(clamp(lit - 0.85, 0.0, 1.0), 1.4) * 0.8;
    float a = dens * (1.0 - cover);
    cloud += c * a;
    cover += a;
  }
  // The veil never goes fully opaque, and vanishes exactly at the zone edges.
  float k = veil * 0.82;
  col = col * (1.0 - cover * k) + cloud * 1.35 * k;
  // Gentle bright core where the clouds part ("flying through").
  col += sky * 0.08 * veil * (1.0 - smoothstep(0.0, 0.7, r));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export interface CloudVeilSeasonInput {
  snowCoverage: number;
  autumnWarmth: number;
  springTint: number;
}

const TINT_SUMMER: readonly [number, number, number] = [1.0, 0.99, 0.96];
const TINT_WINTER: readonly [number, number, number] = [0.78, 0.89, 1.1];
const TINT_AUTUMN: readonly [number, number, number] = [1.08, 0.86, 0.64];
const TINT_SPRING: readonly [number, number, number] = [0.94, 1.0, 0.9];

const clamp01 = (v: number): number => Math.min(1, Math.max(0, Number.isFinite(v) ? v : 0));

/**
 * Season tint for the cloud veil: crisp icy-blue winter, warm amber autumn,
 * fresh spring, bright white summer (weights from the season curves).
 */
export function seasonVeilTint(s: CloudVeilSeasonInput): [number, number, number] {
  const w = clamp01(s.snowCoverage), a = clamp01(s.autumnWarmth), sp = clamp01(s.springTint);
  const sum = w + a + sp;
  const k = sum > 1 ? 1 / sum : 1;
  const ww = w * k, aa = a * k, ss = sp * k, base = Math.max(0, 1 - ww - aa - ss);
  const out: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < 3; i++) out[i] = TINT_SUMMER[i]! * base + TINT_WINTER[i]! * ww + TINT_AUTUMN[i]! * aa + TINT_SPRING[i]! * ss;
  return out;
}

export function createCloudVeilMaterial(): CloudVeilMaterial {
  const uniforms: CloudVeilUniforms = {
    tSurface: { value: null },
    tGlobe: { value: null },
    uBlend: { value: 0 },
    uVeil: { value: 0 },
    uZoom: { value: 0 },
    uTime: { value: 0 },
    uAspect: { value: 1 },
    uTint: { value: new THREE.Color(1, 1, 1) },
  };
  const m = new THREE.ShaderMaterial({
    name: "AstroCloudVeil",
    uniforms,
    vertexShader: CLOUD_VEIL_VERTEX,
    fragmentShader: CLOUD_VEIL_FRAGMENT,
    depthTest: false,
    depthWrite: false,
    toneMapped: true,
  });
  return m as CloudVeilMaterial;
}

/** Shader sources for validation (glslangValidator) in tests. */
export const CLOUD_VEIL_SHADER_SOURCES = { vertex: CLOUD_VEIL_VERTEX, fragment: CLOUD_VEIL_FRAGMENT } as const;
