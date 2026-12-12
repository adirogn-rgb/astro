/**
 * Procedural sky dome: Rayleigh-style horizon->zenith gradient, warm twilight
 * glow towards the sun, Mie sun disc/halo, discreet moon and subtle stars.
 * Owner: Astro Vær & Atmosfære.
 */
import * as THREE from "three";
import type { AtmosphereEvaluation } from "./solar.js";

const SKY_VERTEX = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  // Pin to just inside the far plane: never clipped, never occludes the world.
  gl_Position.z = gl_Position.w * 0.99995;
}
`;

const SKY_FRAGMENT = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSunColor;
uniform vec3 uMoonColor;
uniform vec3 uGlowColor;
uniform float uTwilight;
uniform float uAfterglow;
uniform float uBlueHour;
uniform float uNight;
uniform float uStars;
uniform float uCloudCover;
uniform float uTime;
uniform float uEnvMode;
varying vec3 vDir;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float up = clamp(h, 0.0, 1.0);

  // Rayleigh-like gradient with a soft haze band at the horizon.
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.5));
  col = mix(col, uHorizon, exp(-up * 16.0) * 0.3);
  col = mix(col, uGround, smoothstep(0.0, -0.2, h));

  // Warm sunrise/sunset glow hugging the horizon on the sun side, continuing
  // as a rich amber afterglow while the sun is just below the horizon.
  vec2 dxz = normalize(dir.xz + vec2(1e-5));
  vec2 sxz = normalize(uSunDir.xz + vec2(1e-5));
  float az = dot(dxz, sxz) * 0.5 + 0.5;
  float glowAmt = max(uTwilight, uAfterglow * 1.05);
  float band = exp(-abs(h - 0.015) * 5.0);
  col += uGlowColor * (glowAmt * band * pow(az, 2.4) * 1.1);
  // Softer, wider amber wash along the whole sun-side horizon.
  float wide = exp(-max(h, 0.0) * 3.2) * step(-0.05, h);
  col += uGlowColor * vec3(1.0, 0.9, 0.8) * (glowAmt * wide * az * az * 0.22);

  // Peach / rose transition above the glow, fading into the blue-hour sky.
  float peachBand = exp(-pow((h - 0.16) * 5.5, 2.0));
  vec3 peach = vec3(1.0, 0.52, 0.5);
  col = mix(col, peach * (0.35 + 0.65 * max(col.r, 0.25)), peachBand * glowAmt * (0.25 + 0.35 * az) * 0.55);
  // Blue hour: upper sky deepens to saturated blue-violet (Earth's shadow rising opposite the sun).
  float upper = smoothstep(0.12, 0.6, h);
  vec3 blueViolet = vec3(0.045, 0.07, 0.26);
  col = mix(col, blueViolet, upper * uBlueHour * 0.45);
  // Opposite the sun: dusky rose "belt of Venus" just above the horizon during afterglow.
  float anti = 1.0 - az;
  float venus = exp(-pow((h - 0.07) * 9.0, 2.0)) * anti * anti;
  col = mix(col, vec3(0.62, 0.36, 0.5), venus * uAfterglow * 0.35);

  // Mie forward-scattering halo (Henyey-Greenstein, g = 0.76).
  float cosA = dot(dir, uSunDir);
  float g = 0.76;
  float mie = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * cosA, 1e-4), 1.5) * 0.011;
  float sunVis = smoothstep(-0.12, 0.02, uSunDir.y);
  col += uSunColor * mie * sunVis * (0.55 + 0.6 * uTwilight) * (1.0 - 0.6 * uCloudCover);

  if (uEnvMode < 0.5) {
    float aboveHorizon = smoothstep(-0.02, 0.01, h);
    float disc = smoothstep(0.99955, 0.99988, cosA);
    col += uSunColor * disc * 5.0 * sunVis * aboveHorizon * (1.0 - 0.75 * uCloudCover);

    float cosM = dot(dir, uMoonDir);
    float mdisc = smoothstep(0.99935, 0.99968, cosM);
    float mhalo = pow(max(cosM, 0.0), 260.0) * 0.07;
    col += uMoonColor * (mdisc * 1.4 + mhalo) * uNight * aboveHorizon;

    vec3 cell = floor(dir * 260.0);
    float s = hash13(cell);
    float star = smoothstep(0.9968, 1.0, s);
    float twinkle = 0.65 + 0.35 * sin(uTime * 2.3 + s * 400.0);
    col += vec3(0.85, 0.9, 1.0) * star * twinkle * uStars * smoothstep(0.02, 0.25, h) * 1.3;
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Creates the sky shader. envMode drops the sun disc and stars (for PMREM IBL capture). */
export function createSkyMaterial(envMode = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    name: envMode ? "AstroSkyEnv" : "AstroSky",
    vertexShader: SKY_VERTEX,
    fragmentShader: SKY_FRAGMENT,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms: {
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uMoonDir: { value: new THREE.Vector3(0, -1, 0) },
      uZenith: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uGround: { value: new THREE.Color() },
      uSunColor: { value: new THREE.Color() },
      uMoonColor: { value: new THREE.Color() },
      uGlowColor: { value: new THREE.Color() },
      uTwilight: { value: 0 },
      uAfterglow: { value: 0 },
      uBlueHour: { value: 0 },
      uNight: { value: 0 },
      uStars: { value: 0 },
      uCloudCover: { value: 0 },
      uTime: { value: 0 },
      uEnvMode: { value: envMode ? 1 : 0 },
    },
  });
}

const setLinear = (c: unknown, rgb: readonly [number, number, number]): void => {
  (c as THREE.Color).setRGB(rgb[0], rgb[1], rgb[2], THREE.LinearSRGBColorSpace);
};

/** Pushes an evaluated atmosphere into the sky shader uniforms. */
export function applySkyUniforms(material: THREE.ShaderMaterial, e: AtmosphereEvaluation, timeSeconds: number): void {
  const u = material.uniforms;
  (u["uSunDir"]!.value as THREE.Vector3).set(e.sunDirection.x, e.sunDirection.y, e.sunDirection.z);
  (u["uMoonDir"]!.value as THREE.Vector3).set(e.moonDirection.x, e.moonDirection.y, e.moonDirection.z);
  setLinear(u["uZenith"]!.value, e.zenithColor);
  setLinear(u["uHorizon"]!.value, e.horizonColor);
  setLinear(u["uGround"]!.value, e.groundColor);
  setLinear(u["uSunColor"]!.value, e.sunColor);
  setLinear(u["uMoonColor"]!.value, e.moonColor);
  setLinear(u["uGlowColor"]!.value, e.glowColor);
  u["uTwilight"]!.value = e.twilight;
  u["uAfterglow"]!.value = e.afterglow;
  u["uBlueHour"]!.value = e.blueHour;
  u["uNight"]!.value = e.night;
  u["uStars"]!.value = e.starVisibility;
  u["uCloudCover"]!.value = e.preset.cloudCover;
  u["uTime"]!.value = timeSeconds;
}

export interface SkyDome {
  readonly mesh: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  readonly material: THREE.ShaderMaterial;
  readonly geometry: THREE.SphereGeometry;
  dispose(): void;
}

/**
 * A camera-centred sky sphere. It re-centres on the rendering camera in
 * onBeforeRender, so it works for any camera rig and any far plane.
 */
export function createSkyDome(radius: number, envMode = false, widthSegments = 48, heightSegments = 24): SkyDome {
  const geometry = new THREE.SphereGeometry(radius, widthSegments, heightSegments);
  const material = createSkyMaterial(envMode);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = envMode ? "AstroSkyDomeEnv" : "AstroSkyDome";
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  if (!envMode) {
    mesh.matrixAutoUpdate = false;
    mesh.onBeforeRender = (_r, _s, camera) => {
      camera.getWorldPosition(mesh.position);
      mesh.updateMatrix();
      mesh.updateMatrixWorld(true);
    };
  }
  return {
    mesh,
    material,
    geometry,
    dispose() {
      mesh.removeFromParent();
      geometry.dispose();
      material.dispose();
    },
  };
}
