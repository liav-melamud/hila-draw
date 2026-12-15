import { useEffect, useState } from 'react'
import type { Drawing, Pressure } from '../types'
import { stepsFor } from '../lib/steps'
import { Sketch } from './Sketch'
import { PressureLegend } from './PressureLegend'
import { speak, stopSpeaking } from '../lib/speech'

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

  if (done) {
    return (
      <div className="screen done">
        <h2>כל הכבוד! 🎉</h2>
        <Sketch steps={steps} upTo={last} className="canvas" />
        <p>
          ציירת {drawing.name}
          {variantName ? ` (${variantName})` : ''}. אפשר להשוות לציור שלך על הדף.
        </p>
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
        <Sketch key={`${index}-${replay}`} steps={steps} upTo={index} highlight className="canvas" />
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
      <PressureLegend used={used} />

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
