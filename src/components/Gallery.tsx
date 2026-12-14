import { useState } from 'react'
import type { Category, Drawing } from '../types'
import { categoryNames } from '../drawings'
import { stepsFor } from '../lib/steps'
import { Sketch } from './Sketch'

interface Props {
  drawings: Drawing[]
  favorites: Set<string>
  onToggleFavorite: (id: string) => void
  onPick: (d: Drawing) => void
  onPhoto: () => void
  onDelete: (id: string) => void
}

type Filter = 'all' | 'favorites' | Category

export function Gallery({ drawings, favorites, onToggleFavorite, onPick, onPhoto, onDelete }: Props) {
  const [filter, setFilter] = useState<Filter>('all')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const categories = [...new Set(drawings.map((d) => d.category))]
  const shown = drawings.filter((d) =>
    filter === 'all' ? true : filter === 'favorites' ? favorites.has(d.id) : d.category === filter,
  )

  return (
    <div className="screen gallery">
      <header className="gallery-header">
        <h1>מציירים עם הילה ✏️</h1>
        <p>בוחרים ציור, ומציירים אותו על דף שלב אחרי שלב.</p>
      </header>

      <nav className="chips">
        <button className={filter === 'all' ? 'chip on' : 'chip'} onClick={() => setFilter('all')}>
          הכל
        </button>
        {categories.map((c) => (
          <button key={c} className={filter === c ? 'chip on' : 'chip'} onClick={() => setFilter(c)}>
            {categoryNames[c]}
          </button>
        ))}
        <button className={filter === 'favorites' ? 'chip on' : 'chip'} onClick={() => setFilter('favorites')}>
          ★ אהובים
        </button>
      </nav>

      <div className="grid">
        {(filter === 'all' || filter === 'mine') && (
          <button className="tile photo-tile" onClick={onPhoto}>
            <span className="soon-icon">📷</span>
            <span className="tile-name">ציור מתמונה שלי</span>
            <span className="tile-meta">מצלמים, ו-Claude מכין שלבים</span>
          </button>
        )}
        {shown.map((d) => {
          const steps = stepsFor(d)
          return (
            <div key={d.id} className="tile">
              <button className="tile-main" onClick={() => onPick(d)}>
                <Sketch steps={steps} upTo={steps.length - 1} className="thumb" />
                <span className="tile-name">{d.name}</span>
                <span className="tile-meta">
                  {d.variants ? `${d.variants.length} סגנונות · ` : ''}
                  {steps.length} שלבים
                </span>
              </button>
              <button
                className={favorites.has(d.id) ? 'star on' : 'star'}
                onClick={() => onToggleFavorite(d.id)}
                aria-label={favorites.has(d.id) ? 'הסר מהאהובים' : 'הוסף לאהובים'}
              >
                ★
              </button>
              {d.category === 'mine' && (
                <button
                  className={confirmDelete === d.id ? 'trash confirm' : 'trash'}
                  onClick={() => (confirmDelete === d.id ? onDelete(d.id) : setConfirmDelete(d.id))}
                  onBlur={() => setConfirmDelete(null)}
                  aria-label="מחיקה"
                >
                  {confirmDelete === d.id ? 'למחוק?' : '🗑'}
                </button>
              )}
            </div>
          )
        })}
        {shown.length === 0 && <p className="empty">עוד אין כאן ציורים. לוחצים על ★ בציור שאוהבים.</p>}
      </div>
    </div>
  )
}
