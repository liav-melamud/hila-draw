import { useEffect, useState } from 'react'

export type Theme = 'color' | 'plain'

export interface Settings {
  /** 'color' = bright kids look, 'plain' = calm look with no colors. */
  theme: Theme
  /** Read each step's instruction out loud. */
  voice: boolean
}

const KEY = 'hila-draw:settings'
const DEFAULTS: Settings = { theme: 'color', voice: false }

function load(): Settings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return DEFAULTS
  }
}

/** App settings, saved in the browser and applied to <html data-theme>. */
export function useSettings() {
  const [settings, setSettings] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(settings))
    document.documentElement.dataset.theme = settings.theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', settings.theme === 'color' ? '#ffe9f3' : '#f7f3ea')
  }, [settings])

  const update = (patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch }))
  return [settings, update] as const
}
