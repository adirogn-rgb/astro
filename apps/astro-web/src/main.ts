/**
 * Astro web bootstrap — minimal Three.js WebGL2 setup that verifies the canvas,
 * the workspace package graph and the fixed-timestep loop.
 */
import * as THREE from "three";
import { FixedTimestepLoop } from "@astro/engine-core";
import { MOBILE_RENDER_BUDGET, DESKTOP_RENDER_BUDGET } from "@astro/engine-render";
import { mountHud } from "@astro/engine-ui";
import { createGameInfo } from "@astro/game-astro";

function main(): void {
  const canvas = document.querySelector<HTMLCanvasElement>("#astro-canvas");
  const hudRoot = document.querySelector<HTMLElement>("#hud");
  const fallback = document.querySelector<HTMLElement>("#fallback");
  if (!canvas || !hudRoot) throw new Error("Astro: missing #astro-canvas or #hud");

  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) {
    canvas.style.display = "none";
    if (fallback) fallback.style.display = "grid";
    return;
  }

  const isMobile = matchMedia("(pointer: coarse)").matches || Math.min(innerWidth, innerHeight) < 600;
  const budget = isMobile ? MOBILE_RENDER_BUDGET : DESKTOP_RENDER_BUDGET;

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, budget.dprRange[0]), budget.dprRange[1]));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070d);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
  camera.position.set(6, 5, 8);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x2a2f3a, 0.8));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(5, 8, 4);
  scene.add(sun);

  // Placeholder "planet" so the build visibly renders something.
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1.6, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x3b7dd8, roughness: 0.7 }),
  );
  scene.add(planet);
  const grid = new THREE.GridHelper(20, 20, 0x334466, 0x1c2436);
  grid.position.y = -2;
  scene.add(grid);

  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  addEventListener("resize", resize);
  resize();

  const hud = mountHud(hudRoot);
  const info = createGameInfo();
  const loop = new FixedTimestepLoop({ simHz: info.simHz });
  let simAngle = 0;
  let prevAngle = 0;
  let last = performance.now();
  let fps = 60;
  let day = 0;

  renderer.setAnimationLoop((now: number) => {
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    fps += ((dt > 0 ? 1 / dt : 60) - fps) * 0.05;
    loop.advance(dt, (tickDt) => {
      prevAngle = simAngle;
      simAngle += tickDt * 0.4;
    });
    planet.rotation.y = prevAngle + (simAngle - prevAngle) * loop.alpha;
    renderer.render(scene, camera);
    day = Math.floor(loop.tick / info.simHz);
    hud.update({ clock: { day, year: 0, timeScale: 1 }, fps });
  });

  console.info(`[astro] WebGL2 ready — ${info.name}, chunks ${info.chunkSize}×${info.chunkSize}, ${budget.tier} budget`);
}

main();
