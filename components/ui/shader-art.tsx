"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

export type ShaderArtProps = {
  /** How fast the field flows: 0 holds the shapes, 1 is calm, up to 4. */
  speed?: number;
  /** Strength of the accent glow (or, with `image`, of the warp), from 0 to 1. */
  intensity?: number;
  /** Size of the shapes: 2 makes them twice as large (0.25 to 4). */
  scale?: number;
  /** The field leans softly towards the pointer. */
  interactive?: boolean;
  /** Holds the current frame. */
  paused?: boolean;
  /** CSS colours in place of the tokens: base `--background`, accent `--primary`, ink `--foreground`. */
  colors?: { base?: string; accent?: string; ink?: string };
  /**
   * A picture to flow instead of the generated field. Its pixels are only moved, never
   * recoloured, and it shows as a plain CSS background until the canvas takes over.
   */
  image?: string;
  className?: string;
  /** Content over the field; it stays readable and focusable. */
  children?: ReactNode;
};

type Colors = Required<NonNullable<ShaderArtProps["colors"]>>;
type Live = Colors & Omit<ShaderArtProps, "children" | "className" | "colors" | "image">;
type Gl = WebGLRenderingContext;
type Env = { canvas: HTMLCanvasElement; gl: Gl; present?: () => void; lost: (on: boolean) => void; onPaint: () => void };
type Scene = NonNullable<ReturnType<typeof buildScene>>;

const RANGE = { intensity: [0, 1, 0.7], scale: [0.25, 4, 1], speed: [0, 4, 1] }; // min, max, default
/** DPR cap, pixel budget, pull easing (per s), first second of flow, longest frame step (s), image fade-in (s),
 * how fast the pull follows the pointer (per s) and the picture's mesh (columns, rows). */
const LIMITS = {
  dpr: 2,
  ease: 3,
  fade: 1.5,
  follow: 7,
  mesh: [128, 72] as const,
  pixels: 2_000_000,
  start: 80,
  step: 0.1,
};
const UNIFORMS = ["view", "field", "base", "accent", "ink", "tex", "size"];

const VERTEX = `attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

/** Gradient noise (fbm), shared by both fragment shaders. */
const NOISE = `vec2 hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.103, 0.0973)); q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), e = vec2(1, 0);
  return mix(mix(dot(hash(i), f), dot(hash(i + e), f - e), u.x),
    mix(dot(hash(i + e.yx), f - e.yx), dot(hash(i + 1.0), f - 1.0), u.x), u.y);
}
float fbm(vec2 p) {
  float sum = 0.0;
  for (int i = 0; i < 4; i++) {
    sum += 0.5 * pow(0.45, float(i)) * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7);
  }
  return sum;
}`;

/** Gradient noise (fbm) warped through itself twice: slow smoke whose crests glow with the accent. */
const FRAGMENT = `precision highp float;
uniform vec3 base, accent, ink;
uniform vec4 view, field; // view: size, pointer; field: time, scale, intensity, pull
${NOISE}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * view.xy) / min(view.x, view.y), d = uv - view.zw;
  float near = field.w * exp(-dot(d, d) * 5.0), t = field.x * 0.04;
  vec2 p = (uv - d * near * 0.5) * 0.85 / field.y;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.5 * t));
  float v = clamp(0.5 + 1.8 * fbm(p + 2.4 * r), 0.0, 1.0), lift = v + 0.9 * (length(r) - 0.15);
  float light = smoothstep(0.35, 0.7, dot(base, vec3(0.2126, 0.7152, 0.0722)));
  vec3 shade = mix(base * 0.7, mix(base, ink, 0.08), light);
  vec3 color = mix(shade, mix(base, accent, mix(0.12, 0.08, light)), smoothstep(0.2, 0.8, v));
  float halo = pow(smoothstep(0.3, 1.0, lift), 2.0), core = pow(smoothstep(0.7, 1.05, lift), 2.0);
  float glow = (halo + core) * 0.75 * mix(1.0, 0.7, light) + near * 0.3;
  color = mix(color, accent, clamp(glow * field.z, 0.0, 1.0));
  float sheen = exp(-abs(q.x - q.y) * 18.0) * smoothstep(0.3, 0.8, v) * mix(0.1, 0.05, light);
  color = mix(color, ink, core * core * mix(0.4, 0.0, light) * field.z + sheen);
  color = mix(color, shade, smoothstep(0.35, 1.25, length(uv)) * 0.5);
  gl_FragColor = vec4(color + hash(gl_FragCoord.xy + fract(field.x) * 61.0).x / 170.0, 1.0);
}`;

/**
 * The same flowing noise, but it only moves where a picture is sampled: each pixel keeps the
 * picture's own colour. The noise runs per vertex of a fine mesh (a few thousand points, not
 * millions of pixels) and the pixels just read the picture at the interpolated position, so
 * the motion is smooth and cheap. The warp is pinned at the edges, and at strength 0 it is the
 * plain picture, fitted like CSS `background-size: cover` and centred.
 */
const VERTEX_IMAGE = `attribute vec2 position;
uniform vec2 size; // picture size in pixels
uniform vec4 view, field; // view: size, pointer; field: time, scale, strength, pull
varying vec2 at;
${NOISE}
void main() {
  vec2 frag = position * 0.5 + 0.5, unit = vec2(min(view.x, view.y)) / view.xy;
  vec2 uv = (frag - 0.5) / unit, d = uv - view.zw;
  float near = field.w * exp(-dot(d, d) * 3.0), t = field.x * 0.1;
  vec2 p = uv * 0.9 / field.y;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.5 * t));
  vec2 edge = smoothstep(0.0, 0.06, frag) * smoothstep(0.0, 0.06, 1.0 - frag);
  vec2 moved = frag + (r * 0.3 - d * near * 0.2) * field.z * unit * edge.x * edge.y;
  float wide = (view.x / view.y) / (size.x / size.y);
  vec2 fit = wide < 1.0 ? vec2(wide, 1.0) : vec2(1.0, 1.0 / wide);
  at = (moved - 0.5) * fit + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT_IMAGE = `precision highp float;
uniform sampler2D tex;
varying vec2 at;
void main() { gl_FragColor = vec4(texture2D(tex, at).rgb, 1.0); }`;

