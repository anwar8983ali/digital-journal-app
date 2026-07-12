import { WEATHERS } from '../utils/journal.js'
import WeatherStamp from './WeatherStamp.jsx'

export default function SearchBar({ query, onQuery, activeWeather, onWeather, tags, activeTag, onTag }) {
  return (
    <div className="search-index">
      <div className="search-index__row">
        <svg className="search-index__icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" />
        </svg>
        <input
          type="text"
          value={query}
          placeholder="Search your entries…"
          onChange={(e) => onQuery(e.target.value)}
        />
        {query && (
          <button type="button" className="search-index__clear" onClick={() => onQuery('')}>
            Clear
          </button>
        )}
      </div>

      <div className="search-index__weathers">
        {WEATHERS.map((w) => (
          <button
            key={w.id}
            type="button"
            className={`weather-filter ${activeWeather === w.id ? 'is-active' : ''}`}
            style={{ '--stamp-color': w.color }}
            onClick={() => onWeather(activeWeather === w.id ? null : w.id)}
            title={w.label}
          >
            <WeatherStamp id={w.id} size={16} />
          </button>
        ))}
      </div>

      {tags.length > 0 && (
        <div className="search-index__tags">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`tag-chip tag-chip--filter ${activeTag === tag ? 'is-active' : ''}`}
              onClick={() => onTag(activeTag === tag ? null : tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
