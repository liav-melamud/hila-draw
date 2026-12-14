import type { Pressure } from '../types'
import { pressureStyle } from './Sketch'

const LABELS: Record<Pressure, string> = { 1: 'חלש', 2: 'בינוני', 3: 'חזק' }

/** Shows the three pencil pressures and lights up the ones used in this step. */
export function PressureLegend({ used }: { used: Set<Pressure> }) {
  return (
    <div className="pressure" aria-label="כמה ללחוץ על העיפרון">
      <span className="pressure-title">כמה ללחוץ:</span>
      {([1, 2, 3] as Pressure[]).map((p) => (
        <span key={p} className={`pressure-item ${used.has(p) ? 'on' : ''}`}>
          <svg viewBox="0 0 60 12" width="60" height="12" aria-hidden>
            <path d="M4,8 Q20,2 32,6 T56,5" fill="none" stroke={pressureStyle[p].color} strokeWidth={pressureStyle[p].width} strokeLinecap="round" />
          </svg>
          {LABELS[p]}
        </span>
      ))}
    </div>
  )
}