/** Clip-space grid of `cols` × `rows` cells: its corners, and the triangles that join them. */
function meshOf([cols, rows]: readonly [number, number]) {
  const corners: number[] = [];
  const triangles: number[] = [];
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      corners.push((x / cols) * 2 - 1, (y / rows) * 2 - 1);
    }
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const a = y * (cols + 1) + x;
      const b = a + cols + 1;
      triangles.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  return { corners: new Float32Array(corners), triangles: new Uint16Array(triangles) };
}

/** The program and its geometry (a triangle, or the picture's mesh); `null`, with nothing left behind, when it does not link. */
function buildScene(gl: Gl, textured: boolean) {
  const [program, buffer, index] = [gl.createProgram(), gl.createBuffer(), gl.createBuffer()];
  const stages = {
    [gl.VERTEX_SHADER]: textured ? VERTEX_IMAGE : VERTEX,
    [gl.FRAGMENT_SHADER]: textured ? FRAGMENT_IMAGE : FRAGMENT,
  };
  for (const [kind, source] of Object.entries(stages)) {
    const shader = gl.createShader(Number(kind));
    if (program && shader) {
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.deleteShader(shader);
  }
  if (program) {
    gl.bindAttribLocation(program, 0, "position");
    gl.linkProgram(program);
  }
  const linked = program && buffer && index && gl.getProgramParameter(program, gl.LINK_STATUS);
  if (!linked) {
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
    gl.deleteBuffer(index);
    return null;
  }
  const mesh = textured ? meshOf(LIMITS.mesh) : null;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const triangle = new Float32Array([-1, -1, 3, -1, -1, 3]);
  gl.bufferData(gl.ARRAY_BUFFER, mesh?.corners ?? triangle, gl.STATIC_DRAW);
  if (mesh) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.triangles, gl.STATIC_DRAW);
  }
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = UNIFORMS.map(
    (n) => [n, gl.getUniformLocation(program, n)] as const
  );
  const count = mesh?.triangles.length ?? 0; // 0: the plain triangle
  return { at: Object.fromEntries(at), buffer, count, index, program };
}

const READBACK: CanvasRenderingContext2DSettings = { willReadFrequently: true };
let paint: CanvasRenderingContext2D | null | undefined;

