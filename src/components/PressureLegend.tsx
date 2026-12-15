import type { Pressure, Tip } from '../types'
import { pressureStyle } from './Sketch'

const LABELS: Record<Pressure, string> = { 1: 'חלש', 2: 'בינוני', 3: 'חזק' }

/** A pencil held upright (tip) or lying on its side, with the line it makes. */
function PencilIcon({ tip }: { tip: Tip }) {
  return (
    <svg viewBox="0 0 64 28" width="64" height="28" aria-hidden>
      {tip === 'point' ? (
        <>
          <path d="M6,24 Q26,20 46,23" fill="none" stroke="#333" strokeWidth="1.6" strokeLinecap="round" />
          <g transform="rotate(-55 46 22)">
            <rect x="46" y="18.5" width="26" height="7" rx="1" fill="#f2c14e" stroke="#7a5a10" strokeWidth=".8" />
            <path d="M46,18.5 L38,22 L46,25.5 Z" fill="#e8c9a0" stroke="#7a5a10" strokeWidth=".8" />
            <path d="M40.5,21 L38,22 L40.5,23 Z" fill="#333" />
          </g>
        </>
      ) : (
        <>
          <path d="M6,22 Q26,18 46,21" fill="none" stroke="#333" strokeOpacity=".5" strokeWidth="7" strokeLinecap="round" />
          <g transform="rotate(-12 40 12)">
            <rect x="24" y="6" width="34" height="7" rx="1" fill="#f2c14e" stroke="#7a5a10" strokeWidth=".8" />
            <path d="M24,6 L12,9.5 L24,13 Z" fill="#e8c9a0" stroke="#7a5a10" strokeWidth=".8" />
            <path d="M15,8.6 L12,9.5 L15,10.4 Z" fill="#333" />
          </g>
        </>
      )}
    </svg>
  )
}

/** Shows the three pencil pressures and the two ways to hold the pencil, and lights up the ones used in this step. */
export function PressureLegend({ used, tips }: { used: Set<Pressure>; tips: Set<Tip> }) {
  return (
    <div className="legend">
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
      <div className="pressure" aria-label="איך להחזיק את העיפרון">
        <span className="pressure-title">איך להחזיק:</span>
        <span className={`pressure-item ${tips.has('point') ? 'on' : ''}`}>
          <PencilIcon tip="point" />
          עם החוד (קו דק)
        </span>
        <span className={`pressure-item ${tips.has('side') ? 'on' : ''}`}>
          <PencilIcon tip="side" />
          על הצד (קו עבה)
        </span>
      </div>
    </div>
  )
}
