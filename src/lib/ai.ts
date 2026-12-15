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

How to build the lesson (6 to 12 steps):
1. Start with 1 or 2 steps of light guide shapes for the big parts.
2. Then the outline, part by part (head, body, legs...), one part per step.
3. Then face and details.
4. One step sets eraseGuides: true (usually where the outline is complete).
5. Optionally end with light shading or texture.
Each step adds 1 to 12 strokes. Total strokes under 90. Keep paths short and clean.

Step "text": short, friendly Hebrew instruction (one or two sentences), in the plural present form, for example "מציירים עיגול גדול לראש. לוחצים חלש.".
"name": the subject's name in Hebrew, one or two words (for example "כלב", "פרח", "מכונית").

Here is an example of a finished lesson in the exact format (an owl):
${JSON.stringify({ name: owl.name, steps: owl.steps })}`

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['name', 'steps'],
  properties: {
    name: { type: 'string' },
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
  steps: { text: string; eraseGuides: boolean; strokes: RawStroke[] }[]
}

const SAFE_PATH = /^[MLQCAZmlqcaz0-9\s.,-]+$/

/** Keeps only strokes that are safe, well-formed paths, and drops empty steps. */
function clean(raw: RawLesson): Pick<Drawing, 'name' | 'steps'> {
  const steps: Step[] = []
  for (const s of raw.steps.slice(0, 14)) {
    const strokes: Stroke[] = s.strokes
      .filter((k) => typeof k.d === 'string' && k.d.length < 2000 && SAFE_PATH.test(k.d))
      .slice(0, 20)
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
  return { name: String(raw.name || 'הציור שלי').slice(0, 30), steps }
}

export class FriendlyError extends Error {}

export async function photoToDrawing(apiKey: string, imageBase64: string): Promise<Pick<Drawing, 'name' | 'steps'>> {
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
            { type: 'text', text: 'Make a step-by-step pencil drawing lesson of the main subject of this photo.' },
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
