// Dev-only contact sheet: every drawing, every step. Open /tools/sheet.html?only=id1,id2 on `npm run dev`.
import { createRoot } from 'react-dom/client'
import { drawings } from '../src/drawings'
import { stepsFor } from '../src/lib/steps'
import { Sketch } from '../src/components/Sketch'

const only = new URLSearchParams(location.search).get('only')?.split(',')
const finals = new URLSearchParams(location.search).has('finals')
const list = drawings.filter((d) => !only || only.includes(d.id))

createRoot(document.getElementById('root')!).render(
  <div style={finals ? { display: 'flex', flexWrap: 'wrap', gap: 8 } : undefined}>
    {list.map((d) => {
      const steps = stepsFor(d)
      return (
        <div className="row" key={d.id}>
          <h3>{d.name}</h3>
          {(finals ? [steps.length - 1] : steps.map((_, i) => i)).map((i) => (
            <Sketch key={i} steps={steps} upTo={i} />
          ))}
        </div>
      )
    })}
  </div>,
)
