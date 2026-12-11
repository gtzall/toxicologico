'use client'

import { useEffect, useRef } from 'react'

export type HalftoneShape = 'strand' | 'tube' | 'torus' | 'card' | 'seal'

type Sample = Float32Array // x, y, z, nx, ny, nz per point

const TAU = Math.PI * 2

function push(out: number[], x: number, y: number, z: number, nx: number, ny: number, nz: number) {
  out.push(x, y, z, nx, ny, nz)
}

// Points on a tube of radius r around a 3D curve, with outward normals.
function tubeAlong(out: number[], curve: (t: number) => [number, number, number], r: number, n: number) {
  for (let i = 0; i < n; i++) {
    const t = Math.random()
    const a = Math.random() * TAU
    const [cx, cy, cz] = curve(t)
    const [dx, dy, dz] = curve(Math.min(1, t + 0.001))
    let tx = dx - cx, ty = dy - cy, tz = dz - cz
    const tl = Math.hypot(tx, ty, tz) || 1
    tx /= tl; ty /= tl; tz /= tl
    // Any vector not parallel to the tangent builds the local frame.
    const uy = 0
    let ux = 0, uz = 1
    if (Math.abs(tz) > 0.9) { ux = 1; uz = 0 }
    let bx = ty * uz - tz * uy, by = tz * ux - tx * uz, bz = tx * uy - ty * ux
    const bl = Math.hypot(bx, by, bz) || 1
    bx /= bl; by /= bl; bz /= bl
    const cxv = ty * bz - tz * by, cyv = tz * bx - tx * bz, czv = tx * by - ty * bx
    const nx = Math.cos(a) * bx + Math.sin(a) * cxv
    const ny = Math.cos(a) * by + Math.sin(a) * cyv
    const nz = Math.cos(a) * bz + Math.sin(a) * czv
    push(out, cx + nx * r, cy + ny * r, cz + nz * r, nx, ny, nz)
  }
}

function box(out: number[], w: number, h: number, d: number, n: number) {
  const faces: [number, number, number][] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
  const areas = [h * d, h * d, w * d, w * d, w * h, w * h]
  const total = areas.reduce((a, b) => a + b, 0)
  faces.forEach(([fx, fy, fz], f) => {
    const count = Math.round((n * areas[f]) / total)
    for (let i = 0; i < count; i++) {
      const x = fx ? (fx * w) / 2 : (Math.random() - 0.5) * w
      const y = fy ? (fy * h) / 2 : (Math.random() - 0.5) * h
      const z = fz ? (fz * d) / 2 : (Math.random() - 0.5) * d
      push(out, x, y, z, fx, fy, fz)
    }
  })
}

function cylinder(out: number[], r: number, y0: number, y1: number, n: number, caps: boolean) {
  const side = TAU * r * (y1 - y0)
  const cap = caps ? Math.PI * r * r : 0
  const total = side + cap * 2
  for (let i = 0; i < Math.round((n * side) / total); i++) {
    const a = Math.random() * TAU
    const y = y0 + Math.random() * (y1 - y0)
    push(out, Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a), 0, Math.sin(a))
  }
  if (!caps) return
  for (const [y, ny] of [[y0, -1], [y1, 1]] as const) {
    for (let i = 0; i < Math.round((n * cap) / total); i++) {
      const a = Math.random() * TAU
      const rr = r * Math.sqrt(Math.random())
      push(out, Math.cos(a) * rr, y, Math.sin(a) * rr, 0, ny, 0)
    }
  }
}

function build(shape: HalftoneShape, n: number): Sample {
  const out: number[] = []
  switch (shape) {
    case 'strand':
      // A small lock of three hair strands twisted together.
      for (let k = 0; k < 3; k++) {
        const phase = (k * TAU) / 3
        tubeAlong(out, (t) => {
          const y = -1.25 + t * 2.5
          const a = y * 2.1 + phase
          const sway = Math.sin(y * 1.4) * 0.22
          return [Math.cos(a) * 0.24 + sway, y, Math.sin(a) * 0.24]
        }, 0.07, Math.round(n / 3))
      }
      break
    case 'tube': {
      cylinder(out, 0.3, -0.7, 0.65, n * 0.6, false)
      for (let i = 0; i < n * 0.15; i++) {
        // Rounded bottom of the collection tube.
        const u = Math.random() * TAU
        const v = Math.random() * (Math.PI / 2)
        const nx = Math.cos(u) * Math.sin(v), ny = -Math.cos(v), nz = Math.sin(u) * Math.sin(v)
        push(out, nx * 0.3, -0.7 + ny * 0.3, nz * 0.3, nx, ny, nz)
      }
      cylinder(out, 0.36, 0.65, 1.0, n * 0.25, true)
      break
    }
    case 'torus':
      for (let i = 0; i < n; i++) {
        const u = Math.random() * TAU, v = Math.random() * TAU
        const R = 0.72, r = 0.2
        const nx = Math.cos(u) * Math.cos(v), ny = Math.sin(v), nz = Math.sin(u) * Math.cos(v)
        // Ring stands upright, facing the viewer like a steering wheel.
        push(out, Math.cos(u) * R + nx * r, Math.sin(u) * R + nz * r, ny * r, nx, nz, ny)
      }
      break
    case 'card':
      box(out, 1.1, 1.45, 0.14, n)
      break
    case 'seal': {
      // Disc built flat, then stood upright (swap y and z) so it faces the viewer.
      const flat: number[] = []
      cylinder(flat, 0.78, -0.09, 0.09, n, true)
      for (let i = 0; i < flat.length; i += 6) push(out, flat[i], flat[i + 2], flat[i + 1], flat[i + 3], flat[i + 5], flat[i + 4])
      break
    }
  }
  return new Float32Array(out)
}

