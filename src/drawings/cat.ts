import type { Drawing } from '../types'
import { ellipse, mirror } from '../lib/shapes'

const earL = 'M146,92 L152,40 L186,72'
const whiskers = ['M148,150 L104,140', 'M148,158 L100,160']
const bodyStripesL = ['M128,250 Q148,256 160,244', 'M124,285 Q146,292 162,280', 'M127,320 Q148,327 165,315']
const spots: [number, number, number, number][] = [
  [150, 262, 13, 9],
  [248, 242, 10, 8],
  [256, 312, 15, 10],
  [146, 322, 9, 7],
  [205, 214, 8, 6],
]

export const cat: Drawing = {
  id: 'cat',
  name: 'חתול',
  category: 'animals',
  steps: [
    {
      text: 'מתחילים בקווי עזר: עיגול לראש ואליפסה גדולה לגוף. לוחצים חלש, אחר כך נמחק אותם.',
      strokes: [
        { d: ellipse(200, 130, 70, 62), pressure: 1, guide: true },
        { d: ellipse(200, 275, 85, 92), pressure: 1, guide: true },
      ],
    },
    {
      text: 'שתי אוזניים משולשות על הראש.',
      strokes: [
        { d: earL, pressure: 2 },
        { d: mirror(earL), pressure: 2 },
      ],
    },
    {
      text: 'עיניים: שתי אליפסות, ובתוכן קו ארוך ודק לאישון.',
      strokes: [
        { d: ellipse(172, 125, 12, 15), pressure: 3 },
        { d: ellipse(228, 125, 12, 15), pressure: 3 },
        { d: ellipse(172, 125, 3, 11), pressure: 3, fill: true },
        { d: ellipse(228, 125, 3, 11), pressure: 3, fill: true },
      ],
    },
    {
      text: 'אף קטן כמו משולש הפוך, ופה בצורת W רכה.',
      strokes: [
        { d: 'M192,148 L208,148 L200,158 Z', pressure: 3, fill: true },
        { d: 'M200,158 Q190,170 180,164', pressure: 3 },
        { d: 'M200,158 Q210,170 220,164', pressure: 3 },
      ],
    },
    {
      text: 'שפם: ארבעה קווים ארוכים. לוחצים חלש, שיהיו דקים.',
      strokes: [...whiskers, ...whiskers.map(mirror)].map((d) => ({ d, pressure: 1 as const })),
    },
    {
      text: 'הגוף: מהצוואר יורדים בקו מעוגל לשני הצדדים, ומוסיפים שתי רגליים קדמיות.',
      strokes: [
        { d: 'M160,186 C120,220 110,300 124,360 L276,360 C290,300 280,220 240,186', pressure: 2 },
        { d: 'M178,358 L180,292', pressure: 2 },
        { d: mirror('M178,358 L180,292'), pressure: 2 },
        { d: 'M158,360 Q176,344 194,360', pressure: 3 },
        { d: mirror('M158,360 Q176,344 194,360'), pressure: 3 },
      ],
    },
    {
      text: 'זנב ארוך שמתעקל למעלה.',
      strokes: [
        {
          d: 'M276,350 C340,350 352,290 322,258 C316,252 304,258 310,268 C330,296 322,334 279,336',
          pressure: 3,
        },
      ],
    },
    {
      text: 'מעבירים קו חזק על הראש, ומוחקים את קווי העזר.',
      eraseGuides: true,
      strokes: [{ d: 'M147,92 C120,120 128,175 160,186 Q200,200 240,186 C272,175 280,120 253,92 Q200,64 147,92', pressure: 3 }],
    },
  ],
  variants: [
    {
      id: 'plain',
      name: 'חלק',
      steps: [
        {
          text: 'הצללה עדינה בצד הגוף ומתחת לסנטר, בקווים קצרים ואלכסוניים.',
          strokes: [
            ...[0, 1, 2, 3, 4, 5].map((i) => ({ d: `M${130 + i * 6},${352 - i * 2} L${140 + i * 6},${330 - i * 2}`, pressure: 1 as const })),
            ...[0, 1, 2, 3].map((i) => ({ d: `M${180 + i * 12},${196} L${188 + i * 12},${186}`, pressure: 1 as const })),
          ],
        },
      ],
    },
    {
      id: 'stripes',
      name: 'פסים',
      steps: [
        {
          text: 'שלושה פסים קצרים על המצח.',
          strokes: ['M190,80 L193,100', 'M200,76 L200,100', 'M210,80 L207,100'].map((d) => ({ d, pressure: 2 as const })),
        },
        {
          text: 'פסים מעוגלים על הגוף, מהצד פנימה. אותו דבר בשני הצדדים.',
          strokes: [...bodyStripesL, ...bodyStripesL.map(mirror)].map((d) => ({ d, pressure: 3 as const })),
        },
        {
          text: 'ופסים קטנים לרוחב הזנב.',
          strokes: ['M324,282 L340,272', 'M332,306 L348,302', 'M318,330 L330,342'].map((d) => ({ d, pressure: 3 as const })),
        },
      ],
    },
    {
      id: 'spots',
      name: 'נקודות',
      steps: [
        {
          text: 'מציירים כתמים עגולים בגדלים שונים על הגוף. לוחצים בינוני.',
          strokes: spots.map(([x, y, rx, ry]) => ({ d: ellipse(x, y, rx, ry), pressure: 2 as const })),
        },
        {
          text: 'ממלאים את הכתמים בלחץ חזק.',
          strokes: spots.map(([x, y, rx, ry]) => ({ d: ellipse(x, y, rx, ry), pressure: 3 as const, fill: true })),
        },
      ],
    },
  ],
}
