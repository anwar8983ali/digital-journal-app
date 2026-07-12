import { formatShortDate, excerpt } from '../utils/journal.js'
import WeatherStamp from './WeatherStamp.jsx'
import SearchBar from './SearchBar.jsx'

export default function Sidebar({
  entries,
  allTags,
  activeId,
  onSelect,
  onNew,
  query,
  onQuery,
  activeWeather,
  onWeather,
  activeTag,
  onTag,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <span className="sidebar__mark">✦</span>
          <div>
            <h1>Almanac</h1>
            <p>a private journal</p>
          </div>
        </div>
        <button type="button" className="btn btn--primary" onClick={onNew}>
          New entry
        </button>
      </div>

      <SearchBar
        query={query}
        onQuery={onQuery}
        activeWeather={activeWeather}
        onWeather={onWeather}
        tags={allTags}
        activeTag={activeTag}
        onTag={onTag}
      />

      <div className="sidebar__list" role="list">
        {entries.length === 0 && (
          <p className="sidebar__empty">No entries match yet.</p>
        )}
        {entries.map((entry) => (
          <button
            type="button"
            key={entry.id}
            className={`entry-tab ${entry.id === activeId ? 'is-active' : ''}`}
            onClick={() => onSelect(entry.id)}
          >
            <div className="entry-tab__date">
              <span>{formatShortDate(entry.date)}</span>
              <WeatherStamp id={entry.weather} size={16} />
            </div>
            <h3>{entry.title || 'Untitled'}</h3>
            <p>{excerpt(entry.body, 64) || 'No words yet…'}</p>
            {entry.tags.length > 0 && (
              <div className="entry-tab__tags">
                {entry.tags.slice(0, 3).map((t) => (
                  <span key={t}>#{t}</span>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>
    </aside>
  )
}