/** A CSS colour as `element` computes it, as a background (never inherited): sRGB and alpha 0–1. */
function rgbaOf(element: HTMLElement, value: string) {
  paint ??= document.createElement("canvas").getContext("2d", READBACK);
  element.style.backgroundColor = value;
  const fill = getComputedStyle(element).backgroundColor;
  element.style.backgroundColor = "";
  if (!paint) {
    return [0, 0, 0, 0];
  }
  paint.clearRect(0, 0, 1, 1);
  paint.fillStyle = "transparent";
  paint.fillStyle = fill;
  paint.fillRect(0, 0, 1, 1);
  return [...paint.getImageData(0, 0, 1, 1).data].map((byte) => byte / 255);
}

/** `top` (sRGB and alpha) laid over the opaque `ground`: how a translucent accent shows. */
function over(top: number[], ground: number[]) {
  const alpha = top[3] ?? 0;
  return ground.map((value, i) => (top[i] ?? 0) * alpha + value * (1 - alpha));
}

/** A setting as a finite number within its range, or its default. */
function within(live: Live, key: keyof typeof RANGE) {
  const [min = 0, max = 1, preset = 1] = RANGE[key];
  const value = live[key] ?? Number.NaN;
  return Number.isFinite(value) ? Math.min(Math.max(value, min), max) : preset;
}

/** Cap the decorative field independently of text and video resolution. */
function pixelsFor({ height, width }: { height: number; width: number }) {
  const ratio = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : LIMITS.dpr);
  const area = Math.max(1, width * height * ratio ** 2);
  const fit = ratio * Math.min(1, Math.sqrt(LIMITS.pixels / area));
  return [width, height].map((side) => Math.max(1, Math.floor(side * fit)));
}

/** The field on a canvas: each change asks for a frame, which asks for the next while it runs.
 * Without a scene (lost context, no link) it waits for the context to be restored.
 * In image mode it also draws nothing until the picture is in, so the CSS background shows. */
class Field {
  private readonly env: Env;
  private readonly textured: boolean;
  private readonly motion = matchMedia("(prefers-reduced-motion: reduce)");
  private readonly stops: (() => void)[] = [];
  private scene: Scene | null = null;
  private source: HTMLImageElement | null = null;
  private texture: WebGLTexture | null = null;
  private live: Live | null = null;
  private pixels: number[];
  private onScreen = true;
  private frame = 0;
  private last = 0;
  private time = LIMITS.start;
  private fade = 0;
  private painted = false;
  private pointer = { aimX: 0, aimY: 0, over: false, pull: 0, x: 0, y: 0 };

  constructor(env: Env, scene: Scene | null, textured: boolean) {
    this.env = env;
    this.textured = textured;
    this.release(scene);
    this.pixels = pixelsFor(env.canvas.getBoundingClientRect());
    this.watch();
  }

  /** New settings, or a new theme: the colours read again, then a frame. */
  update(live: Live | null) {
    this.live = live ?? this.live;
    const { base = "", accent = "", ink = "" } = this.live ?? {};
    const read = (value: string) => rgbaOf(this.env.canvas, value);
    const ground = read(base);
    const colours = { accent: read(accent), base: ground, ink: read(ink) };
    for (const [name, rgba] of Object.entries(colours)) {
      const rgb = over(rgba, ground).slice(0, 3);
      this.env.gl.uniform3fv(this.scene?.at[name] ?? null, rgb);
    }
    this.wake();
  }

  /** The loaded picture, to be drawn from the next frame on. */
  setImage(source: HTMLImageElement) {
    this.source = source;
    this.upload();
    this.wake();
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    for (const stop of this.stops) {
      stop();
    }
    this.release(null);
  }

  /** Puts `next` in place of the scene and deletes the old GL objects (no-ops when lost). */
  private release(next: Scene | null) {
    this.painted = false;
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL's useProgram, not a React hook
    this.env.gl.useProgram(next?.program ?? null);
    this.env.gl.deleteProgram(this.scene?.program ?? null);
    this.env.gl.deleteBuffer(this.scene?.buffer ?? null);
    this.env.gl.deleteBuffer(this.scene?.index ?? null);
    this.env.gl.deleteTexture(this.texture);
    this.texture = null;
    this.scene = next;
    this.upload();
  }

  /** The picture as texture 0, with its bytes as stored: no premultiplying, no colour conversion. */
  private upload() {
    const { gl } = this.env;
    const { scene, source } = this;
    if (!(this.textured && scene && source && !this.texture)) {
      return;
    }
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(scene.at.tex ?? null, 0);
    gl.uniform2f(scene.at.size ?? null, source.naturalWidth, source.naturalHeight);
    this.texture = texture;
  }