interface Props {
  shape: HalftoneShape
  /** Dot grid pitch in CSS pixels. */
  cell?: number
  samples?: number
  /** Static tilt so flat shapes read as 3D. */
  tilt?: number
  zoom?: number
  interactive?: boolean
  className?: string
}

export default function Halftone({ shape, cell = 7, samples = 6000, tilt = 0.35, zoom = 1, interactive = false, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const pts = build(shape, samples)
    // Extents of the shape, so it fills the canvas whatever its aspect ratio.
    let rxz = 0, ry = 0
    for (let i = 0; i < pts.length; i += 6) {
      rxz = Math.max(rxz, Math.hypot(pts[i], pts[i + 2]))
      ry = Math.max(ry, Math.abs(pts[i + 1]))
    }
    const ey = ry * Math.cos(tilt) + rxz * Math.sin(tilt)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, cols = 0, rows = 0
    let zbuf = new Float32Array(0)
    let shade = new Float32Array(0)
    let raf = 0
    let visible = true
    let angle = 0.6
    let last = performance.now()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const color = getComputedStyle(canvas).color

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width; h = rect.height
      canvas!.width = Math.round(w * dpr); canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.max(1, Math.floor(w / cell)); rows = Math.max(1, Math.floor(h / cell))
      zbuf = new Float32Array(cols * rows)
      shade = new Float32Array(cols * rows)
    }

    function draw() {
      zbuf.fill(-Infinity); shade.fill(0)
      const ay = angle + pointer.x * 0.5
      const ax = tilt + pointer.y * 0.3
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax)
      const scale = Math.min(w / (2 * rxz), h / (2 * ey)) * 0.86 * zoom
      const ox = (w - cols * cell) / 2, oy = (h - rows * cell) / 2
      // Light from the upper left, slightly in front.
      const lx = -0.45, ly = 0.6, lz = 0.66
      for (let i = 0; i < pts.length; i += 6) {
        // Rotate around Y, then X.
        const x1 = pts[i] * cy + pts[i + 2] * sy
        const z1 = -pts[i] * sy + pts[i + 2] * cy
        const y2 = pts[i + 1] * cx - z1 * sx
        const z2 = pts[i + 1] * sx + z1 * cx
        const nx1 = pts[i + 3] * cy + pts[i + 5] * sy
        const nz1 = -pts[i + 3] * sy + pts[i + 5] * cy
        const ny2 = pts[i + 4] * cx - nz1 * sx
        const nz2 = pts[i + 4] * sx + nz1 * cx
        const p = 1 / (1 - z2 * 0.18)
        const c = Math.floor((w / 2 + x1 * scale * p - ox) / cell)
        const r = Math.floor((h / 2 - y2 * scale * p - oy) / cell)
        if (c < 0 || r < 0 || c >= cols || r >= rows) continue
        const k = r * cols + c
        if (z2 <= zbuf[k]) continue
        zbuf[k] = z2
        const lambert = Math.max(0, nx1 * lx + ny2 * ly + nz2 * lz)
        shade[k] = 0.18 + 0.82 * lambert
      }
      ctx!.clearRect(0, 0, w, h)
      ctx!.fillStyle = color
      ctx!.beginPath()
      const max = cell * 0.48
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const s = shade[r * cols + c]
          if (s <= 0) continue
          const rad = max * Math.sqrt(s)
          const x = ox + c * cell + cell / 2, y = oy + r * cell + cell / 2
          ctx!.moveTo(x + rad, y)
          ctx!.arc(x, y, rad, 0, TAU)
        }
      }
      ctx!.fill()
    }

    function frame(now: number) {
      const dt = Math.min(64, now - last)
      last = now
      angle += dt * 0.00035
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06
      draw()
      if (visible) raf = requestAnimationFrame(frame)
    }

    function start() {
      if (reduce) return draw()
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    resize()
    draw()

    const ro = new ResizeObserver(() => { resize(); draw() })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else cancelAnimationFrame(raf)
    })
    io.observe(canvas)

    function onMove(e: PointerEvent) {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (interactive && !reduce) window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [shape, cell, samples, tilt, zoom, interactive])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
