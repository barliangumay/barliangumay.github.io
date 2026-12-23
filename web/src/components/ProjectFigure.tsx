import { useEffect, useRef } from 'react'
import type { Project } from '../content/projects'

type Draw = (c: CanvasRenderingContext2D, w: number, h: number, time: number) => void
const CYAN = '#22d3ee', VIOLET = '#8b5cf6', STEEL = '#94a3b8'
const { PI, sin, cos } = Math

// Ideal flow around a valve plug: streamlines are contours of psi = y (1 - 1/r^2), found by bisection.
const streamlines = Array.from({ length: 25 }, (_, i) => (i - 12) * 0.19).map((psi) =>
  Array.from({ length: 141 }, (_, k) => {
    const x = -7 + k * 0.1
    let low = Math.sqrt(Math.max(0, 1 - x * x)), high = 6
    for (let n = 0; n < 24; n++) { const y = (low + high) / 2; if (y - y / (x * x + y * y) < Math.abs(psi)) low = y; else high = y }
    return [x, psi < 0 ? -low : low]
  }))

const corner = (n: number, x: number, y: number, r: number, i: number, turn = 0) => { const a = turn - PI / 2 + (i * 2 * PI) / n; return [x + r * cos(a), y + r * sin(a)] }
const polygon = (c: CanvasRenderingContext2D, n: number, x: number, y: number, r: number, turn: number) => {
  c.beginPath()
  for (let i = 0; i < n; i++) { const [px, py] = corner(n, x, y, r, i, turn); c.lineTo(px, py) }
  c.closePath()
}

