import { useEffect, useState } from 'react'
import type { Drawing } from './types'
import { drawings as builtIn } from './drawings'
import { Gallery } from './components/Gallery'
import { VariantPicker } from './components/VariantPicker'
import { StepViewer } from './components/StepViewer'
import { PhotoToDrawing } from './components/PhotoToDrawing'
import { loadMyDrawings, saveMyDrawings } from './lib/storage'

type Screen =
  | { kind: 'gallery' }
  | { kind: 'photo' }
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
  const [mine, setMine] = useState<Drawing[]>(loadMyDrawings)
  const all = [...mine, ...builtIn]

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]))
  }, [favorites])

  useEffect(() => {
    try {
      saveMyDrawings(mine)
    } catch {
      // Storage full: the drawing still works in this session.
    }
  }, [mine])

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
  const find = (id: string) => all.find((d) => d.id === id)

  if (screen.kind === 'photo') {
    return (
      <PhotoToDrawing
        onBack={toGallery}
        onCreated={(d) => {
          setMine((prev) => [d, ...prev])
          setScreen({ kind: 'steps', drawingId: d.id })
        }}
      />
    )
  }

  if (screen.kind === 'variants') {
    const drawing = find(screen.drawingId)
    if (drawing)
      return (
        <VariantPicker
          drawing={drawing}
          onBack={toGallery}
          onPick={(variantId) => setScreen({ kind: 'steps', drawingId: drawing.id, variantId })}
        />
      )
  }

  if (screen.kind === 'steps') {
    const drawing = find(screen.drawingId)
    if (drawing)
      return (
        <StepViewer
          key={`${drawing.id}-${screen.variantId}`}
          drawing={drawing}
          variantId={screen.variantId}
          onExit={toGallery}
          onOtherStyle={drawing.variants ? () => setScreen({ kind: 'variants', drawingId: drawing.id }) : undefined}
        />
      )
  }

  return (
    <Gallery
      drawings={all}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      onPick={(d) => setScreen(d.variants ? { kind: 'variants', drawingId: d.id } : { kind: 'steps', drawingId: d.id })}
      onPhoto={() => setScreen({ kind: 'photo' })}
      onDelete={(id) => setMine((prev) => prev.filter((d) => d.id !== id))}
    />
  )
}
