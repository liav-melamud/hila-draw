import { useEffect, useState } from 'react'
import { tipOf, type Drawing, type Pressure, type Tip } from '../types'
import { countryByCode } from '../countries'
import { stepsFor } from '../lib/steps'
import { Sketch } from './Sketch'
import { PressureLegend } from './PressureLegend'
import { speak, stopSpeaking } from '../lib/speech'

const THICK_KEY = 'hila-draw:thickness'
const THICKNESS = [
  { id: 'thin', name: 'דק', scale: 0.65 },
  { id: 'normal', name: 'רגיל', scale: 1 },
  { id: 'thick', name: 'עבה', scale: 1.6 },
] as const

function loadThickness(): string {
  return localStorage.getItem(THICK_KEY) ?? 'normal'
}

/** Lets Hila pick how thick her pencil draws, so the lines on screen look like hers. */
function ThicknessPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div className="thickness" role="radiogroup" aria-label="עובי העיפרון">
      <span className="pressure-title">העיפרון שלי:</span>
      {THICKNESS.map((t) => (
        <button key={t.id} role="radio" aria-checked={value === t.id} className={value === t.id ? 'chip on' : 'chip'} onClick={() => onChange(t.id)}>
          <svg viewBox="0 0 40 12" width="40" height="12" aria-hidden>
            <path d="M4,6 L36,6" stroke="currentColor" strokeWidth={2.3 * t.scale} strokeLinecap="round" />
          </svg>
          {t.name}
        </button>
      ))}
    </div>
  )
}

interface Props {
  drawing: Drawing
  variantId?: string
  onExit: () => void
  onOtherStyle?: () => void
  /** Read each instruction aloud. */
  voice?: boolean
}

export function StepViewer({ drawing, variantId, onExit, onOtherStyle, voice = false }: Props) {
  const steps = stepsFor(drawing, variantId)
  const [index, setIndex] = useState(0)
  const [replay, setReplay] = useState(0)
  const [done, setDone] = useState(false)
  const [thickness, setThickness] = useState(loadThickness)
  const scale = THICKNESS.find((t) => t.id === thickness)?.scale ?? 1
  const country = countryByCode(drawing.country)
  const chooseThickness = (id: string) => {
    localStorage.setItem(THICK_KEY, id)
    setThickness(id)
  }
  const last = steps.length - 1
  const variantName = drawing.variants?.find((v) => v.id === variantId)?.name

  const next = () => (index < last ? setIndex(index + 1) : setDone(true))
  const prev = () => (done ? setDone(false) : setIndex(Math.max(0, index - 1)))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Right-to-left: the left arrow moves forward.
      if (e.key === 'ArrowLeft') next()
      if (e.key === 'ArrowRight') prev()
      if (e.key === ' ') setReplay((r) => r + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const step = steps[index]

  useEffect(() => {
    if (!voice) return
    speak(done ? `כל הכבוד! ציירת ${drawing.name}.` : step.text)
  }, [voice, done, index, replay]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => stopSpeaking, [])
  const used = new Set<Pressure>(step.strokes.map((s) => s.pressure))
  const tips = new Set<Tip>(step.strokes.map(tipOf))

  if (done) {
    return (
      <div className="screen done">
        <h2>כל הכבוד! 🎉</h2>
        <Sketch steps={steps} upTo={last} className="canvas" scale={scale} />
        <p>
          ציירת {drawing.name}
          {variantName ? ` (${variantName})` : ''}. אפשר להשוות לציור שלך על הדף.
        </p>
        {(country || drawing.fact) && (
          <div className="fact-card">
            {country && (
              <div className="fact-country">
                <span className="flag big-flag">{country.flag}</span>
                <span>
                  מאיפה? <b>{country.name}</b>
                </span>
              </div>
            )}
            {drawing.fact && <p>{drawing.fact}</p>}
          </div>
        )}
        <div className="controls">
          <button
            className="big"
            onClick={() => {
              setDone(false)
              setIndex(0)
            }}
          >
            לצייר שוב
          </button>
          {onOtherStyle && (
            <button className="big" onClick={onOtherStyle}>
              סגנון אחר
            </button>
          )}
          <button className="big primary" onClick={onExit}>
            ציור אחר
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen viewer">
      <header className="topbar">
        <button className="ghost" onClick={onExit}>
          → לגלריה
        </button>
        <h2>
          {country && (
            <span className="flag" title={country.name}>
              {country.flag}{' '}
            </span>
          )}
          {drawing.name}
          {variantName ? ` · ${variantName}` : ''}
        </h2>
        <span className="counter">
          שלב {index + 1} מתוך {steps.length}
        </span>
      </header>

      <div className="dots" aria-hidden>
        {steps.map((_, i) => (
          <span key={i} className={i < index ? 'dot past' : i === index ? 'dot now' : 'dot'} />
        ))}
      </div>

      <div className="canvas-wrap">
        <Sketch key={`${index}-${replay}`} steps={steps} upTo={index} highlight className="canvas" scale={scale} />
        {drawing.photo && <img className="ref-photo" src={drawing.photo} alt="התמונה המקורית" />}
      </div>

      <p className="instruction">
        {step.text}
        {voice && (
          <button className="say-again" onClick={() => speak(step.text)} aria-label="להקריא שוב">
            🔊
          </button>
        )}
      </p>
      <PressureLegend used={used} tips={tips} />
      <ThicknessPicker value={thickness} onChange={chooseThickness} />

      <div className="controls">
        <button className="big" onClick={prev} disabled={index === 0}>
          ▶ הקודם
        </button>
        <button className="big round" onClick={() => setReplay((r) => r + 1)} aria-label="הצג שוב">
          ↻
        </button>
        <button className="big primary" onClick={next}>
          {index === last ? 'סיימתי!' : 'הבא ◀'}
        </button>
      </div>
    </div>
  )
}
