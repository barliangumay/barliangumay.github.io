// Point clouds for the six stages. Every point is x, y, z and u.
// u >= 0 marks a position along a connection, where data pulses travel. u = -1 means no pulse.
type P = [number, number, number, number]
const { PI, cos, sin, random, floor, sqrt } = Math
const TAU = 2 * PI
const pick = (n: number) => floor(random() * n)

// Turbine rotor along the x axis: blade rows grow towards the last stage, which faces the viewer.
const ROWS = 5
const row = () => {
  const k = random() < 0.3 ? ROWS - 1 : floor(sqrt(random()) * ROWS)
  return { x: -1.35 + 0.5 * k, tip: 0.55 + 0.17 * k, blades: 16 + k * 2 }
}
// Mostly outlines, with a thin fill, so that single blades stay readable.
function blade(): P {
  const { x, tip, blades } = row(), q = random()
  const s = q < 0.12 ? 1 : random(), c = q < 0.12 || q > 0.66 ? random() - 0.5 : q < 0.39 ? -0.5 : 0.5
  const r = 0.27 + (tip - 0.27) * s, twist = 0.25 + 0.75 * s, a = (pick(blades) / blades) * TAU + (c * cos(twist) * (0.16 + 0.12 * tip)) / r
  return [x + c * sin(twist) * 0.24, r * cos(a), r * sin(a), -1]
}
function machine(): P {
  const q = random()
  if (q > 0.24) return blade()
  const a = random() * TAU
  if (q > 0.12) return [row().x + (random() < 0.5 ? -0.05 : 0.05), 0.27 * cos(a), 0.27 * sin(a), -1]
  const x = -1.9 + random() * 2.9, r = x > 0.75 ? 0.27 * sqrt(1 - ((x - 0.75) / 0.25) ** 2) : x < -1.6 ? 0.1 : 0.26
  return q > 0.05 ? [x, r * cos(a), r * sin(a), -1] : [pick(2) ? -1.6 : -1.9, 0.1 * cos(a), 0.1 * sin(a), -1]
}

// Vibration signals: parallel traces, set in motion by the shader.
const sensors = (): P => [(random() * 2 - 1) * 1.9, 0, (pick(26) / 25 - 0.5) * 2.4, -1]

// Broker in the middle, machines around it.
const nodes = Array.from({ length: 22 }, (_, i): [number, number, number] => {
  const y = 1 - (2 * (i + 0.5)) / 22, r = sqrt(1 - y * y), a = i * 2.39996, d = 1.15 + 0.3 * sin(i * 5)
  return [d * r * cos(a) * 1.2, d * y * 0.85, d * r * sin(a)]
})
const cubeEdge = (size: number): [number, number, number] => {
  const v = [random() * 2 - 1, random() < 0.5 ? -1 : 1, random() < 0.5 ? -1 : 1], o = pick(3)
  return [v[o] * size, v[(o + 1) % 3] * size, v[(o + 2) % 3] * size]
}
function connectivity(): P {
  const n = nodes[pick(nodes.length)], q = random()
  if (q < 0.5) { const u = random(); return [n[0] * u, n[1] * u, n[2] * u, u] }
  const [x, y, z] = cubeEdge(q < 0.85 ? 0.08 : 0.24)
  return q < 0.85 ? [n[0] + x, n[1] + y, n[2] + z, -1] : [x, y, z, -1]
}

// Time series store: ordered columns on a grid.
function data(): P {
  const i = pick(11), k = pick(7), h = 0.15 + 1.35 * Math.abs(sin(i * 0.55 + k * 0.8) * cos(k * 0.35 + i * 0.2)), q = random()
  const e = [random() < 0.5 ? -1 : 1, random() < 0.5 ? -1 : 1], side = random() * 2 - 1
  const [x, z] = q < 0.5 ? e : random() < 0.5 ? [side, e[0]] : [e[0], side]
  return [(i - 5) * 0.32 + x * 0.1, -0.75 + (q < 0.5 ? random() * h : q < 0.85 ? h : 0), (k - 3) * 0.32 + z * 0.1, -1]
}

// The same rotor again, now only as a regular wireframe model.
function twin(): P {
  const q = random()
  if (q < 0.12) { const a = (pick(18) / 18) * TAU; return [-1.6 + random() * 2.3, 0.27 * cos(a), 0.27 * sin(a), -1] }
  const { x, tip, blades } = row()
  if (q < 0.5) { const a = random() * TAU, r = random() < 0.65 ? tip : (0.27 + tip) / 2; return [x, r * cos(a), r * sin(a), -1] }
  const a = (pick(blades / 2) / floor(blades / 2)) * TAU, r = 0.27 + (tip - 0.27) * random()
  return [x, r * cos(a), r * sin(a), -1]
}

// Knowledge graph: nodes on a sphere, linked to their neighbours and to a core.
const mind = Array.from({ length: 90 }, (_, i): [number, number, number] => {
  const y = 1 - (2 * (i + 0.5)) / 90, r = sqrt(1 - y * y), a = i * 2.39996, d = i % 5 ? 1.2 : 0.6
  return [d * r * cos(a), d * y, d * r * sin(a)]
})
const links = mind.flatMap((a, i) => mind
  .map((b, j) => ({ j, d: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 }))
  .filter(({ j }) => j !== i).sort((p, q) => p.d - q.d).slice(0, 4).map(({ j }) => [a, mind[j]]))
function ai(): P {
  if (random() < 0.28) {
    const n = mind[pick(mind.length)], a = random() * TAU, z = random() * 2 - 1, r = 0.035 * sqrt(1 - z * z)
    return [n[0] + r * cos(a), n[1] + r * sin(a), n[2] + 0.035 * z, -1]
  }
  const [a, b] = links[pick(links.length)], u = random(), bend = 1 + 0.12 * sin(u * PI)
  return [(a[0] + (b[0] - a[0]) * u) * bend, (a[1] + (b[1] - a[1]) * u) * bend, (a[2] + (b[2] - a[2]) * u) * bend, u]
}

export const buildShapes = (count: number) => [machine, sensors, connectivity, data, twin, ai].map((shape) => {
  const out = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) out.set(shape(), i * 4)
  return out
})
