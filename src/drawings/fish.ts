import type { Drawing, Stroke } from '../types'
import { ellipse } from '../lib/shapes'

/** Little arcs in rows, kept inside the fish body. */
function scales(): Stroke[] {
  const out: Stroke[] = []
  for (let row = 0; row < 5; row++) {
    const y = 160 + row * 20
    const shift = row % 2 === 0 ? 0 : 11
    for (let x = 176 + shift; x <= 300; x += 22) {
      const inside = ((x - 200) / 112) ** 2 + ((y - 200) / 60) ** 2 < 1
      if (inside) out.push({ d: `M${x - 10},${y} Q${x},${y + 13} ${x + 10},${y}`, pressure: 1 })
    }
  }
  return out
}

export const fish: Drawing = {
  id: 'fish',
  name: 'דג',
  category: 'animals',
  steps: [
    {
      text: 'קו עזר: אליפסה שוכבת לגוף של הדג. לוחצים חלש.',
      strokes: [{ d: ellipse(200, 200, 120, 68), pressure: 1, guide: true }],
    },
    {
      text: 'זנב בצורת משולש בצד ימין של האליפסה.',
      strokes: [{ d: 'M318,200 L370,148 Q354,200 370,252 Z', pressure: 2 }],
    },
    {
      text: 'קו מתאר חזק לגוף: מחודד מקדימה ומעוגל מאחור. וקו קטן לפה.',
      strokes: [
        { d: 'M80,200 Q140,126 230,134 Q300,144 320,200 Q300,256 230,266 Q140,274 80,200 Z', pressure: 3 },
        { d: 'M80,200 L96,206', pressure: 3 },
      ],
    },
    {
      text: 'עין עגולה עם אישון מלא, וקו מעוגל לזימים.',
      strokes: [
        { d: ellipse(120, 185, 12), pressure: 3 },
        { d: ellipse(122, 185, 5), pressure: 3, fill: true },
        { d: 'M156,160 Q140,200 156,240', pressure: 2 },
      ],
    },
    {
      text: 'סנפירים: אחד גדול למעלה, אחד קטן למטה ואחד בצד.',
      strokes: [
        { d: 'M190,138 Q214,92 266,140', pressure: 2 },
        { d: 'M210,262 Q226,296 252,262', pressure: 2 },
        { d: 'M190,206 Q216,214 226,236 Q200,232 190,206', pressure: 2 },
      ],
    },
    {
      text: 'מוחקים את קו העזר ומוסיפים קווים דקים בזנב.',
      eraseGuides: true,
      strokes: ['M330,198 L362,166', 'M332,200 L362,200', 'M330,202 L362,234'].map((d) => ({ d, pressure: 1 as const })),
    },
  ],
  variants: [
    {
      id: 'stripes',
      name: 'פסים',
      steps: [
        {
          text: 'שלושה פסים רחבים ומעוגלים לאורך הגוף.',
          strokes: ['M200,137 Q185,200 200,263', 'M246,141 Q231,200 246,259', 'M286,154 Q273,200 286,246'].map((d) => ({
            d,
            pressure: 3 as const,
          })),
        },
      ],
    },
    {
      id: 'scales',
      name: 'קשקשים',
      steps: [
        { text: 'שורות של קשתות קטנות, כמו חצאי עיגולים. לוחצים חלש.', strokes: scales() },
      ],
    },
  ],
}
