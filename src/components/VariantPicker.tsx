import type { Drawing } from '../types'
import { stepsFor } from '../lib/steps'
import { Sketch } from './Sketch'

interface Props {
  drawing: Drawing
  onPick: (variantId: string) => void
  onBack: () => void
}

export function VariantPicker({ drawing, onPick, onBack }: Props) {
  return (
    <div className="screen">
      <header className="topbar">
        <button className="ghost" onClick={onBack}>
          → לגלריה
        </button>
        <h2>איזה {drawing.name} נצייר?</h2>
        <span />
      </header>
      <div className="grid variants">
        {drawing.variants!.map((v) => {
          const steps = stepsFor(drawing, v.id)
          return (
            <button key={v.id} className="tile tile-main" onClick={() => onPick(v.id)}>
              <Sketch steps={steps} upTo={steps.length - 1} className="thumb" />
              <span className="tile-name">{v.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
