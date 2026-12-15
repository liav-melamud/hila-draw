import type { Stroke } from '../types'
import { both } from '../lib/shapes'

export type P = 1 | 2 | 3
/** One stroke. */
export const s = (d: string, pressure: P, extra: Partial<Stroke> = {}): Stroke => ({ d, pressure, ...extra })
/** A stroke and its mirror image (left and right side). */
export const pair = (d: string, pressure: P, extra: Partial<Stroke> = {}) => both(d).map((x) => s(x, pressure, extra))
