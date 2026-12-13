/**
 * Compose globe shaders the way three.js r187 does for a WebGL2 ShaderMaterial
 * (GLSL ES 3.00 prefix, built-in uniforms/attributes, resolved #include chunks,
 * ACES tone mapping + sRGB output), so they can be checked with glslangValidator.
 */
import * as THREE from "three";

const chunks = THREE.ShaderChunk as unknown as Record<string, string>;

export function resolveShaderIncludes(src: string, depth = 0): string {
  if (depth > 8) return src;
  return src.replace(/^[ \t]*#include +<([\w\d.]+)>/gm, (_m, name: string) => {
    const chunk = chunks[name];
    if (chunk === undefined) throw new Error("Unknown shader chunk: " + name);
    return resolveShaderIncludes(chunk, depth + 1);
  });
}

const VERTEX_PREFIX = [
  "#version 300 es",
  "precision highp float;",
  "precision highp int;",
  "#define attribute in",
  "#define varying out",
  "#define texture2D texture",
  "uniform mat4 modelMatrix;",
  "uniform mat4 modelViewMatrix;",
  "uniform mat4 projectionMatrix;",
  "uniform mat4 viewMatrix;",
  "uniform mat3 normalMatrix;",
  "uniform vec3 cameraPosition;",
  "uniform bool isOrthographic;",
  "in vec3 position;",
  "in vec3 normal;",
  "in vec2 uv;",
].join("\n");

function fragmentPrefix(): string {
  return [
    "#version 300 es",
    "precision highp float;",
    "precision highp int;",
    "precision highp sampler2D;",
    "#define varying in",
    "layout(location = 0) out highp vec4 pc_fragColor;",
    "#define gl_FragColor pc_fragColor",
    "#define texture2D texture",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#define TONE_MAPPING",
    resolveShaderIncludes("#include <tonemapping_pars_fragment>"),
    "vec3 toneMapping( vec3 color ) { return ACESFilmicToneMapping( color ); }",
    resolveShaderIncludes("#include <colorspace_pars_fragment>"),
    "vec4 linearToOutputTexel( vec4 value ) { return sRGBTransferOETF( value ); }",
  ].join("\n");
}

export function composeShaderForValidation(stage: "vertex" | "fragment", source: string): string {
  const body = resolveShaderIncludes(source);
  return (stage === "vertex" ? VERTEX_PREFIX : fragmentPrefix()) + "\n" + body;
}
