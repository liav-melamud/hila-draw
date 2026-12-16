/** How hard to press the pencil. 1 = light (guide lines), 2 = medium, 3 = dark (final lines). */
export type Pressure = 1 | 2 | 3

export interface Stroke {
  /** SVG path data in a 400x400 canvas. */
  d: string
  pressure: Pressure
  /** Guide lines get erased later by a step with `eraseGuides`. */
  guide?: boolean
  /** Filled shape (e.g. a pupil or a spot), shaded with the pencil. */
  fill?: boolean
  /** Leave this spot white (a shine in the eye, a white patch on dark fur). Drawn on top. */
  white?: boolean
  /**
   * How to hold the pencil. 'point' (default) = draw with the tip, a thin line.
   * 'side' = lay the pencil on its side, a wide soft line (shading, fur, patches).
   * Filled shapes count as 'side' unless set.
   */
  tip?: Tip
}

export type Tip = 'point' | 'side'

export function tipOf(s: Stroke): Tip {
  return s.tip ?? (s.fill ? 'side' : 'point')
}

export interface Step {
  /** Short Hebrew instruction shown under the drawing. */
  text: string
  strokes: Stroke[]
  /** After this step, guide lines are no longer shown. */
  eraseGuides?: boolean
}

export interface Variant {
  id: string
  name: string
  steps: Step[]
}

export type Category = 'animals' | 'nature' | 'people' | 'things' | 'mine'

export interface Drawing {
  id: string
  name: string
  category: Category
  /** Steps shared by every variant. */
  steps: Step[]
  /** Optional styles (stripes, spots...). Each one continues after the shared steps. */
  variants?: Variant[]
  /** Small copy of the photo a drawing was made from (drawings made from photos only). */
  photo?: string
  /** Country code (see src/countries.ts) where this animal lives in the wild. */
  country?: string
  /** A short fun fact in Hebrew, shown when the drawing is finished. */
  fact?: string
}
