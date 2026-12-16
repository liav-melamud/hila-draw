import { useEffect, useRef, useState } from 'react'
import type { Drawing } from '../types'
import { prepareImage, type PreparedImage } from '../lib/image'
import { FriendlyError, photoToDrawing } from '../lib/ai'
import { Sketch } from './Sketch'
import { apiKeyStore } from '../lib/storage'

interface Props {
  onBack: () => void
  onCreated: (d: Drawing) => void
}

const WAIT_MESSAGES = ['מסתכל על התמונה…', 'מחפש את הצורות הגדולות…', 'מתכנן את השלבים…', 'מחדד את העיפרון…', 'עוד רגע…']

function KeySetup({ onSaved }: { onSaved: () => void }) {
  const [value, setValue] = useState('')
  return (
    <div className="card setup">
      <h3>הגדרה חד-פעמית (להורים)</h3>
      <p>
        כדי להפוך תמונות לציורים, האפליקציה משתמשת ב-Claude. צריך מפתח API מ-
        <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">
          Claude Console
        </a>
        . המפתח נשמר רק במכשיר הזה ונשלח רק ל-Anthropic. מומלץ להגדיר שם תקרת הוצאה חודשית.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!value.trim()) return
          apiKeyStore.set(value)
          onSaved()
        }}
      >
        <input
          type="password"
          dir="ltr"
          placeholder="sk-ant-..."
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="big primary" type="submit" disabled={!value.trim()}>
          שמירה
        </button>
      </form>
    </div>
  )
}

export function PhotoToDrawing({ onBack, onCreated }: Props) {
  const [hasKey, setHasKey] = useState(() => !!apiKeyStore.get())
  const [image, setImage] = useState<PreparedImage | null>(null)
  const [busy, setBusy] = useState(false)
  const [waitIndex, setWaitIndex] = useState(0)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ drawing: Drawing; seen: string } | null>(null)
  const cameraRef = useRef<HTMLInputElement>(null)
  const pickRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!busy) return
    setWaitIndex(0)
    const t = setInterval(() => setWaitIndex((i) => Math.min(i + 1, WAIT_MESSAGES.length - 1)), 6000)
    return () => clearInterval(t)
  }, [busy])

  const onFile = async (file?: File) => {
    if (!file) return
    setError('')
    try {
      setImage(await prepareImage(file))
    } catch {
      setError('לא הצלחתי לפתוח את התמונה. נסו תמונה אחרת.')
    }
  }

  const create = async () => {
    if (!image) return
    setBusy(true)
    setError('')
    try {
      const { seen, ...lesson } = await photoToDrawing(apiKeyStore.get(), image.base64)
      setResult({ drawing: { id: `mine-${Date.now()}`, category: 'mine', photo: image.thumbUrl, ...lesson }, seen })
    } catch (e) {
      setError(e instanceof FriendlyError ? e.message : 'משהו השתבש. נסו שוב.')
      if (e instanceof FriendlyError && e.message.includes('מפתח')) setHasKey(false)
    } finally {
      setBusy(false)
    }
  }

  if (result) {
    const { drawing, seen } = result
    return (
      <div className="screen photo reveal">
        <h2>זיהיתי: {drawing.name}! 🎉</h2>
        {seen && <p className="instruction">{seen}</p>}
        <div className="reveal-pair">
          <img className="reveal-photo" src={image?.dataUrl} alt="התמונה שלך" />
          <Sketch steps={drawing.steps} upTo={drawing.steps.length - 1} className="reveal-sketch" />
        </div>
        <p className="note">נצייר את זה ב-{drawing.steps.length} שלבים קלים.</p>
        <div className="controls">
          <button className="big" onClick={() => setResult(null)}>
            תמונה אחרת
          </button>
          <button className="big primary" onClick={() => onCreated(drawing)}>
            ✏️ בואו נצייר!
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen photo">
      <header className="topbar">
        <button className="ghost" onClick={onBack} disabled={busy}>
          → לגלריה
        </button>
        <h2>ציור מתמונה שלי</h2>
        <span />
      </header>

      {!hasKey ? (
        <>
          {error && <p className="error">{error}</p>}
          <KeySetup
            onSaved={() => {
              setHasKey(true)
              setError('')
            }}
          />
        </>
      ) : (
        <>
          <p className="instruction">מצלמים משהו (חיה, צעצוע, פרח…) והופכים אותו לציור בשלבים.</p>

          <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => onFile(e.target.files?.[0])} />
          <input ref={pickRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />

          {image ? (
            <img className="photo-preview" src={image.dataUrl} alt="התמונה שבחרתם" />
          ) : (
            <div className="photo-empty">📷</div>
          )}

          {busy ? (
            <div className="busy">
              <span className="pencil-spin">✏️</span>
              <span>{WAIT_MESSAGES[waitIndex]}</span>
            </div>
          ) : (
            <div className="controls">
              <button className="big" onClick={() => cameraRef.current?.click()}>
                📷 לצלם
              </button>
              <button className="big" onClick={() => pickRef.current?.click()}>
                🖼️ לבחור תמונה
              </button>
              {image && (
                <button className="big primary" onClick={create}>
                  ✨ להפוך לציור
                </button>
              )}
            </div>
          )}

          {error && <p className="error">{error}</p>}
          {!busy && (
            <button
              className="ghost small"
              onClick={() => {
                apiKeyStore.clear()
                setHasKey(false)
              }}
            >
              החלפת מפתח API
            </button>
          )}
        </>
      )}
    </div>
  )
}
