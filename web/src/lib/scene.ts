import { buildShapes } from './shapes'

const VERTEX = `#version 300 es
in vec4 a; in vec4 b; in vec4 seed;
uniform float mixv, time, intro, aspect, zoom, size;
uniform vec2 offset, mouse, look;
uniform vec4 wa, wb;      // per shape: spin about x, spin about y, signal waves, scan plane
uniform vec3 ca1, ca2, cb1, cb2;
out vec4 color;

mat2 rot(float t) { float c = cos(t), s = sin(t); return mat2(c, s, -s, c); }

vec3 place(vec4 p, vec4 w) {
  vec3 q = p.xyz;
  q.y += w.z * exp(-q.x * q.x * 1.6) * (0.42 * sin(q.x * 11.0 - time * 3.0 + q.z * 4.0) * sin(q.z * 9.0 + time) + 0.22 * sin(q.x * 27.0 + time * 5.0 + q.z * 17.0));
  q.yz = rot(w.x * time) * q.yz;
  q.xz = rot(w.y * time) * q.xz;
  return q;
}
float glow(vec4 p, vec4 w) {
  float pulse = p.w < 0.0 ? 0.0 : pow(fract(p.w - time * 0.35 + floor(seed.w * 5.0) * 0.2), 14.0);
  float scan = w.w * exp(-pow((p.x + 0.3 - 1.4 * sin(time * 0.8)) * 7.0, 2.0));
  return 2.2 * pulse + 1.8 * scan;
}

void main() {
  float m = smoothstep(seed.w * 0.45, seed.w * 0.45 + 0.55, mixv);
  float travel = sin(m * 3.14159);
  vec3 q = mix(place(a, wa), place(b, wb), m);
  q += travel * 0.5 * (seed.xyz + 0.6 * sin(q.zxy * 3.0 + time + seed.yzx * 4.0));
  float born = smoothstep(seed.w * 0.5, seed.w * 0.5 + 0.5, intro);
  vec3 cloud = seed.xyz * 3.5; cloud.xz = rot((1.0 - born) * 4.0) * cloud.xz;
  q = mix(cloud, q, born);

  q.xz = rot(look.x) * q.xz;
  q.yz = rot(look.y) * q.yz;
  float w = 4.6 - q.z * zoom;
  vec2 ndc = q.xy * zoom * vec2(2.3 / aspect, 2.3) / w + offset;
  vec2 d = (ndc - mouse) * vec2(aspect, 1.0);
  float push = exp(-dot(d, d) * 14.0);
  ndc += normalize(d + 0.0001) * vec2(1.0 / aspect, 1.0) * push * 0.13;
  gl_Position = vec4(ndc, 0.0, 1.0);

  float g = mix(glow(a, wa), glow(b, wb), m) + push * 0.7;
  gl_PointSize = size * (0.75 + 0.7 * seed.w) * (1.0 + 0.5 * min(g, 2.0)) * 4.6 / w;
  vec3 base = mix(mix(ca1, ca2, step(0.72, seed.w)), mix(cb1, cb2, step(0.72, seed.w)), m);
  float depth = clamp(1.25 - (w - 3.2) * 0.32, 0.18, 1.0);
  color = vec4(base + g * 0.25, (0.55 + 0.4 * g) * depth * (0.35 + 0.65 * born));
}`

const FRAGMENT = `#version 300 es
precision mediump float;
in vec4 color; out vec4 outColor; uniform float fade;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  if (r > 1.0) discard;
  outColor = vec4(color.rgb, color.a * fade * (1.0 - r * r));
}`

const steel = [0.75, 0.82, 0.9], cyan = [0.13, 0.83, 0.93], blue = [0.23, 0.51, 0.96], violet = [0.55, 0.36, 0.96], ink = [0.97, 0.98, 0.99]
// weights: spin x, spin y, waves, scan
const LOOK = [
  { w: [0.3, 0, 0, 0], c1: steel, c2: cyan, yaw: 2.25, pitch: 0.16 },
  { w: [0, 0, 1, 0], c1: cyan, c2: steel, yaw: 0.35, pitch: 0.55 },
  { w: [0, 0.16, 0, 0], c1: cyan, c2: blue, yaw: 0.2, pitch: 0.2 },
  { w: [0, 0.1, 0, 0], c1: blue, c2: cyan, yaw: 0.6, pitch: 0.5 },
  { w: [0.35, 0, 0, 1], c1: violet, c2: cyan, yaw: 2.25, pitch: 0.16 },
  { w: [0, 0.14, 0, 0], c1: violet, c2: ink, yaw: 2.6, pitch: 0.15 },
]
const ease = (x: number) => { const t = Math.min(1, Math.max(0, (x - 0.15) / 0.7)); return t * t * (3 - 2 * t) }

