/**
 * Globe shaders: Earth (seasons, night lights, aurora), glossy water sphere, clouds, atmosphere, Moon, stars.
 * All are THREE.ShaderMaterial (no MeshStandardMaterial subclassing, no this.type override).
 * Shading in linear space; output goes through <tonemapping_fragment> (ACES on the renderer)
 * and <colorspace_fragment>. No sin()-hash: noise uses an arithmetic fract hash.
 */
import * as THREE from "three";

export const GLOBE_NOISE_GLSL = /* glsl */ `
float gHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float gNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = gHash13(i);
  float n100 = gHash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = gHash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = gHash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = gHash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = gHash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = gHash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = gHash13(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float gFbm3(vec3 p, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  float norm = 0.0;
  for (int o = 0; o < 6; o++) {
    if (o >= octaves) break;
    sum += amp * gNoise3(p);
    norm += amp;
    p = p * 2.03 + vec3(1.7, -3.1, 2.3);
    amp *= 0.5;
  }
  return sum / norm;
}
`;

// ---------------------------------------------------------------------------
// Earth
// ---------------------------------------------------------------------------

export const EARTH_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vObjNormal;
void main() {
  vUv = uv;
  vObjNormal = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const EARTH_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uWorldMap;
uniform vec2 uTexel;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uYearProgress;
uniform float uSnowCoverage;
uniform float uAutumnWarmth;
uniform float uSpringTint;
uniform float uCityGlow;
uniform float uAuroraStrength;
uniform float uBumpStrength;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vObjNormal;
${GLOBE_NOISE_GLSL}
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 P = normalize(vObjNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec4 m = texture2D(uWorldMap, vUv);
  float h = m.r;
  float moist = m.g;
  float det = m.a;
  float aa = max(fwidth(h) * 0.75, 0.002);
  float land = smoothstep(0.5 - aa, 0.5 + aa, h);
  float elev = clamp((h - 0.5) * 2.0, 0.0, 1.0);
  float depth = clamp((0.5 - h) * 2.0, 0.0, 1.0);
  float latDeg = degrees(asin(clamp(P.y, -1.0, 1.0)));
  float absLat = abs(latDeg);

  // --- micro relief from height derivatives (land only) ---
  vec3 east = vec3(N.z, 0.0, -N.x);
  float el = length(east);
  east = el > 1e-4 ? east / el : vec3(1.0, 0.0, 0.0);
  vec3 north = cross(N, east);
  float hE = texture2D(uWorldMap, vUv + vec2(uTexel.x, 0.0)).r - texture2D(uWorldMap, vUv - vec2(uTexel.x, 0.0)).r;
  float hN = texture2D(uWorldMap, vUv + vec2(0.0, uTexel.y)).r - texture2D(uWorldMap, vUv - vec2(0.0, uTexel.y)).r;
  vec3 Nl = normalize(N - (east * hE + north * hN) * uBumpStrength * land);

  // --- seasons (opposite hemispheres) ---
  float hemi = smoothstep(-4.0, 4.0, latDeg);
  float winterN = 0.5 + 0.5 * cos(6.2831853 * uYearProgress);
  float winterS = 1.0 - winterN;
  float winter = mix(winterS, winterN, hemi);
  float autumn = mix(uSpringTint, uAutumnWarmth, hemi);
  float spring = mix(uAutumnWarmth, uSpringTint, hemi);

  // --- land biomes ---
  float n1 = gNoise3(P * 38.0);
  vec3 cDesert = vec3(0.50, 0.31, 0.12);
  vec3 cSand = vec3(0.62, 0.45, 0.22);
  vec3 cSavanna = vec3(0.30, 0.25, 0.08);
  vec3 cMeadow = vec3(0.10, 0.27, 0.05);
  vec3 cForest = vec3(0.025, 0.12, 0.03);
  vec3 cRain = vec3(0.012, 0.10, 0.025);
  vec3 cBoreal = vec3(0.02, 0.075, 0.035);
  vec3 cTundra = vec3(0.20, 0.18, 0.12);
  vec3 cRock = vec3(0.30, 0.27, 0.24);
  vec3 col = mix(cSand, cDesert, det);
  col = mix(col, cSavanna, smoothstep(0.16, 0.32, moist));
  col = mix(col, cMeadow, smoothstep(0.32, 0.5, moist));
  vec3 forest = mix(cForest, cRain, 1.0 - smoothstep(8.0, 22.0, absLat));
  forest = mix(forest, cBoreal, smoothstep(50.0, 60.0, absLat));
  float forestAmt = smoothstep(0.55, 0.75, moist + (det - 0.5) * 0.2);
  float temperate = smoothstep(32.0, 40.0, absLat) * (1.0 - smoothstep(58.0, 64.0, absLat));
  float springBelt = smoothstep(25.0, 40.0, absLat) * (1.0 - smoothstep(65.0, 70.0, absLat));
  col = mix(col, vec3(0.16, 0.40, 0.06), spring * 0.45 * smoothstep(0.3, 0.6, moist) * springBelt);
  forest = mix(forest, vec3(0.07, 0.24, 0.04), spring * 0.5 * temperate);
  float an = gNoise3(P * 55.0);
  vec3 autumnCol = mix(mix(vec3(0.55, 0.32, 0.03), vec3(0.42, 0.14, 0.03), smoothstep(0.3, 0.6, an)), vec3(0.26, 0.06, 0.02), smoothstep(0.65, 0.9, an));
  forest = mix(forest, autumnCol, autumn * temperate * 0.85);
  forest = mix(forest, vec3(0.30, 0.22, 0.04), autumn * smoothstep(55.0, 64.0, absLat) * (1.0 - smoothstep(68.0, 72.0, absLat)) * 0.35);
  col = mix(col, col * vec3(1.25, 1.0, 0.65), autumn * smoothstep(40.0, 65.0, absLat) * 0.45);
  col = mix(col, forest, forestAmt);
  col = mix(col, cTundra, smoothstep(62.0, 70.0, absLat) * (1.0 - forestAmt * 0.5));
  float rock = smoothstep(0.30, 0.52, elev + (det - 0.5) * 0.12);
  col = mix(col, cRock * (0.8 + 0.4 * det), rock);
  col *= 0.85 + 0.3 * n1;

  // --- snow: advances equatorward in each hemisphere's winter ---
  float snowLat = mix(78.5, 40.0, winter * uSnowCoverage);
  float snowMetric = absLat + elev * 40.0 + (det - 0.5) * 8.0;
  float snow = smoothstep(snowLat - 2.5, snowLat + 2.5, snowMetric);
  snow = max(snow, smoothstep(0.62, 0.76, elev + (det - 0.5) * 0.08));
  snow = max(snow, 1.0 - smoothstep(-70.0, -66.0, latDeg));
  snow *= land;
  col = mix(col, vec3(0.85, 0.89, 0.95), snow);

  // --- ocean: turquoise shallows → cerulean → deep cobalt, seasonal sea ice ---
  vec3 ocean = mix(vec3(0.04, 0.42, 0.46), vec3(0.012, 0.13, 0.33), smoothstep(0.0, 0.12, depth));
  ocean = mix(ocean, vec3(0.004, 0.03, 0.11), smoothstep(0.12, 0.7, depth));
  float iceLat = mix(82.0, 64.0, winter * uSnowCoverage);
  float seaIce = smoothstep(iceLat - 2.0, iceLat + 2.0, absLat + (det - 0.5) * 6.0) * (1.0 - land);
  ocean = mix(ocean, vec3(0.62, 0.72, 0.80), seaIce * 0.9);

  // animated wave normal, faded with distance to avoid shimmer
  float camDist = length(cameraPosition - vWorldPos);
  float waveFade = 1.0 - smoothstep(0.6, 3.5, camDist);
  vec3 wp = P * 140.0;
  float t = uTime * 0.25;
  vec3 wn = vec3(gNoise3(wp + vec3(t, 0.0, t * 0.7)), gNoise3(wp * 1.37 + vec3(-t * 0.8, t * 0.5, 4.1)), gNoise3(wp * 0.71 + vec3(2.3, -t * 0.6, t))) - 0.5;
  vec3 No = normalize(N + (wn - N * dot(wn, N)) * (0.04 + 0.12 * waveFade));

  // --- lighting ---
  vec3 albedo = mix(ocean, col, land);
  vec3 Ns = normalize(mix(No, Nl, land));
  float ndl = dot(N, L);
  float dayGeo = smoothstep(-0.10, 0.18, ndl);
  float diff = max(dot(Ns, L), 0.0) * smoothstep(-0.05, 0.1, ndl);
  float twi = exp(-pow((ndl - 0.02) / 0.12, 2.0));
  vec3 sunCol = vec3(1.0, 0.96, 0.90) * 3.0 * mix(vec3(1.0), vec3(1.35, 0.62, 0.30), twi);
  vec3 lit = albedo * (sunCol * diff + vec3(0.020, 0.028, 0.045));
  vec3 H = normalize(L + V);
  float nh = max(dot(Ns, H), 0.0);
  float spec = pow(nh, 220.0) * 3.5 + pow(nh, 24.0) * 0.08;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 5.0);
  float water = (1.0 - land) * (1.0 - seaIce);
  lit += water * (sunCol * spec * dayGeo + vec3(0.25, 0.45, 0.9) * fres * 0.35 * dayGeo);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  lit += vec3(0.10, 0.24, 0.60) * rim * dayGeo * 0.8 + vec3(0.6, 0.25, 0.08) * rim * twi * 0.6;

  // --- night side: city lights + moonlit snow ---
  float night = 1.0 - smoothstep(-0.18, 0.04, ndl);
  float twinkle = 0.85 + 0.3 * gNoise3(P * 160.0 + vec3(uTime * 0.6));
  lit += vec3(1.0, 0.58, 0.20) * pow(m.b, 1.6) * 2.4 * uCityGlow * night * twinkle * land * (1.0 - snow * 0.3);
  lit += albedo * vec3(0.010, 0.014, 0.024) * night;

  // --- aurora borealis (Arctic oval ~65-78N, night side) ---
  float ao = smoothstep(60.0, 66.0, latDeg) * (1.0 - smoothstep(74.0, 80.0, latDeg));
  float c1 = gNoise3(vec3(P.x * 7.0 + uTime * 0.15, P.z * 7.0, uTime * 0.3));
  float c2 = gNoise3(vec3(P.x * 19.0, P.z * 19.0 - uTime * 0.2, uTime * 0.5));
  float band = smoothstep(0.45, 0.85, c1 * 0.7 + c2 * 0.45);
  vec3 aurCol = mix(vec3(0.05, 1.0, 0.42), vec3(0.08, 0.65, 0.95), c2);
  lit += aurCol * ao * band * uAuroraStrength * night * 0.9;

  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export interface GlobeMaterialOptions {
  worldMap?: THREE.Texture | null;
  textureWidth?: number;
  textureHeight?: number;
  bumpStrength?: number;
}

export type GlobeUniforms = {
  uWorldMap: THREE.IUniform<THREE.Texture | null>;
  uTexel: THREE.IUniform<THREE.Vector2>;
  uSunDir: THREE.IUniform<THREE.Vector3>;
  uTime: THREE.IUniform<number>;
  uYearProgress: THREE.IUniform<number>;
  uSnowCoverage: THREE.IUniform<number>;
  uAutumnWarmth: THREE.IUniform<number>;
  uSpringTint: THREE.IUniform<number>;
  uCityGlow: THREE.IUniform<number>;
  uAuroraStrength: THREE.IUniform<number>;
  uBumpStrength: THREE.IUniform<number>;
};

export type GlobeShaderMaterial = THREE.ShaderMaterial & { uniforms: GlobeUniforms };

export function createGlobeMaterial(options: GlobeMaterialOptions = {}): GlobeShaderMaterial {
  const w = options.textureWidth ?? 512;
  const h = options.textureHeight ?? 256;
  const uniforms: GlobeUniforms = {
    uWorldMap: { value: options.worldMap ?? null },
    uTexel: { value: new THREE.Vector2(1 / w, 1 / h) },
    uSunDir: { value: new THREE.Vector3(1, 0, 0) },
    uTime: { value: 0 },
    uYearProgress: { value: 0.5 },
    uSnowCoverage: { value: 0.85 },
    uAutumnWarmth: { value: 0 },
    uSpringTint: { value: 0 },
    uCityGlow: { value: 1 },
    uAuroraStrength: { value: 0.5 },
    uBumpStrength: { value: options.bumpStrength ?? 7 },
  };
  const mat = new THREE.ShaderMaterial({ name: "AstroGlobeEarth", uniforms, vertexShader: EARTH_VERTEX_SHADER, fragmentShader: EARTH_FRAGMENT_SHADER });
  return mat as GlobeShaderMaterial;
}

// ---------------------------------------------------------------------------
// Clouds (radius 1.016)
// ---------------------------------------------------------------------------

export const CLOUD_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vObjPos;
varying vec3 vWorldNormal;
void main() {
  vUv = uv;
  vObjPos = position;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const CLOUD_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uWorldMap;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCoverage;
uniform float uOpacity;
varying vec2 vUv;
varying vec3 vObjPos;
varying vec3 vWorldNormal;
${GLOBE_NOISE_GLSL}
void main() {
  vec3 P = normalize(vObjPos);
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  float latDeg = degrees(asin(clamp(P.y, -1.0, 1.0)));
  float absLat = abs(latDeg);
  float t = uTime * 0.012;
  vec3 warp = vec3(gNoise3(P * 2.1 + vec3(t, 0.0, 0.0)), gNoise3(P * 2.1 + vec3(5.2, t, 1.3)), gNoise3(P * 2.1 + vec3(9.1, 2.7, t))) - 0.5;
  vec3 q = P * 3.2 + warp * 1.6;
  float n = gFbm3(q + vec3(0.0, 0.0, t * 2.0), 5);
  float seed = texture2D(uWorldMap, vUv).a;
  float bands = 0.22 * exp(-pow(latDeg / 8.0, 2.0)) + 0.26 * exp(-pow((absLat - 55.0) / 12.0, 2.0)) - 0.14 * exp(-pow((absLat - 24.0) / 8.0, 2.0));
  float d = n * 0.8 + seed * 0.3 + bands + (uCoverage - 0.5) * 0.4;
  float cloud = smoothstep(0.58, 0.86, d);
  float ndl = dot(N, L);
  float day = smoothstep(-0.15, 0.25, ndl);
  float twi = exp(-pow((ndl - 0.03) / 0.14, 2.0));
  vec3 col = mix(vec3(0.012, 0.016, 0.03), vec3(2.2) * (0.55 + 0.45 * max(ndl, 0.0)), day);
  col = mix(col, vec3(2.0, 0.95, 0.45), twi * 0.6);
  float alpha = cloud * uOpacity * mix(0.25, 0.95, day);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export type CloudShaderMaterial = THREE.ShaderMaterial & {
  uniforms: { uWorldMap: THREE.IUniform<THREE.Texture | null>; uSunDir: THREE.IUniform<THREE.Vector3>; uTime: THREE.IUniform<number>; uCoverage: THREE.IUniform<number>; uOpacity: THREE.IUniform<number> };
};

export function createCloudMaterial(worldMap: THREE.Texture | null): CloudShaderMaterial {
  return new THREE.ShaderMaterial({
    name: "AstroGlobeClouds",
    uniforms: { uWorldMap: { value: worldMap }, uSunDir: { value: new THREE.Vector3(1, 0, 0) }, uTime: { value: 0 }, uCoverage: { value: 0.5 }, uOpacity: { value: 0.9 } },
    vertexShader: CLOUD_VERTEX_SHADER,
    fragmentShader: CLOUD_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
  }) as CloudShaderMaterial;
}

// ---------------------------------------------------------------------------
// Atmosphere (radius 1.055, BackSide, additive)
// ---------------------------------------------------------------------------

export const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uCenter;
uniform float uPlanetRadius;
uniform float uAtmoRadius;
uniform float uIntensity;
varying vec3 vWorldPos;
void main() {
  vec3 ro = cameraPosition - uCenter;
  vec3 rd = normalize(vWorldPos - cameraPosition);
  float tca = max(-dot(ro, rd), 0.0);
  vec3 cp = ro + rd * tca;
  float b = length(cp);
  float g = clamp((uAtmoRadius - b) / (uAtmoRadius - uPlanetRadius), 0.0, 1.0);
  g = pow(g, 1.7);
  vec3 L = normalize(uSunDir);
  float s = dot(cp / max(b, 1e-4), L);
  float lit = smoothstep(-0.25, 0.45, s);
  float sunset = exp(-pow(s / 0.22, 2.0));
  vec3 col = vec3(0.22, 0.5, 1.0) * lit * 1.6 + vec3(1.0, 0.42, 0.10) * sunset * 1.3;
  float mie = pow(max(dot(rd, L), 0.0), 8.0) * 0.6;
  col += vec3(1.0, 0.7, 0.4) * mie * lit;
  gl_FragColor = vec4(col * g * uIntensity, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export type AtmosphereShaderMaterial = THREE.ShaderMaterial & {
  uniforms: { uSunDir: THREE.IUniform<THREE.Vector3>; uCenter: THREE.IUniform<THREE.Vector3>; uPlanetRadius: THREE.IUniform<number>; uAtmoRadius: THREE.IUniform<number>; uIntensity: THREE.IUniform<number> };
};

export function createAtmosphereMaterial(planetRadius = 1.0, atmosphereRadius = 1.055): AtmosphereShaderMaterial {
  return new THREE.ShaderMaterial({
    name: "AstroGlobeAtmosphere",
    uniforms: {
      uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      uCenter: { value: new THREE.Vector3() },
      uPlanetRadius: { value: planetRadius },
      uAtmoRadius: { value: atmosphereRadius },
      uIntensity: { value: 1.0 },
    },
    vertexShader: ATMOSPHERE_VERTEX_SHADER,
    fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  }) as AtmosphereShaderMaterial;
}

// ---------------------------------------------------------------------------
// Moon
// ---------------------------------------------------------------------------

export const MOON_VERTEX_SHADER = /* glsl */ `
varying vec3 vObjPos;
void main() {
  vObjPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const MOON_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uSunDirLocal;
varying vec3 vObjPos;
${GLOBE_NOISE_GLSL}
float moonHeight(vec3 p) {
  float c = gNoise3(p * 7.0);
  float crater = smoothstep(0.62, 0.78, c) - smoothstep(0.78, 0.86, c) * 1.4;
  return gFbm3(p * 9.0, 3) * 0.6 + crater * 0.25;
}
void main() {
  vec3 P = normalize(vObjPos);
  float mare = smoothstep(0.50, 0.60, gFbm3(P * 1.6 + vec3(3.1, 1.7, 0.4), 4));
  float eps = 0.012;
  float h0 = moonHeight(P);
  vec3 grad = vec3(moonHeight(P + vec3(eps, 0.0, 0.0)) - h0, moonHeight(P + vec3(0.0, eps, 0.0)) - h0, moonHeight(P + vec3(0.0, 0.0, eps)) - h0) / eps;
  grad -= P * dot(grad, P);
  vec3 Np = normalize(P - grad * 0.06);
  vec3 L = normalize(uSunDirLocal);
  vec3 albedo = mix(vec3(0.36, 0.35, 0.33), vec3(0.09, 0.09, 0.10), mare) * (0.8 + 0.4 * h0);
  float diff = max(dot(Np, L), 0.0) * smoothstep(-0.03, 0.12, dot(P, L));
  vec3 col = albedo * (diff * 2.6 + 0.012);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export type MoonShaderMaterial = THREE.ShaderMaterial & { uniforms: { uSunDirLocal: THREE.IUniform<THREE.Vector3> } };

export function createMoonMaterial(): MoonShaderMaterial {
  return new THREE.ShaderMaterial({
    name: "AstroGlobeMoon",
    uniforms: { uSunDirLocal: { value: new THREE.Vector3(1, 0, 0) } },
    vertexShader: MOON_VERTEX_SHADER,
    fragmentShader: MOON_FRAGMENT_SHADER,
  }) as MoonShaderMaterial;
}

// ---------------------------------------------------------------------------
// Stars (THREE.Points)
// ---------------------------------------------------------------------------

export const STAR_VERTEX_SHADER = /* glsl */ `
attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;
uniform float uTime;
uniform float uPixelRatio;
varying vec3 vColor;
void main() {
  float tri = abs(fract(uTime * 0.35 + aPhase) * 2.0 - 1.0);
  vColor = aColor * (0.7 + 0.3 * tri);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPixelRatio;
}
`;

export const STAR_FRAGMENT_SHADER = /* glsl */ `
varying vec3 vColor;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  if (d > 1.0) discard;
  gl_FragColor = vec4(vColor * exp(-d * 4.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export type StarShaderMaterial = THREE.ShaderMaterial & { uniforms: { uTime: THREE.IUniform<number>; uPixelRatio: THREE.IUniform<number> } };

export function createStarMaterial(pixelRatio = 1): StarShaderMaterial {
  return new THREE.ShaderMaterial({
    name: "AstroGlobeStars",
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } },
    vertexShader: STAR_VERTEX_SHADER,
    fragmentShader: STAR_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }) as StarShaderMaterial;
}

// ---------------------------------------------------------------------------
// Water sphere (sea level, radius 1.0): glossy Planetary Annihilation-style ocean
// ---------------------------------------------------------------------------

export const WATER_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vObjNormal;
void main() {
  vUv = uv;
  vObjNormal = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const WATER_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uWorldMap;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uYearProgress;
uniform float uSnowCoverage;
uniform float uGloss;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vObjNormal;
${GLOBE_NOISE_GLSL}
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 P = normalize(vObjNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec4 m = texture2D(uWorldMap, vUv);
  float h = m.r;
  float det = m.a;
  float depth = clamp((0.5 - h) * 2.0, 0.0, 1.0);
  float latDeg = degrees(asin(clamp(P.y, -1.0, 1.0)));
  float absLat = abs(latDeg);

  // turquoise / jade shallows -> cerulean -> saturated sapphire deep ocean
  vec3 cShallow = vec3(0.03, 0.62, 0.58);
  vec3 cJade = vec3(0.02, 0.36, 0.42);
  vec3 cMid = vec3(0.012, 0.16, 0.46);
  vec3 cDeep = vec3(0.006, 0.045, 0.22);
  vec3 ocean = mix(cShallow, cJade, smoothstep(0.0, 0.05, depth));
  ocean = mix(ocean, cMid, smoothstep(0.05, 0.22, depth));
  ocean = mix(ocean, cDeep, smoothstep(0.22, 0.8, depth));
  // bright surf line right at the coast
  float foam = (1.0 - smoothstep(0.0, 0.025, depth)) * (0.6 + 0.4 * gNoise3(P * 260.0 + vec3(uTime * 0.3)));
  ocean = mix(ocean, vec3(0.75, 0.92, 0.9), foam * 0.45);

  // seasonal sea ice (opposite hemispheres)
  float hemi = smoothstep(-4.0, 4.0, latDeg);
  float winterN = 0.5 + 0.5 * cos(6.2831853 * uYearProgress);
  float winter = mix(1.0 - winterN, winterN, hemi);
  float iceLat = mix(82.0, 64.0, winter * uSnowCoverage);
  float seaIce = smoothstep(iceLat - 2.0, iceLat + 2.0, absLat + (det - 0.5) * 6.0);
  ocean = mix(ocean, vec3(0.62, 0.72, 0.80), seaIce * 0.9);

  // animated wave normal, faded with distance to avoid shimmer
  float camDist = length(cameraPosition - vWorldPos);
  float waveFade = 1.0 - smoothstep(0.6, 3.5, camDist);
  vec3 wp = P * 140.0;
  float t = uTime * 0.25;
  vec3 wn = vec3(gNoise3(wp + vec3(t, 0.0, t * 0.7)), gNoise3(wp * 1.37 + vec3(-t * 0.8, t * 0.5, 4.1)), gNoise3(wp * 0.71 + vec3(2.3, -t * 0.6, t))) - 0.5;
  vec3 Ns = normalize(N + (wn - N * dot(wn, N)) * (0.035 + 0.11 * waveFade));

  float ndl = dot(N, L);
  float dayGeo = smoothstep(-0.10, 0.18, ndl);
  float diff = max(dot(Ns, L), 0.0) * smoothstep(-0.05, 0.1, ndl);
  float twi = exp(-pow((ndl - 0.02) / 0.12, 2.0));
  vec3 sunCol = vec3(1.0, 0.96, 0.90) * 3.0 * mix(vec3(1.0), vec3(1.35, 0.62, 0.30), twi);
  vec3 lit = ocean * (sunCol * diff + vec3(0.020, 0.030, 0.050));
  vec3 H = normalize(L + V);
  float nh = max(dot(Ns, H), 0.0);
  float spec = (pow(nh, 260.0) * 4.0 + pow(nh, 30.0) * 0.12) * uGloss;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 5.0);
  float water = 1.0 - seaIce;
  lit += water * (sunCol * spec * dayGeo + vec3(0.25, 0.5, 0.95) * fres * 0.4 * dayGeo);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  lit += vec3(0.10, 0.24, 0.60) * rim * dayGeo * 0.8 + vec3(0.6, 0.25, 0.08) * rim * twi * 0.6;
  float night = 1.0 - smoothstep(-0.18, 0.04, ndl);
  lit += ocean * vec3(0.010, 0.014, 0.026) * night;

  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export type WaterShaderMaterial = THREE.ShaderMaterial & {
  uniforms: {
    uWorldMap: THREE.IUniform<THREE.Texture | null>;
    uSunDir: THREE.IUniform<THREE.Vector3>;
    uTime: THREE.IUniform<number>;
    uYearProgress: THREE.IUniform<number>;
    uSnowCoverage: THREE.IUniform<number>;
    uGloss: THREE.IUniform<number>;
  };
};

/** Glossy sea-level ocean sphere material (1 draw call). */
export function createWaterMaterial(worldMap: THREE.Texture | null): WaterShaderMaterial {
  return new THREE.ShaderMaterial({
    name: "AstroGlobeWater",
    uniforms: {
      uWorldMap: { value: worldMap },
      uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      uTime: { value: 0 },
      uYearProgress: { value: 0.5 },
      uSnowCoverage: { value: 0.85 },
      uGloss: { value: 1 },
    },
    vertexShader: WATER_VERTEX_SHADER,
    fragmentShader: WATER_FRAGMENT_SHADER,
  }) as WaterShaderMaterial;
}

/** All custom shader pairs, for validation tooling. */
export const GLOBE_SHADER_SOURCES = {
  earth: { vertex: EARTH_VERTEX_SHADER, fragment: EARTH_FRAGMENT_SHADER },
  clouds: { vertex: CLOUD_VERTEX_SHADER, fragment: CLOUD_FRAGMENT_SHADER },
  atmosphere: { vertex: ATMOSPHERE_VERTEX_SHADER, fragment: ATMOSPHERE_FRAGMENT_SHADER },
  moon: { vertex: MOON_VERTEX_SHADER, fragment: MOON_FRAGMENT_SHADER },
  stars: { vertex: STAR_VERTEX_SHADER, fragment: STAR_FRAGMENT_SHADER },
  water: { vertex: WATER_VERTEX_SHADER, fragment: WATER_FRAGMENT_SHADER },
} as const;
