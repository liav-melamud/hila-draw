import { useEffect, useState } from 'react'
import type { Settings } from '../lib/settings'
import { hasHebrewVoice, onVoicesChanged, speak, speechSupported } from '../lib/speech'

interface Props {
  settings: Settings
  onChange: (patch: Partial<Settings>) => void
  onBack: () => void
}

export function SettingsScreen({ settings, onChange, onBack }: Props) {
  const [hebrew, setHebrew] = useState(hasHebrewVoice)
  useEffect(() => onVoicesChanged(() => setHebrew(hasHebrewVoice())), [])

  return (
    <div className="screen settings">
      <header className="topbar">
        <button className="ghost" onClick={onBack}>
          → חזרה
        </button>
        <h2>הגדרות ⚙️</h2>
        <span />
      </header>

      <section className="setting">
        <h3>מראה</h3>
        <div className="choice" role="radiogroup" aria-label="מראה">
          <button
            role="radio"
            aria-checked={settings.theme === 'color'}
            className={settings.theme === 'color' ? 'option on' : 'option'}
            onClick={() => onChange({ theme: 'color' })}
          >
            <span className="option-icon">🌈</span>
            <span className="option-name">צבעוני</span>
            <span className="option-desc">שמח ומלא צבעים</span>
          </button>
          <button
            role="radio"
            aria-checked={settings.theme === 'plain'}
            className={settings.theme === 'plain' ? 'option on' : 'option'}
            onClick={() => onChange({ theme: 'plain' })}
          >
            <span className="option-icon">✏️</span>
            <span className="option-name">בלי צבעים</span>
            <span className="option-desc">שקט ופשוט, רק עיפרון</span>
          </button>
        </div>
      </section>

      <section className="setting">
        <h3>קול</h3>
        <label className="switch-row">
          <span>
            <span className="option-name">להקריא את ההוראות</span>
            <span className="option-desc">בכל שלב שומעים מה לצייר</span>
          </span>
          <input
            type="checkbox"
            className="switch"
            checked={settings.voice}
            disabled={!speechSupported}
            onChange={(e) => onChange({ voice: e.target.checked })}
          />
        </label>
        {speechSupported ? (
          <>
            <button className="big" onClick={() => speak('שלום הילה! בואי נצייר ביחד.')}>
              🔊 לנסות את הקול
            </button>
            {!hebrew && <p className="note">לא נמצא קול בעברית במכשיר הזה, אז ייתכן שהקריאה לא תישמע טוב.</p>}
          </>
        ) : (
          <p className="note">הדפדפן הזה לא יודע להקריא.</p>
        )}
      </section>
    </div>
  )
}
