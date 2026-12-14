/** Small helpers for writing drawings by hand as SVG paths. */

export function ellipse(cx: number, cy: number, rx: number, ry: number = rx): string {
  return `M${cx - rx},${cy} A${rx},${ry} 0 1,0 ${cx + rx},${cy} A${rx},${ry} 0 1,0 ${cx - rx},${cy}`
}

/** Mirror a path horizontally around x = 200 (the middle of the canvas). */
export function mirror(d: string): string {
  // Flip every x coordinate in "x,y" pairs. Arc flags are not touched because
  // arcs are only written through `ellipse`, which is symmetric.
  return d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${400 - Number(x)},${y}`)
}
