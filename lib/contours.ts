/**
 * Deterministic "contour line" generator: concentric closed curves around a
 * peak, with a radius perturbed by a few low-frequency harmonics so they read
 * like real terrain isolines. Pure function, same output on server and client.
 */

export type Peak = { cx: number; cy: number; rings: number; base: number; step: number; seed: number }

function rand(seed: number) {
  let t = seed + 0x6d2b79f5
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function contourRing(peak: Peak, ring: number, points = 72): string {
  const r = rand(peak.seed)
  const harmonics = Array.from({ length: 4 }, (_, k) => ({
    k: k + 2,
    amp: 0.05 + r() * 0.09,
    phase: r() * Math.PI * 2,
    drift: (r() - 0.5) * 0.35,
  }))
  const stretch = 0.75 + r() * 0.5
  const radius = peak.base + ring * peak.step
  const pts: [number, number][] = []
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2
    let m = 1
    for (const h of harmonics) m += h.amp * Math.sin(h.k * a + h.phase + ring * h.drift)
    pts.push([peak.cx + Math.cos(a) * radius * m * stretch, peak.cy + Math.sin(a) * radius * m])
  }
  // Catmull-Rom -> cubic Bézier, closed
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % points]
    const p3 = pts[(i + 2) % points]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d + "Z"
}

export function contourField(peaks: Peak[]) {
  return peaks.flatMap((peak, p) =>
    Array.from({ length: peak.rings }, (_, i) => ({
      key: `${p}-${i}`,
      d: contourRing(peak, i),
      index: (i + 1) % 5 === 0, // every 5th line is an "index contour"
      ring: i,
    })),
  )
}
