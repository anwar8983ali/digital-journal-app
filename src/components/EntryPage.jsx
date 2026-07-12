import { useState } from 'react'
import { formatDate } from '../utils/journal.js'
import WeatherPicker from './WeatherPicker.jsx'
import TagInput from './TagInput.jsx'
import PhotoStrip from './PhotoStrip.jsx'

export default function EntryPage({ entry, onUpdate, onDelete }) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  function patch(fields) {
    onUpdate(entry.id, fields)
  }

  function handleDeleteClick() {
    if (confirmingDelete) {
      onDelete(entry.id)
    } else {
      setConfirmingDelete(true)
      setTimeout(() => setConfirmingDelete(false), 3500)
    }
  }

  const words = entry.body.trim() ? entry.body.trim().split(/\s+/).length : 0

  return (
    <article className="page" key={entry.id}>
      <header className="page__header">
        <div className="page__date-row">
          <input
            type="date"
            value={entry.date.slice(0, 10)}
            onChange={(e) => patch({ date: new Date(e.target.value).toISOString() })}
          />
          <span className="page__date-display">{formatDate(entry.date)}</span>
        </div>
        <button
          type="button"
          className={`btn btn--ghost btn--danger ${confirmingDelete ? 'is-confirming' : ''}`}
          onClick={handleDeleteClick}
        >
          {confirmingDelete ? 'Click again to delete' : 'Delete entry'}
        </button>
      </header>

      <input
        className="page__title"
        type="text"
        value={entry.title}
        placeholder="Untitled entry"
        onChange={(e) => patch({ title: e.target.value })}
      />

      <WeatherPicker value={entry.weather} onChange={(weather) => patch({ weather })} />

      <textarea
        className="page__body"
        value={entry.body}
        placeholder="What's on your mind today?"
        onChange={(e) => patch({ body: e.target.value })}
      />

      <PhotoStrip photos={entry.photos} onChange={(photos) => patch({ photos })} />

      <div className="page__tags-row">
        <TagInput tags={entry.tags} onChange={(tags) => patch({ tags })} />
      </div>

      <footer className="page__footer">
        <span>{words} {words === 1 ? 'word' : 'words'}</span>
        <span>Saved automatically to this device</span>
      </footer>
    </article>
  )
}