  private watch() {
    const root = this.env.canvas.closest<HTMLElement>("[data-shader-interaction-root]")
      ?? this.env.canvas.parentElement ?? this.env.canvas;
    const resize = new ResizeObserver(() => this.see());
    const screen = new IntersectionObserver((seen) => this.see(seen));
    const theme = new MutationObserver(() => this.update(null));
    const attributeFilter = ["class", "style", "data-theme"];
    theme.observe(document.documentElement, { attributeFilter });
    theme.observe(root, { attributeFilter }); // its own class: a new currentColor, say
    try {
      resize.observe(this.env.canvas, { box: "device-pixel-content-box" });
    } catch {
      resize.observe(this.env.canvas); // no device-pixel box (Safari): CSS size only
    }
    screen.observe(this.env.canvas);
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    const on: [EventTarget, string, (event: Event) => void][] = [
      [this.motion, "change", () => this.wake()],
      [scheme, "change", () => this.update(null)],
      [document, "visibilitychange", () => this.wake()],
      [window, "resize", () => this.see()], // zoom: CSS size changes, device pixels may not
      [root, "pointermove", (event) => this.aim(event as PointerEvent)],
      [root, "pointerleave", () => this.aim(null)],
      [this.env.gl.canvas, "webglcontextlost", (event) => this.rebuild(event)],
      [this.env.gl.canvas, "webglcontextrestored", (event) => this.rebuild(event)],
    ];
    for (const [target, type, run] of on) {
      target.addEventListener(type, run);
      this.stops.push(() => target.removeEventListener(type, run));
    }
    this.stops.push(() => [resize, screen, theme].map((o) => o.disconnect()));
  }

  private see(seen?: IntersectionObserverEntry[]) {
    this.pixels = pixelsFor(this.env.canvas.getBoundingClientRect());
    this.onScreen = seen?.at(-1)?.isIntersecting ?? this.onScreen;
    this.wake();
  }

  /** Notes the pointer over the element, or gone; the next frame turns it into field units. */
  private aim(event: PointerEvent | null) {
    this.pointer.over = event !== null;
    if (event) {
      const box = this.env.canvas.getBoundingClientRect();
      const side = Math.max(1, Math.min(box.width, box.height));
      this.pointer.aimX = (event.clientX - box.left - box.width / 2) / side;
      this.pointer.aimY = (box.top + box.height / 2 - event.clientY) / side;
    }
  }

  /** A lost context draws nothing until it is restored; then the scene is built again. */
  private rebuild(event: Event) {
    event.preventDefault();
    const lost = event.type === "webglcontextlost";
    this.release(lost ? null : buildScene(this.env.gl, this.textured));
    this.env.lost(!this.scene);
    this.update(null);
  }

  private wake() {
    this.frame ||= requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    const { live, motion, onScreen, scene } = this;
    const held = !(live && scene && onScreen) || live.paused || motion.matches;
    const running = !(held || document.hidden);
    const step = running && this.last ? (now - this.last) / 1000 : 0;
    this.last = running ? now : 0;
    this.frame = running ? requestAnimationFrame(this.tick) : 0;
    this.draw(Math.min(step, LIMITS.step));
  };

