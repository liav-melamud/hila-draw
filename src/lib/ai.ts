import Anthropic from '@anthropic-ai/sdk'
import type { Drawing, Pressure, Step, Stroke } from '../types'
import { owl } from '../drawings/owl'

export const MODEL = 'claude-sonnet-5-5'

const SYSTEM = `You turn a photo into a simple step-by-step pencil drawing lesson for a child who copies each step onto real paper.

Canvas: 400x400, origin top-left. Keep the drawing inside x 40..360 and y 40..370, centered.
Draw only the main subject of the photo as a simple, friendly, recognizable sketch (cartoon-like, not photo-realistic). Ignore the background unless it is the subject.
If the subject is a person, draw a simple cartoon person with no identifying details.

Each stroke is an SVG path "d" string with absolute commands only: M, L, Q, C, A, Z. No relative commands, no transforms.
pressure: 1 = light (guide shapes, whiskers, soft shading), 2 = medium (main outlines), 3 = dark (final lines, eyes, small filled details).
guide: true for light helper shapes (circles, ovals, center lines) that get erased later.
fill: true only for small solid areas like pupils, noses, spots.
tip: "point" = draw with the pencil tip (thin line, most strokes); "side" = pencil laid on its side (wide soft line for shading, fur, patches).

How to build the lesson. It must be EASY for a young child (about 6 to 9 years old):
- Build the subject from a few big simple shapes: circles, ovals, triangles, rectangles, simple curves. Leave out small details, textures and background.
- 5 to 8 steps. Each step adds one clear part (for example: head, ears, body, legs, face).
1. Step 1: light guide shapes for the biggest parts.
2. Then the outline, one part per step.
3. Then the face or the one or two details that make the subject recognizable.
4. One step sets eraseGuides: true (usually where the outline is complete).
Each step adds 1 to 8 strokes. Total strokes under 50.

Step "text": one short, simple Hebrew sentence a child can follow, in the plural present form, naming the shape and where it goes, for example "מציירים עיגול גדול לראש. לוחצים חלש.".
"name": what the subject is, in Hebrew, one or two words (for example "כלב", "פרח", "מכונית").
"seen": one short Hebrew sentence saying what you recognized in the photo, for example "ראיתי חתול ג'ינג'י שיושב על ספה".
"fact": one short, true, fun fact in Hebrew about this kind of subject, for a child.

Here is an example of a finished lesson in the exact format (an owl):
${JSON.stringify({ name: owl.name, steps: owl.steps })}`

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['name', 'seen', 'fact', 'steps'],
  properties: {
    name: { type: 'string' },
    seen: { type: 'string' },
    fact: { type: 'string' },
    steps: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['text', 'strokes', 'eraseGuides'],
        properties: {
          text: { type: 'string' },
          eraseGuides: { type: 'boolean' },
          strokes: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['d', 'pressure', 'guide', 'fill', 'tip'],
              properties: {
                d: { type: 'string' },
                pressure: { type: 'integer', enum: [1, 2, 3] },
                guide: { type: 'boolean' },
                fill: { type: 'boolean' },
                tip: { type: 'string', enum: ['point', 'side'] },
              },
            },
          },
        },
      },
    },
  },
}

interface RawStroke {
  d: string
  pressure: number
  guide: boolean
  fill: boolean
  tip?: string
}
interface RawLesson {
  name: string
  seen: string
  fact: string
  steps: { text: string; eraseGuides: boolean; strokes: RawStroke[] }[]
}

const SAFE_PATH = /^[MLQCAZmlqcaz0-9\s.,-]+$/

/** Keeps only strokes that are safe, well-formed paths, and drops empty steps. */
export type Lesson = Pick<Drawing, 'name' | 'steps' | 'fact'> & { seen: string }

function clean(raw: RawLesson): Lesson {
  const steps: Step[] = []
  for (const s of raw.steps.slice(0, 10)) {
    const strokes: Stroke[] = s.strokes
      .filter((k) => typeof k.d === 'string' && k.d.length < 2000 && SAFE_PATH.test(k.d))
      .slice(0, 12)
      .map((k) => ({
        d: k.d,
        pressure: ([1, 2, 3].includes(k.pressure) ? k.pressure : 2) as Pressure,
        ...(k.guide ? { guide: true } : {}),
        ...(k.fill ? { fill: true } : {}),
        ...(k.tip === 'side' ? { tip: 'side' as const } : {}),
      }))
    if (strokes.length) steps.push({ text: String(s.text).slice(0, 300), strokes, ...(s.eraseGuides ? { eraseGuides: true } : {}) })
  }
  if (steps.length < 2) throw new Error('הציור יצא קצר מדי. כדאי לנסות תמונה אחרת.')
  return {
    name: String(raw.name || 'הציור שלי').slice(0, 30),
    seen: String(raw.seen || '').slice(0, 160),
    fact: String(raw.fact || '').slice(0, 240) || undefined,
    steps,
  }
}

export class FriendlyError extends Error {}

export async function photoToDrawing(apiKey: string, imageBase64: string): Promise<Lesson> {
  // The key stays on this device and is sent only to Anthropic.
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })
  let message
  try {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 32000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'high', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 } },
            { type: 'text', text: 'Recognize the main subject of this photo and make an easy step-by-step pencil drawing lesson of it.' },
          ],
        },
      ],
    })
    message = await stream.finalMessage()
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new FriendlyError('מפתח ה-API לא עובד. בדקו אותו בהגדרות.')
    if (e instanceof Anthropic.RateLimitError) throw new FriendlyError('יותר מדי בקשות. נסו שוב בעוד דקה.')
    if (e instanceof Anthropic.APIConnectionError) throw new FriendlyError('אין חיבור לאינטרנט.')
    if (e instanceof Anthropic.APIError) throw new FriendlyError(`משהו השתבש (${e.status ?? 'שגיאה'}). נסו שוב.`)
    throw e
  }
  if (message.stop_reason === 'refusal') throw new FriendlyError('את התמונה הזאת אי אפשר להפוך לציור. נסו תמונה אחרת.')
  if (message.stop_reason === 'max_tokens') throw new FriendlyError('הציור יצא ארוך מדי. נסו תמונה פשוטה יותר.')
  const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
  try {
    return clean(JSON.parse(text) as RawLesson)
  } catch (e) {
    if (e instanceof Error && e.message.startsWith('הציור')) throw new FriendlyError(e.message)
    throw new FriendlyError('התשובה לא הגיעה בצורה תקינה. נסו שוב.')
  }
}
