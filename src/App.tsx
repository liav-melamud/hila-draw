import { useEffect, useState } from 'react'
import { drawings } from './drawings'
import { Gallery } from './components/Gallery'
import { VariantPicker } from './components/VariantPicker'
import { StepViewer } from './components/StepViewer'
import { SettingsScreen } from './components/SettingsScreen'
import { useSettings } from './lib/settings'

type Screen =
  | { kind: 'gallery' }
  | { kind: 'settings' }
  | { kind: 'variants'; drawingId: string }
  | { kind: 'steps'; drawingId: string; variantId?: string }

const FAV_KEY = 'hila-draw:favorites'

function loadFavorites(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(FAV_KEY) ?? '[]'))
  } catch {
    return new Set()
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>({ kind: 'gallery' })
  const [favorites, setFavorites] = useState(loadFavorites)
  const [settings, updateSettings] = useSettings()

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]))
  }, [favorites])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  const toggleFavorite = (id: string) =>
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const toGallery = () => setScreen({ kind: 'gallery' })

  if (screen.kind === 'settings') {
    return <SettingsScreen settings={settings} onChange={updateSettings} onBack={toGallery} />
  }

  if (screen.kind === 'variants') {
    const drawing = drawings.find((d) => d.id === screen.drawingId)!
    return (
      <VariantPicker
        drawing={drawing}
        onBack={toGallery}
        onPick={(variantId) => setScreen({ kind: 'steps', drawingId: drawing.id, variantId })}
      />
    )
  }

  if (screen.kind === 'steps') {
    const drawing = drawings.find((d) => d.id === screen.drawingId)!
    return (
      <StepViewer
        key={`${drawing.id}-${screen.variantId}`}
        drawing={drawing}
        variantId={screen.variantId}
        voice={settings.voice}
        onExit={toGallery}
        onOtherStyle={drawing.variants ? () => setScreen({ kind: 'variants', drawingId: drawing.id }) : undefined}
      />
    )
  }

  return (
    <Gallery
      drawings={drawings}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      onOpenSettings={() => setScreen({ kind: 'settings' })}
      onPick={(d) => setScreen(d.variants ? { kind: 'variants', drawingId: d.id } : { kind: 'steps', drawingId: d.id })}
    />
  )
}
