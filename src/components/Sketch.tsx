import { tipOf, type Pressure, type Step } from '../types'

const STYLE: Record<Pressure, { width: number; color: string }> = {
  1: { width: 1.5, color: '#8c8c8c' },
  2: { width: 2.3, color: '#4a4a4a' },
  3: { width: 3.3, color: '#1c1c1c' },
}

interface Props {
  steps: Step[]
  /** Show steps 0..upTo (inclusive). */
  upTo: number
  /** Animate and highlight step `upTo`; earlier steps are drawn faded. */
  highlight?: boolean
  className?: string
  /** Line thickness chosen by the child (1 = normal). */
  scale?: number
}

/** Holding the pencil on its side makes a line this many times wider, and softer. */
const SIDE_WIDTH = 4
const SIDE_OPACITY = 0.5

/** Pencil filter: wobbles the line a little and breaks it up like graphite on paper. */
function PencilFilter() {
  return (
    <defs>
      <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="moved" />
        <feTurbulence type="fractalNoise" baseFrequency="2.4" numOctaves="1" seed="7" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.8 1.65" result="grainAlpha" />
        <feComposite in="moved" in2="grainAlpha" operator="in" />
      </filter>
    </defs>
  )
}

export function Sketch({ steps, upTo, highlight = false, className, scale = 1 }: Props) {
  const visible = steps.slice(0, upTo + 1)
  const guidesErased = visible.some((s) => s.eraseGuides)
  const current = highlight ? steps[upTo] : undefined
  const perStroke = current ? Math.min(0.7, 3.2 / Math.max(1, current.strokes.length)) : 0

  return (
    <svg className={className} viewBox="0 0 400 400" role="img" aria-label="ציור">
      <PencilFilter />
      <g filter="url(#pencil)" strokeLinecap="round" strokeLinejoin="round">
        {visible.map((step, si) => {
          const isCurrent = step === current
          return (
            <g key={si} className={highlight && !isCurrent ? 'past-step' : undefined}>
              {step.strokes.map((stroke, i) => {
                if (stroke.guide && guidesErased) return null
                const { width, color } = STYLE[stroke.pressure]
                const side = tipOf(stroke) === 'side'
                const anim = isCurrent
                  ? { animationDelay: `${i * perStroke}s`, animationDuration: `${perStroke}s` }
                  : undefined
                if (stroke.white)
                  return (
                    <path key={i} d={stroke.d} className={isCurrent ? 'fade-in' : undefined} style={anim} fill="white" stroke="none" />
                  )
                return (
                  <path
                    key={i}
                    d={stroke.d}
                    pathLength={1}
                    className={isCurrent ? (stroke.fill ? 'draw fill-in' : 'draw') : undefined}
                    style={anim}
                    fill={stroke.fill ? color : 'none'}
                    fillOpacity={stroke.fill ? 0.8 : undefined}
                    stroke={color}
                    strokeOpacity={side && !stroke.fill ? SIDE_OPACITY : undefined}
                    strokeWidth={width * scale * (side && !stroke.fill ? SIDE_WIDTH : 1)}
                  />
                )
              })}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

export const pressureStyle = STYLE
