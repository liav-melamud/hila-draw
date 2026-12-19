import type { Drawing, Stroke } from '../types'
import { ellipse } from '../lib/shapes'
import { s } from './helpers'

const r1 = (n: number) => Math.round(n * 10) / 10

type Pt = [number, number]
/** A point on a curved line (quadratic curve from a through control c to b), t from 0 to 1. */
const on = (a: Pt, c: Pt, b: Pt, t: number): Pt => [
  r1((1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0]),
  r1((1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]),
]
const curve = (a: Pt, c: Pt, b: Pt) => `M${a} Q${c} ${b}`

/** A pine tree: a straight trunk and branches hanging down on both sides, short at the top and long at the bottom. */
function pine(x: number, top: number, base: number, width: number): { trunk: string; branches: string; shade: string } {
  const rows = Math.round((base - top) / 14)
  let branches = ''
  let shade = ''
  for (let i = 1; i <= rows; i++) {
    const y = top + ((base - top - 18) * i) / rows
    const w = (width * i) / rows + 4
    branches += ` M${x},${r1(y - 6)} Q${r1(x - w * 0.5)},${r1(y - 2)} ${r1(x - w)},${r1(y + 6)}`
    branches += ` M${x},${r1(y - 6)} Q${r1(x + w * 0.5)},${r1(y - 2)} ${r1(x + w)},${r1(y + 6)}`
    if (i % 2 === 0) shade += ` M${r1(x - w * 0.6)},${r1(y)} L${r1(x + w * 0.6)},${r1(y + 2)}`
  }
  return { trunk: `M${x},${top} L${x},${base}`, branches: branches.trim(), shade: shade.trim() }
}

/** A tuft of grass: short lines fanning out from one spot. */
const tuft = (x: number, y: number, h = 14) =>
  `M${x - 6},${y} L${x - 10},${y - h * 0.6} M${x - 2},${y} L${x - 3},${y - h} M${x + 2},${y} L${x + 5},${y - h * 0.85} M${x + 6},${y} L${x + 11},${y - h * 0.5}`

const left = pine(80, 40, 238, 42)
const small = pine(150, 100, 204, 24)
const right = pine(330, 58, 236, 40)

// The bridge: a railing on top and the floor under it, both curved like a rainbow.
const railA: Pt = [112, 236]
const railC: Pt = [196, 158]
const railB: Pt = [292, 266]
const deckA: Pt = [116, 266]
const deckC: Pt = [198, 196]
const deckB: Pt = [290, 296]
const underA: Pt = [122, 276]
const underC: Pt = [200, 210]
const underB: Pt = [286, 306]

const posts = [0, 0.2, 0.4, 0.6, 0.8, 1]
  .map((t) => {
    const [x1, y1] = on(railA, railC, railB, t)
    const [x2, y2] = on(deckA, deckC, deckB, t)
    return `M${x1},${y1} L${x2},${y2}`
  })
  .join(' ')
const planks = [0.08, 0.16, 0.24, 0.32, 0.68, 0.76, 0.84, 0.92]
  .map((t) => {
    const [x1, y1] = on(deckA, deckC, deckB, t)
    const [x2, y2] = on(underA, underC, underB, t)
    return `M${x1},${y1} L${x2},${y2}`
  })
  .join(' ')

const rocks: [number, number, number, number][] = [
  [92, 296, 16, 10],
  [124, 292, 12, 8],
  [262, 352, 18, 12],
  [296, 372, 15, 10],
  [244, 384, 13, 8],
]
const rockShade: Stroke[] = rocks.map(([x, y, rx, ry]) =>
  s(`M${x - rx + 3},${y + 2} Q${x},${y + ry + 2} ${x + rx - 3},${y + 2}`, 2, { tip: 'side' }),
)