  private draw(step: number) {
    const { pointer, live, scene } = this;
    const { canvas, gl } = this.env;
    if (!(live && scene) || (this.textured && !this.texture)) {
      return;
    }
    const goal = pointer.over && live.interactive ? 1 : 0;
    const ease = 1 - Math.exp(-step * LIMITS.ease);
    const pull = pointer.pull + (goal - pointer.pull) * ease;
    // The field glides to the pointer (centred, in the element's shorter side, y up) instead of
    // jumping with each event; while the pull is nearly off it starts right under the pointer.
    const { aimX, aimY } = pointer;
    const follow = pull < 0.02 ? 1 : 1 - Math.exp(-step * LIMITS.follow);
    const x = pointer.x + (aimX - pointer.x) * follow;
    const y = pointer.y + (aimY - pointer.y) * follow;
    this.pointer = { ...pointer, pull, x, y };
    this.time += step * within(live, "speed");
    // The picture eases in from itself, so the canvas takes over from the CSS background unseen;
    // with reduced motion it never leaves the plain picture.
    this.fade = this.motion.matches ? 0 : Math.min(1, this.fade + step / LIMITS.fade);
    const [width = 1, height = 1] = this.pixels;
    if (canvas.width !== width || canvas.height !== height) {
      Object.assign(canvas, { height, width });
      if (gl.canvas !== canvas) Object.assign(gl.canvas, { height, width });
    }
    const strength = within(live, "intensity") * (this.textured ? this.fade : 1);
    const looks = [within(live, "scale"), strength];
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform4fv(scene.at.view ?? null, [gl.drawingBufferWidth, gl.drawingBufferHeight, x, y]);
    gl.uniform4fv(scene.at.field ?? null, [this.time, ...looks, pull]);
    if (scene.count) {
      gl.drawElements(gl.TRIANGLES, scene.count, gl.UNSIGNED_SHORT, 0);
    } else {
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    this.env.present?.();
    if (!this.painted) {
      this.painted = true;
      this.env.onPaint();
    }
  }
}

/** A WebGL field in the theme's colours behind its children; `contain: paint` holds the canvas. */
export function ShaderArt({
  speed,
  intensity,
  scale,
  interactive = true,
  paused = false,
  colors,
  image,
  className,
  children,
}: ShaderArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<Field | null>(null);
  const [fallback, setFallback] = useState(false);
  const [painted, setPainted] = useState(false);
  const textured = Boolean(image);
  const base = colors?.base ?? "var(--background)";
  const accent = colors?.accent ?? "var(--primary)";
  const ink = colors?.ink ?? "var(--foreground)";

  useEffect(() => {
    const canvas = canvasRef.current;
    // iOS 16 and earlier can mispaint scrolling content above a live WebGL
    // surface. Keep the existing hero image without starting the renderer.
    const iosPhoneVersion = /iPhone OS (\d+)/.exec(navigator.userAgent);
    if (textured && iosPhoneVersion && Number(iosPhoneVersion[1]) <= 16) {
      // No WebGL surface to tear down; the image is already visible until painted.
      const frame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(frame);
    }
    // Present complete frames instead of compositing a live WebGL surface
    // underneath the video ad and the scrolling foreground.
    const bitmap = textured && typeof OffscreenCanvas !== "undefined"
      ? canvas?.getContext("bitmaprenderer") : null;
    const buffer = bitmap ? new OffscreenCanvas(canvas!.width, canvas!.height) : null;
    const options = { alpha: !textured, antialias: false, depth: false };
    const gl = (buffer ? buffer.getContext("webgl", options) : canvas?.getContext("webgl", options)) as Gl | null;
    const env = canvas && gl ? {
      canvas, gl,
      present: buffer && bitmap ? () => bitmap.transferFromImageBitmap(buffer.transferToImageBitmap()) : undefined,
      lost: (lost: boolean) => {
        setFallback(lost);
        setPainted(false);
      },
      onPaint: () => setPainted(true),
    } : null;
    const scene = gl ? buildScene(gl, textured) : null;
    const field = env && new Field(env, scene, textured);
    fieldRef.current = field;
    setFallback(!scene);
    return () => field?.dispose();
  }, [textured]);

  useEffect(() => {
    if (!image) {
      return;
    }
    let current = true;
    const picture = new Image();
    picture.onload = () => current && fieldRef.current?.setImage(picture);
    picture.src = encodeURI(image);
    return () => {
      current = false;
    };
  }, [image, textured]);

  useEffect(() => {
    const live = { accent, base, ink, intensity, interactive, paused };
    fieldRef.current?.update({ ...live, scale, speed });
  }, [accent, base, ink, intensity, interactive, paused, scale, speed]);

  const cssGlow = `radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, ${accent} 30%, transparent), transparent 70%)`;
  const backgroundImage = image
    ? painted && !fallback ? "none" : `url("${encodeURI(image)}")`
    : fallback
      ? cssGlow
      : "none";

  return (
    <div
      className={className}
      data-renderer={fallback ? "css" : "webgl"}
      data-slot="shader-art"
      style={{
        backgroundColor: base,
        backgroundImage,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: image ? "cover" : undefined,
        contain: "paint",
      }}
    >
      <canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        style={{ visibility: fallback || (textured && !painted) ? "hidden" : "visible" }}
        ref={canvasRef}
        tabIndex={-1}
      />
      {children}
    </div>
  );
}

export default ShaderArt;