const figures: Record<NonNullable<Project['figure']>, Draw> = {
  valve(c, w, h, time) {
    const s = h / 4.6
    c.translate(w / 2, h / 2)
    streamlines.forEach((line, i) => {
      c.beginPath()
      line.forEach(([x, y], k) => (k ? c.lineTo(x * s, y * s) : c.moveTo(x * s, y * s)))
      c.setLineDash([]); c.globalAlpha = 0.3; c.strokeStyle = VIOLET; c.stroke()
      c.setLineDash([14, 60]); c.lineDashOffset = -time * 90 - i * 23; c.globalAlpha = 1; c.strokeStyle = CYAN; c.stroke()
    })
    c.setLineDash([]); c.strokeStyle = STEEL; c.fillStyle = '#101827'
    c.beginPath(); c.arc(0, 0, s * (1 + 0.02 * sin(time * 9)), 0, 2 * PI); c.fill(); c.stroke()
  },
  pipe(c, w, h, time) {
    const top = h * 0.2, bottom = h * 0.8
    const surface = (x: number) => h * 0.5 + h * 0.07 * sin(x * 0.012 - time * 0.9) + h * 0.03 * sin(x * 0.03 - time * 1.6)
    for (let i = 0; i <= 13; i++) {
      c.beginPath()
      for (let x = 0; x <= w; x += 6) { const y0 = surface(x), y = y0 + (bottom - y0) * (i / 13) ** 1.15; if (x) c.lineTo(x, y); else c.moveTo(x, y) }
      c.strokeStyle = i ? VIOLET : CYAN; c.globalAlpha = i ? 0.8 - i * 0.03 : 1; c.lineWidth = i ? 1 : 2; c.stroke()
    }
    // Cells get finer near the surface, as adaptive refinement does.
    c.globalAlpha = 0.35; c.lineWidth = 1; c.strokeStyle = CYAN
    for (let x = 0; x < w; x += 12) { const y = surface(x + 6); c.strokeRect(x, y - 12, 12, 12); c.strokeRect(x, y, 12, 12) }
    c.globalAlpha = 1; c.strokeStyle = STEEL
    for (const y of [top, bottom]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke() }
  },
  signals(c, w, h, time) {
    const traces = [(x: number) => sin(x * 3) * 0.6 + sin(x * 17) * 0.15, (x: number) => (sin(x * 1.6) > 0.2 ? 0.8 : -0.7), (x: number) => sin(x) * sin(x * 9), (x: number) => ((x * 0.7) % 1) * 1.6 - 0.8]
    traces.forEach((f, i) => {
      const mid = (h * (i + 0.5)) / 4
      c.beginPath()
      for (let x = 0; x <= w; x += 2) { const y = mid - f(x * 0.02 + time * 1.4 + 9) * h * 0.09; if (x) c.lineTo(x, y); else c.moveTo(x, y) }
      c.strokeStyle = i % 2 ? VIOLET : CYAN; c.lineWidth = 1.5; c.stroke()
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(w - 4, mid - f((w - 4) * 0.02 + time * 1.4 + 9) * h * 0.09, 3, 0, 2 * PI); c.fill()
    })
  },
  // Double-flow turbine in section: steam enters in the middle and expands outwards.
  steam(c, w, h, time) {
    c.translate(w / 2, h / 2)
    const half = (x: number) => h * (0.12 + 0.3 * (x / (w / 2)) ** 1.3)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 8; i++) {
        const x = w * (0.06 + i * 0.052)
        for (const up of [-1, 1]) {
          c.beginPath(); c.moveTo(side * x, up * h * 0.07); c.lineTo(side * (x + w * 0.012), up * half(x)); c.lineWidth = i % 2 ? 3 : 1; c.strokeStyle = i % 2 ? STEEL : VIOLET; c.stroke()
        }
      }
      c.lineWidth = 1.2; c.strokeStyle = CYAN; c.setLineDash([10, 46])
      for (let k = 0; k < 7; k++) for (const up of [-1, 1]) {
        c.beginPath()
        for (let x = 0; x <= w / 2; x += 8) { const y = up * (h * 0.08 + (half(x) - h * 0.09) * (k / 6)); if (x) c.lineTo(side * x, y); else c.moveTo(0, y) }
        c.lineDashOffset = -time * 80 - k * 17; c.stroke()
      }
      c.setLineDash([])
    }
    c.lineWidth = 1; c.strokeStyle = STEEL; c.strokeRect(-w / 2, -h * 0.06, w, h * 0.12)
  },
  burner(c, w, h, time) {
    const y0 = h / 2, x0 = w * 0.16
    c.strokeStyle = STEEL
    c.strokeRect(x0, h * 0.14, w, h * 0.72); c.strokeRect(w * 0.06, h * 0.4, w * 0.1, h * 0.2)
    for (let k = -9; k <= 9; k++) {
      c.beginPath(); c.moveTo(x0, y0 + k * h * 0.01)
      for (let x = 0; x <= w - x0; x += 6) {
        const u = x / (w - x0), spread = h * (0.01 + 0.032 * Math.min(1, u * 2.2))
        c.lineTo(x0 + x, y0 + k * spread + u * h * 0.05 * sin(x * 0.03 - time * 6 + k * 0.7) * sin(time * 2 + k))
      }
      c.strokeStyle = Math.abs(k) < 4 ? CYAN : VIOLET; c.globalAlpha = 1 - Math.abs(k) * 0.07; c.stroke()
    }
  },
  // Heater on the left, consumer on the right, oil circulating between them.
  loop(c, w, h, time) {
    const l = w * 0.14, r = w * 0.86, coil = (x: number, dir: number) => { for (let i = 0; i <= 6; i++) { const y = h * (dir > 0 ? 0.2 + i * 0.1 : 0.8 - i * 0.1); c.lineTo(x + (i % 2 ? 1 : -1) * w * 0.07, y) } }
    c.lineJoin = 'round'; c.beginPath(); c.moveTo(w / 2, h * 0.12); c.lineTo(r, h * 0.12); coil(r, 1); c.lineTo(r, h * 0.88); c.lineTo(l, h * 0.88); coil(l, -1); c.lineTo(l, h * 0.12); c.closePath()
    c.lineWidth = 7; c.strokeStyle = '#2a364c'; c.stroke()
    c.lineWidth = 3; c.setLineDash([16, 22]); c.lineDashOffset = -time * 55; c.strokeStyle = CYAN; c.stroke(); c.setLineDash([])
    c.lineWidth = 1; c.strokeStyle = VIOLET
    for (let i = 0; i < 9; i++) { c.beginPath(); for (let y = 0; y <= h * 0.6; y += 5) c.lineTo(l + (i - 4) * w * 0.022 + 4 * sin(y * 0.06 + time * 4 + i), h * 0.8 - y); c.globalAlpha = 0.6; c.stroke() }
    c.globalAlpha = 1; c.strokeStyle = STEEL; for (const x of [l, r]) c.strokeRect(x - w * 0.1, h * 0.17, w * 0.2, h * 0.66)
  },
  // Natural circulation: hot salt rises in the middle and sinks along the cooled walls.
  reactor(c, w, h, time) {
    const W = Math.min(w * 0.38, h * 0.85), H = h * 0.84
    c.translate(w / 2, h / 2); c.strokeStyle = STEEL; c.strokeRect(-W, -H / 2, 2 * W, H)
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
      const pad = 6 + i * W * 0.075, a = W - 2 * pad, b = H - 2 * pad
      c.save(); c.scale(side, 1); c.beginPath(); c.roundRect(pad, -b / 2, a, b, a / 2)
      c.strokeStyle = VIOLET; c.globalAlpha = 0.35; c.stroke()
      c.strokeStyle = CYAN; c.globalAlpha = 1; c.setLineDash([12, 40]); c.lineDashOffset = -time * 45 - i * 15; c.lineWidth = 1.5; c.stroke(); c.restore()
    }
    c.fillStyle = VIOLET
    for (let i = 0; i < 7; i++) { c.globalAlpha = 0.5 + 0.4 * sin(time * 2 + i); c.fillRect(-W * 0.02, H * (0.02 + i * 0.05), W * 0.04, H * 0.03) }
  },
  film(c, w, h, time) {
    const half = Math.min(w * 0.22, h * 0.45)
    c.translate(w / 2, 0)
    for (const side of [-1, 1]) {
      for (let k = 0; k <= 5; k++) {
        c.beginPath()
        for (let y = 0; y <= h; y += 4) { const film = half * (0.17 + 0.05 * sin(y * 0.035 - time * 3 + side) + 0.05 * Math.max(0, sin(y * 0.013 - time * 1.7 + side * 2)) ** 4); c.lineTo(side * (half - film * (k / 5)), y) }
        c.strokeStyle = k === 5 ? CYAN : k ? VIOLET : STEEL; c.lineWidth = k === 5 ? 2 : 1; c.stroke()
      }
    }
    c.fillStyle = CYAN
    for (let i = 0; i < 34; i++) { const y = (i * 97 + time * (130 + (i % 5) * 26)) % h; c.globalAlpha = 0.7; c.fillRect(half * 0.68 * sin(i * 7.3), y, 1.5, 9) }
  },
  // Three bidding zones. Lines inside a zone are thin, limited lines between zones are bright.
  grid(c, w, h, time) {
    const zones = [[0.22, 0.42], [0.56, 0.3], [0.74, 0.7]].map(([x, y], z) => Array.from({ length: 5 }, (_, i) => [w * x + Math.min(w * 0.13, h * 0.24) * cos(i * 1.257 + z), h * y + h * 0.2 * sin(i * 1.257 + z)]))
    const line = (a: number[], b: number[]) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke() }
    c.strokeStyle = VIOLET
    for (const z of zones) z.forEach((n, i) => { line(n, z[(i + 1) % 5]); if (i < 2) line(n, z[i + 2]) })
    const near = (a: number[][], b: number[][]) => a.flatMap((p) => b.map((q) => [p, q])).sort((m, n) => Math.hypot(m[0][0] - m[1][0], m[0][1] - m[1][1]) - Math.hypot(n[0][0] - n[1][0], n[0][1] - n[1][1])).slice(0, 2)
    c.strokeStyle = CYAN; c.lineWidth = 2.5; c.setLineDash([8, 10]); c.lineDashOffset = -time * 40
    for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) for (const [p, q] of near(zones[a], zones[b])) line(p, q)
    c.setLineDash([]); c.fillStyle = '#f8fafc'
    zones.flat().forEach(([x, y], i) => { c.beginPath(); c.arc(x, y, 3.5 + 1.5 * sin(time * 1.5 + i), 0, 2 * PI); c.fill() })
  },
  // Four protocols enter a heptagon, one common stream leaves it.
  gateway(c, w, h, time) {
    const x0 = w / 2, y0 = h / 2, r = Math.min(w * 0.14, h * 0.28)
    const waves = [(x: number) => sin(x), (x: number) => Math.sign(sin(x)), (x: number) => ((x / PI) % 2 + 2) % 2 - 1, (x: number) => sin(x) * sin(x * 3.1)]
    waves.forEach((f, i) => {
      c.beginPath()
      for (let x = 0; x <= x0 - r * 0.9; x += 2) { const u = x / (x0 - r * 0.9), y = h * (0.2 + i * 0.2) * (1 - u ** 3) + y0 * u ** 3; c.lineTo(x, y + f(x * 0.09 - time * 4) * h * 0.045 * (1 - u ** 3)) }
      c.strokeStyle = i % 2 ? STEEL : VIOLET; c.lineWidth = 1.5; c.stroke()
    })
    c.strokeStyle = CYAN; c.lineWidth = 3; c.setLineDash([12, 10]); c.lineDashOffset = -time * 60
    c.beginPath(); c.moveTo(x0 + r, y0); c.lineTo(w, y0); c.stroke(); c.setLineDash([])
    for (const k of [1, 0.72, 0.44]) { polygon(c, 7, x0, y0, r * k, time * 0.25 * (k === 0.72 ? -1 : 1)); c.fillStyle = '#101827'; c.fill(); c.lineWidth = k === 1 ? 2.5 : 1; c.strokeStyle = k === 1 ? CYAN : VIOLET; c.stroke() }
  },
  // A machine on each corner of a pentagon. One stops for a moment, the others keep running.
  monitor(c, w, h, time) {
    const x0 = w / 2, y0 = h * 0.54, r = Math.min(w * 0.36, h * 0.36), stopped = Math.floor(time / 3) % 5
    c.strokeStyle = VIOLET; polygon(c, 5, x0, y0, r, 0); c.stroke()
    for (let i = 0; i < 5; i++) {
      const [x, y] = corner(5, x0, y0, r, i), live = i !== stopped, m = h * 0.085
      c.strokeStyle = CYAN; c.globalAlpha = live ? 0.8 : 0.15; c.setLineDash([4, 12]); c.lineDashOffset = -time * 40; c.beginPath(); c.moveTo(x, y); c.lineTo(x0, y0); c.stroke(); c.setLineDash([]); c.globalAlpha = 1
      c.fillStyle = '#101827'; c.beginPath(); c.arc(x, y, m * 1.25, 0, 2 * PI); c.fill(); c.strokeStyle = live ? CYAN : STEEL; c.stroke()
      const turn = live ? time * 2 + i : i
      for (let b = 0; b < 6; b++) { const a = turn + (b * PI) / 3; c.beginPath(); c.moveTo(x + cos(a) * m * 0.3, y + sin(a) * m * 0.3); c.lineTo(x + cos(a) * m, y + sin(a) * m); c.stroke() }
    }
    c.fillStyle = '#101827'; polygon(c, 5, x0, y0, r * 0.22, 0); c.fill(); c.strokeStyle = CYAN; c.lineWidth = 2; c.stroke()
  },
  // A signal running around a hexagonal band of normal values, leaving it at one place.
  learning(c, w, h, time) {
    const x0 = w / 2, y0 = h / 2, r = Math.min(w * 0.36, h * 0.35), side = (a: number) => cos(PI / 6) / cos((((a % (PI / 3)) + PI / 3) % (PI / 3)) - PI / 6)
    c.lineWidth = r * 0.24; c.strokeStyle = VIOLET; c.globalAlpha = 0.22; polygon(c, 6, x0, y0, r, PI / 2); c.stroke(); c.globalAlpha = 1
    for (const k of [0.88, 1.12]) { c.lineWidth = 1; polygon(c, 6, x0, y0, r * k, PI / 2); c.stroke() }
    const point = (a: number) => { const off = Math.atan2(sin(a - time * 0.5), cos(a - time * 0.5)), d = r * side(a) * (1 + 0.05 * sin(a * 11 + time * 2) + 0.03 * sin(a * 23 - time * 3) + 0.24 * Math.exp(-off * off * 60)); return [x0 + cos(a) * d, y0 + sin(a) * d] }
    c.beginPath(); for (let a = 0; a <= 2 * PI + 0.01; a += 0.02) { const [x, y] = point(a); c.lineTo(x, y) }
    c.strokeStyle = CYAN; c.lineWidth = 2; c.stroke()
    const [x, y] = point(time * 0.5); c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(x, y, 4, 0, 2 * PI); c.fill(); c.strokeStyle = '#f8fafc'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 9 + 3 * sin(time * 4), 0, 2 * PI); c.stroke()
  },
  // Knowledge graph on an octagon. A bright path follows the relations from one node to the next.
  knowledge(c, w, h, time) {
    const x0 = w / 2, y0 = h / 2, r = Math.min(w * 0.38, h * 0.39), nodes = Array.from({ length: 16 }, (_, i) => corner(8, x0, y0, i < 8 ? r : r * 0.52, i < 8 ? i + 0.5 : i))
    const line = (a: number, b: number) => { c.beginPath(); c.moveTo(nodes[a][0], nodes[a][1]); c.lineTo(nodes[b][0], nodes[b][1]); c.stroke() }
    c.strokeStyle = VIOLET; c.globalAlpha = 0.55
    for (let i = 0; i < 8; i++) { line(i, (i + 1) % 8); line(i, 8 + i); line(i, 8 + ((i + 1) % 8)); line(8 + i, 8 + ((i + 3) % 8)) }
    c.globalAlpha = 1; c.strokeStyle = CYAN; c.lineWidth = 3
    const path = [0, 8, 11, 3, 12, 15, 7], step = (time * 1.4) % (path.length + 1)
    for (let i = 0; i < Math.min(path.length - 1, Math.floor(step)); i++) line(path[i], path[i + 1])
    nodes.forEach(([x, y], i) => { const at = path.indexOf(i), hot = at >= 0 && at <= step; c.fillStyle = hot ? '#f8fafc' : STEEL; c.beginPath(); c.arc(x, y, hot ? 6 : 4, 0, 2 * PI); c.fill() })
  },
  // Car bodies moving through a line, scanned at one station.
  line(c, w, h, time) {
    const gap = Math.max(170, w / 4), s = gap / 170, floor = h * 0.7, scan = w / 2
    c.strokeStyle = STEEL; c.beginPath(); c.moveTo(0, floor + 16 * s); c.lineTo(w, floor + 16 * s); c.stroke()
    c.setLineDash([10, 14]); c.lineDashOffset = -time * 40; c.beginPath(); c.moveTo(0, floor + 22 * s); c.lineTo(w, floor + 22 * s); c.stroke(); c.setLineDash([])
    for (let x = ((time * 40) % gap) - gap; x < w + gap; x += gap) {
      const car = new Path2D(`M-62 0 L-62 -20 Q-60 -28 -46 -30 L-26 -50 Q-22 -54 -14 -54 L14 -54 Q22 -54 28 -48 L42 -31 Q60 -28 62 -18 L62 0 L50 0 A12 12 0 0 0 26 0 L-26 0 A12 12 0 0 0 -50 0 Z M-34 -31 L-20 -46 L-2 -46 L-2 -31 Z M4 -31 L4 -46 L16 -46 L30 -31 Z`)
      for (const [from, to, color] of [[0, scan, STEEL], [scan, w, CYAN]] as const) {
        c.save(); c.beginPath(); c.rect(from, 0, to - from, h); c.clip(); c.translate(x, floor); c.scale(s, s); c.strokeStyle = color; c.lineWidth = 1.5 / s; c.stroke(car)
        for (const wheel of [-38, 38]) { c.beginPath(); c.arc(wheel, 2, 9, 0, 2 * PI); c.stroke() }
        c.restore()
      }
    }
    c.strokeStyle = VIOLET; c.lineWidth = 2; c.strokeRect(scan - 46 * s, h * 0.16, 92 * s, floor + 16 * s - h * 0.16)
    c.strokeStyle = CYAN; c.beginPath(); c.moveTo(scan, h * 0.16); c.lineTo(scan, floor + 16 * s); c.stroke()
  },
  turbines(c, w, h, time) {
    const r = Math.min(w / 9, h * 0.36)
    for (let i = 0; i < 4; i++) {
      c.save(); c.translate((w * (i + 0.5)) / 4, h / 2); c.rotate(time * 0.7 + i)
      for (let b = 0; b < 24; b++) {
        c.rotate(PI / 12); c.beginPath(); c.moveTo(r * 0.34, 0); c.quadraticCurveTo(r * 0.7, r * 0.05, r, r * 0.2)
        c.strokeStyle = b % 6 ? STEEL : CYAN; c.stroke()
      }
      for (const ring of [0.34, 0.14, 1.06]) { c.beginPath(); c.arc(0, 0, r * ring, 0, 2 * PI); c.strokeStyle = VIOLET; c.stroke() }
      c.fillStyle = CYAN; c.beginPath(); c.arc(r * 1.06 * cos(1), r * 1.06 * sin(1), 2.5, 0, 2 * PI); c.fill()
      c.restore()
    }
  },
}

export function ProjectFigure({ kind }: { kind: NonNullable<Project['figure']> }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!, c = canvas.getContext('2d')
    if (!c) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0, visible = false
    const loop = (now: number) => {
      const dpr = Math.min(devicePixelRatio, 2), w = canvas.clientWidth, h = canvas.clientHeight
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr) }
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.save(); figures[kind](c, w, h, still ? 1 : now / 1000); c.restore()
      frame = visible && !still ? requestAnimationFrame(loop) : 0
    }
    const wake = () => { if (visible && !frame) frame = requestAnimationFrame(loop) }
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() })
    const resize = new ResizeObserver(wake)
    seen.observe(canvas); resize.observe(canvas)
    return () => { cancelAnimationFrame(frame); seen.disconnect(); resize.disconnect() }
  }, [kind])
  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full" />
}
