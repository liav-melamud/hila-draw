import type { Drawing, Stroke } from '../types'
import { ellipse, mirror } from '../lib/shapes'

function chestFeathers(): Stroke[] {
  const out: Stroke[] = []
  const rows = [
    { y: 238, xs: [185, 215] },
    { y: 262, xs: [170, 200, 230] },
    { y: 286, xs: [185, 215] },
    { y: 310, xs: [200] },
  ]
  for (const { y, xs } of rows) for (const x of xs) out.push({ d: `M${x - 9},${y} L${x},${y + 9} L${x + 9},${y}`, pressure: 1 })
  return out
}

const tuftL = 'M122,132 L134,74 L172,106'
const wingL = 'M126,198 Q98,270 150,322 Q152,252 126,198'
const footL = ['M174,340 L168,356', 'M180,340 L180,358', 'M186,340 L192,356']

export const owl: Drawing = {
  id: 'owl',
  name: 'ינשוף',
  category: 'animals',
  steps: [
    {
      text: 'קו עזר: אליפסה גבוהה לכל הגוף. לוחצים חלש.',
      strokes: [{ d: ellipse(200, 222, 92, 128), pressure: 1, guide: true }],
    },
    {
      text: 'שתי נוצות מחודדות למעלה, כמו אוזניים.',
      strokes: [
        { d: tuftL, pressure: 2 },
        { d: mirror(tuftL), pressure: 2 },
      ],
    },
    {
      text: 'קו מתאר חזק לגוף, עם גבה מעוגלת בין הנוצות.',
      strokes: [{ d: 'M122,132 Q98,236 140,330 Q200,366 260,330 Q302,236 278,132 Q200,98 122,132', pressure: 3 }],
    },
    {
      text: 'עיניים גדולות: עיגול גדול, ובתוכו עיגול קטן מלא.',
      strokes: [
        { d: ellipse(160, 162, 32), pressure: 2 },
        { d: ellipse(240, 162, 32), pressure: 2 },
        { d: ellipse(160, 162, 13), pressure: 3, fill: true },
        { d: ellipse(240, 162, 13), pressure: 3, fill: true },
      ],
    },
    {
      text: 'מקור קטן בצורת משולש בין העיניים.',
      strokes: [{ d: 'M190,186 L210,186 L200,212 Z', pressure: 3 }],
    },
    {
      text: 'כנפיים בשני הצדדים, כמו טיפות הפוכות.',
      strokes: [
        { d: wingL, pressure: 2 },
        { d: mirror(wingL), pressure: 2 },
      ],
    },
    {
      text: 'נוצות על החזה: סימני V קטנים בלחץ חלש.',
      strokes: chestFeathers(),
    },
    {
      text: 'רגליים קטנות וענף. מוחקים את קו העזר, וסיימנו!',
      eraseGuides: true,
      strokes: [
        ...[...footL, ...footL.map(mirror)].map((d) => ({ d, pressure: 3 as const })),
        { d: 'M80,356 Q200,350 324,362', pressure: 2 },
        { d: 'M84,370 Q200,364 320,376', pressure: 2 },
      ],
    },
  ],
}
