import type { Drawing, Step } from '../types'

/** All steps for a drawing: the shared steps, then the chosen variant's steps. */
export function stepsFor(drawing: Drawing, variantId?: string): Step[] {
  const variant = drawing.variants?.find((v) => v.id === variantId) ?? drawing.variants?.[0]
  return [...drawing.steps, ...(variant?.steps ?? [])]
}
