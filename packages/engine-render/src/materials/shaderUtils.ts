/**
 * Small helpers for patching Three.js built-in shaders via onBeforeCompile.
 */
import * as THREE from "three";
import type { LinearRgb } from "../types.js";

export type InjectMode = "before" | "after" | "replace";

/** Error thrown when an expected Three.js shader chunk anchor is missing. */
export class ShaderInjectionError extends Error {
  constructor(anchor: string, where: string) {
    super("Astro materials: shader anchor '" + anchor + "' not found in " + where + " (Three.js version mismatch?)");
    this.name = "ShaderInjectionError";
  }
}

/** Insert GLSL before/after, or replace, a '#include <chunk>' anchor. Throws if the anchor is missing. */
export function injectChunk(source: string, chunk: string, code: string, mode: InjectMode, where = "shader"): string {
  const anchor = "#include <" + chunk + ">";
  const idx = source.indexOf(anchor);
  if (idx < 0) throw new ShaderInjectionError(anchor, where);
  const replacement = mode === "before" ? code + "\n" + anchor : mode === "after" ? anchor + "\n" + code : code;
  return source.slice(0, idx) + replacement + source.slice(idx + anchor.length);
}

/** A THREE.Color holding a linear-space palette colour (no colour-space conversion applied). */
export function linearColor(c: LinearRgb): THREE.Color {
  return new THREE.Color().setRGB(c[0], c[1], c[2], THREE.LinearSRGBColorSpace);
}

/** A Vector3 holding a linear colour, for raw vec3 uniforms. */
export function linearVec3(c: LinearRgb): THREE.Vector3 {
  return new THREE.Vector3(c[0], c[1], c[2]);
}

/** Strip GLSL comments, so tests can scan for banned patterns (e.g. sin-hash). */
export function stripGlslComments(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
}
