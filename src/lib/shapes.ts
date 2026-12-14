/** Small helpers for writing drawings by hand as SVG paths. */

const r1 = (n: number) => Math.round(n * 10) / 10

export function ellipse(cx: number, cy: number, rx: number, ry: number = rx): string {
  return `M${cx - rx},${cy} A${rx} ${ry} 0 1 0 ${cx + rx},${cy} A${rx} ${ry} 0 1 0 ${cx - rx},${cy}`
}

/** An ellipse turned by `deg` degrees (clockwise). Written as points, so `mirror` works on it. */
export function tilted(cx: number, cy: number, rx: number, ry: number, deg: number, n = 24): string {
  const a = (deg * Math.PI) / 180
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2
    const x = rx * Math.cos(t)
    const y = ry * Math.sin(t)
    pts.push(`${r1(cx + x * Math.cos(a) - y * Math.sin(a))},${r1(cy + x * Math.sin(a) + y * Math.cos(a))}`)
  }
  return smooth(pts)
}

/** A wavy circle, like fur, a mane or a cloud. `n` bumps sticking out by `depth`. */
export function scallop(cx: number, cy: number, rx: number, ry: number, n: number, depth: number): string {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2
    const am = ((i + 0.5) / n) * Math.PI * 2
    const a1 = ((i + 1) / n) * Math.PI * 2
    const p0 = `${r1(cx + rx * Math.cos(a0))},${r1(cy + ry * Math.sin(a0))}`
    const pm = `${r1(cx + (rx + depth * 2) * Math.cos(am))},${r1(cy + (ry + depth * 2) * Math.sin(am))}`
    const p1 = `${r1(cx + rx * Math.cos(a1))},${r1(cy + ry * Math.sin(a1))}`
    d += (i === 0 ? `M${p0} ` : '') + `Q${pm} ${p1} `
  }
  return d.trim()
}

/** Smooth line through points "x,y" (closed if first and last are the same). */
function smooth(pts: string[]): string {
  const P = pts.map((p) => p.split(',').map(Number))
  let d = `M${pts[0]}`
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1]
    const [x1, y1] = P[i]
    d += ` Q${x0},${y0} ${r1((x0 + x1) / 2)},${r1((y0 + y1) / 2)}`
  }
  return d + ` L${pts[pts.length - 1]}`
}

/** Mirror a path horizontally around x = 200 (the middle of the canvas). */
export function mirror(d: string): string {
  // Flip every x coordinate in "x,y" pairs. Arc radii and flags are written
  // with spaces (see `ellipse`), so they are not touched.
  return d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${400 - Number(x)},${y}`)
}

/** A path and its mirror image. */
export const both = (d: string) => [d, mirror(d)]