const waterLines = [
  'M24,312 L70,312', 'M88,314 L140,314', 'M160,306 L214,306',
  'M30,330 L96,330', 'M120,328 L170,328', 'M190,322 L226,322',
  'M16,348 L60,348', 'M80,346 L150,346', 'M170,342 L218,342',
  'M40,366 L110,366', 'M130,362 L200,362',
  'M20,384 L74,384', 'M96,380 L170,380', 'M60,396 L140,396',
].join(' ')

export const bridge: Drawing = {
  id: 'bridge',
  name: 'גשר מעל הנהר',
  category: 'nature',
  fact: 'גשר בצורת קשת הוא חזק מאוד: הקשת מעבירה את המשקל לשני הצדדים, אל האדמה.',
  steps: [
    {
      text: 'קווי עזר: קו ארוך לאדמה, וקשת גדולה במקום שבו יהיה הגשר.',
      strokes: [s('M10,240 Q120,232 200,238 Q300,246 392,238', 1, { guide: true }), s(curve(deckA, deckC, deckB), 1, { guide: true })],
    },
    {
      text: 'הרים רחוקים מאחור: קו גלי ועדין. לוחצים חלש, כי הם רחוקים.',
      strokes: [
        s('M162,164 Q184,146 204,134 Q224,126 242,140 Q262,154 300,164', 2),
        s('M232,186 Q262,160 300,166', 2),
        s('M190,150 L210,148 M212,160 L232,158', 1, { tip: 'side' }),
      ],
    },
    {
      text: 'עץ אורן גדול משמאל: קו ישר לגזע, ואז ענפים כמו מניפות קטנות. קצרים למעלה, ארוכים למטה.',
      strokes: [s(left.trunk, 3), s(left.branches, 3)],
    },
    {
      text: 'עוד שני עצי אורן: אחד קטן מאחורי הגשר, ואחד גדול מימין.',
      strokes: [s(small.trunk, 2), s(small.branches, 2), s(right.trunk, 3), s(right.branches, 3)],
    },
    {
      text: 'הגשר: שתי קשתות אחת מעל השנייה. העליונה היא המעקה, והתחתונה היא הרצפה.',
      strokes: [s(curve(railA, railC, railB), 3), s(curve(deckA, deckC, deckB), 3), s(curve(underA, underC, underB), 3)],
    },
    {
      text: 'עמודים ישרים בין המעקה לרצפה, וקרשים קטנים בצד של הרצפה.',
      strokes: [s(posts, 3), s(planks, 2)],
    },
    {
      text: 'הנהר: קו מתפתל לגדה, מתחת לגשר ועד למטה. מוחקים את קווי העזר.',
      eraseGuides: true,
      strokes: [
        s('M10,290 Q64,284 120,278', 3),
        s('M250,302 Q226,330 248,356 Q280,386 336,398', 3),
        s('M296,290 Q344,280 392,284', 2),
      ],
    },
    {
      text: 'אבנים עגולות על שפת הנהר. מחשיכים את החלק התחתון שלהן עם הצד של העיפרון.',
      strokes: [...rocks.map(([x, y, rx, ry]) => s(ellipse(x, y, rx, ry), 3)), ...rockShade],
    },
    {
      text: 'דשא: קווים קצרים כמו מניפה, ליד העצים וליד המים.',
      strokes: [
        s([tuft(40, 258), tuft(110, 250), tuft(310, 262), tuft(366, 258), tuft(28, 290)].join(' '), 2),
        s([tuft(330, 300), tuft(372, 320), tuft(316, 340), tuft(360, 360), tuft(380, 390, 18), tuft(330, 330, 10)].join(' '), 3),
      ],
    },
    {
      text: 'מים: קווים ישרים ושוכבים בתוך הנהר, עם הצד של העיפרון. ובסוף מחשיכים קצת את העצים.',
      strokes: [
        s(waterLines, 1, { tip: 'side' }),
        s(left.shade, 2, { tip: 'side' }),
        s(small.shade, 1, { tip: 'side' }),
        s(right.shade, 2, { tip: 'side' }),
      ],
    },
  ],
}