/** Draws the scene. `progress` returns the scroll position in stages (0 to 5) and how much of the hero is in view. */
export function startScene(canvas: HTMLCanvasElement, progress: () => { stage: number; hero: number }): () => void {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl) return () => {}
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.warn('Scene shader failed:', gl.getProgramInfoLog(program)); return () => {} }
  gl.useProgram(program)

  const count = innerWidth < 768 ? 14000 : 42000
  const buffer = (values: Float32Array) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW); return b }
  const attribute = (name: string, b: WebGLBuffer) => { const at = gl.getAttribLocation(program, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 4, gl.FLOAT, false, 0, 0) }
  const shapes = buildShapes(count).map(buffer)
  attribute('seed', buffer(Float32Array.from({ length: count * 4 }, (_, i) => (i % 4 === 3 ? Math.random() : Math.random() * 2 - 1))))
  const at = Object.fromEntries(['mixv', 'time', 'intro', 'aspect', 'zoom', 'size', 'fade', 'offset', 'mouse', 'look', 'wa', 'wb', 'ca1', 'ca2', 'cb1', 'cb2'].map((n) => [n, gl.getUniformLocation(program, n)]))
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
  gl.clearColor(8 / 255, 13 / 255, 24 / 255, 1)

  let frame = 0, visible = true, shown = progress().stage, born = 0, hero = progress().hero
  const mouse = { x: 9, y: 9, tx: 9, ty: 9 }

  const draw = (now: number) => {
    born ||= now
    const target = progress()
    shown = still ? Math.round(target.stage) : shown + (target.stage - shown) * 0.09
    hero += (target.hero - hero) * (still ? 1 : 0.09)
    mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12
    const i = Math.min(4, Math.floor(shown)), m = ease(shown - i), A = LOOK[i], B = LOOK[i + 1], lerp = (p: number, q: number) => p + (q - p) * m
    const aspect = canvas.width / canvas.height, wide = aspect > 1
    const lean = still || mouse.tx === 9 ? [0, 0] : [mouse.x * 0.22, mouse.y * 0.14]
    attribute('a', shapes[i]); attribute('b', shapes[i + 1])
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(at.mixv, m)
    gl.uniform1f(at.time, still ? 2 : now / 1000)
    gl.uniform1f(at.intro, still ? 1 : Math.min(1, (now - born) / 2600))
    gl.uniform1f(at.aspect, aspect)
    gl.uniform1f(at.zoom, wide ? Math.min(1.1, aspect * 0.56) * (1 + hero * 0.1) : Math.min(0.75, aspect * 1.05))
    gl.uniform1f(at.size, Math.max(1.6, canvas.height / 520))
    gl.uniform1f(at.fade, wide ? 1 : 1 - hero * 0.55)
    gl.uniform2f(at.offset, wide ? 0.3 + hero * 0.2 : 0, wide ? 0 : 0.36 - hero * 0.75)
    gl.uniform2f(at.mouse, mouse.x, mouse.y)
    gl.uniform2f(at.look, lerp(A.yaw, B.yaw) + lean[0], lerp(A.pitch, B.pitch) - lean[1])
    gl.uniform4fv(at.wa, A.w); gl.uniform4fv(at.wb, B.w)
    gl.uniform3fv(at.ca1, A.c1); gl.uniform3fv(at.ca2, A.c2); gl.uniform3fv(at.cb1, B.c1); gl.uniform3fv(at.cb2, B.c2)
    gl.drawArrays(gl.POINTS, 0, count)
  }

  const loop = (now: number) => { draw(now); frame = visible && !still ? requestAnimationFrame(loop) : 0 }
  const wake = () => { if (visible && !frame) frame = requestAnimationFrame(loop) }
  const resize = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, innerWidth < 768 ? 1.5 : 1.75)
    canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr
    wake()
  })
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() })
  const move = (e: PointerEvent) => {
    if (still || e.pointerType !== 'mouse') return
    const box = canvas.getBoundingClientRect()
    mouse.tx = ((e.clientX - box.left) / box.width) * 2 - 1; mouse.ty = 1 - ((e.clientY - box.top) / box.height) * 2
    if (mouse.x === 9) { mouse.x = mouse.tx; mouse.y = mouse.ty }
  }
  resize.observe(canvas); seen.observe(canvas)
  addEventListener('pointermove', move)
  if (still) addEventListener('scroll', wake, { passive: true })
  return () => {
    cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect()
    removeEventListener('pointermove', move); removeEventListener('scroll', wake)
  }
}
