import type { Stroke } from '../types'
import { both } from '../lib/shapes'

export type P = 1 | 2 | 3
/** One stroke. */
export const s = (d: string, pressure: P, extra: Partial<Stroke> = {}): Stroke => ({ d, pressure, ...extra })
/** A stroke and its mirror image (left and right side). */
export const pair = (d: string, pressure: P, extra: Partial<Stroke> = {}) => both(d).map((x) => s(x, pressure, extra))

const r1 = (n: number) => Math.round(n * 10) / 10

/**
 * A zigzag along part of an ellipse, like spikes or fur. Angles in degrees
 * (0 = right, 90 = down, 180 = left, 270 = up). `n` spikes sticking out by `len`.
 */
export function zigzag(cx: number, cy: number, rx: number, ry: number, from: number, to: number, n: number, len: number): string {
  let d = ''
  for (let i = 0; i <= n * 2; i++) {
    const a = ((from + ((to - from) * i) / (n * 2)) * Math.PI) / 180
    const out = i % 2 === 1 ? len : 0
    const x = cx + (rx + out) * Math.cos(a)
    const y = cy + (ry + out) * Math.sin(a)
    d += `${i === 0 ? 'M' : 'L'}${r1(x)},${r1(y)} `
  }
  return d.trim()
}
