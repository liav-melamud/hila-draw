import { useState } from 'react'
import type { Category, Drawing } from '../types'
import { categoryNames } from '../drawings'
import { stepsFor } from '../lib/steps'
import { Sketch } from './Sketch'
import { continentNames, countries, countryByCode, type Continent, type Country } from '../countries'

interface Props {
  drawings: Drawing[]
  favorites: Set<string>
  onToggleFavorite: (id: string) => void
  onPick: (d: Drawing) => void
}

type Filter = 'all' | 'favorites' | 'countries' | Category

/** Remembered while the app is open, so coming back from a drawing returns to the same place. */
let lastView: { filter: Filter; country?: string } = { filter: 'all' }

function CountryList({ drawings, onPick }: { drawings: Drawing[]; onPick: (c: Country) => void }) {
  const withAnimals = countries.filter((c) => drawings.some((d) => d.country === c.code))
  const continents = [...new Set(withAnimals.map((c) => c.continent))] as Continent[]
  return (
    <div className="countries">
      {continents.map((cont) => (
        <section key={cont}>
          <h3 className="continent">{continentNames[cont]}</h3>
          <div className="country-grid">
            {withAnimals
              .filter((c) => c.continent === cont)
              .map((c) => {
                const count = drawings.filter((d) => d.country === c.code).length
                return (
                  <button key={c.code} className="country-tile" onClick={() => onPick(c)}>
                    <span className="flag country-flag">{c.flag}</span>
                    <span className="tile-name">{c.name}</span>
                    <span className="tile-meta">{count === 1 ? 'חיה אחת' : `${count} חיות`}</span>
                  </button>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}

export function Gallery({ drawings, favorites, onToggleFavorite, onPick }: Props) {
  const [filter, setFilterState] = useState<Filter>(lastView.filter)
  const [countryCode, setCountryState] = useState<string | undefined>(lastView.country)
  const setFilter = (f: Filter) => {
    lastView = { filter: f }
    setFilterState(f)
    setCountryState(undefined)
  }
  const setCountry = (code?: string) => {
    lastView = { filter: 'countries', country: code }
    setCountryState(code)
  }
  const country = countryByCode(countryCode)
  const categories = [...new Set(drawings.map((d) => d.category))]
  const shown = drawings.filter((d) =>
    filter === 'all'
      ? true
      : filter === 'favorites'
        ? favorites.has(d.id)
        : filter === 'countries'
          ? d.country === countryCode
          : d.category === filter,
  )
  const showGrid = filter !== 'countries' || country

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
        <button className={filter === 'countries' ? 'chip on' : 'chip'} onClick={() => setFilter('countries')}>
          🌍 ארצות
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

      {filter === 'countries' && !country && <CountryList drawings={drawings} onPick={(c) => setCountry(c.code)} />}

      {country && (
        <div className="country-header">
          <button className="ghost" onClick={() => setCountry(undefined)}>
            → כל הארצות
          </button>
          <div className="country-title">
            <span className="flag country-flag">{country.flag}</span>
            <div>
              <h2>{country.name}</h2>
              <span className="tile-meta">{continentNames[country.continent]}</span>
            </div>
          </div>
          <p>{country.about}</p>
        </div>
      )}

      {showGrid && (
      <div className="grid">
        {shown.map((d) => {
          const steps = stepsFor(d)
          const c = countryByCode(d.country)
          return (
            <div key={d.id} className="tile">
              <button className="tile-main" onClick={() => onPick(d)}>
                <Sketch steps={steps} upTo={steps.length - 1} className="thumb" />
                <span className="tile-name">{d.name}</span>
                {c && (
                  <span className="tile-country">
                    <span className="flag">{c.flag}</span> {c.name}
                  </span>
                )}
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
            </div>
          )
        })}
        {filter === 'all' && (
          <div className="tile soon" aria-disabled>
            <span className="soon-icon">📷</span>
            <span className="tile-name">ציור מתמונה שלי</span>
            <span className="tile-meta">בקרוב</span>
          </div>
        )}
        {shown.length === 0 && <p className="empty">עוד אין כאן ציורים. לוחצים על ★ בציור שאוהבים.</p>}
      </div>
      )}
    </div>
  )
}
