import { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import EntryPage from './components/EntryPage.jsx'
import EmptyState from './components/EmptyState.jsx'
import { loadEntries, saveEntries } from './utils/storage.js'
import { makeId } from './utils/journal.js'

function createEntry() {
  return {
    id: makeId(),
    date: new Date().toISOString(),
    title: '',
    body: '',
    weather: 'clear',
    tags: [],
    photos: [],
  }
}

export default function App() {
  const [entries, setEntries] = useState(() => loadEntries())
  const [activeId, setActiveId] = useState(() => entries[0]?.id ?? null)
  const [query, setQuery] = useState('')
  const [activeWeather, setActiveWeather] = useState(null)
  const [activeTag, setActiveTag] = useState(null)

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  const allTags = useMemo(() => {
    const set = new Set()
    entries.forEach((e) => e.tags.forEach((t) => set.add(t)))
    return Array.from(set).sort()
  }, [entries])

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries
      .filter((e) => {
        if (activeWeather && e.weather !== activeWeather) return false
        if (activeTag && !e.tags.includes(activeTag)) return false
        if (q) {
          const haystack = `${e.title} ${e.body} ${e.tags.join(' ')}`.toLowerCase()
          if (!haystack.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [entries, query, activeWeather, activeTag])

  const activeEntry = entries.find((e) => e.id === activeId) || null

  function handleNew() {
    const entry = createEntry()
    setEntries((prev) => [entry, ...prev])
    setActiveId(entry.id)
    setQuery('')
    setActiveWeather(null)
    setActiveTag(null)
  }

  function handleUpdate(id, fields) {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...fields } : e)))
  }

  function handleDelete(id) {
    const next = entries.filter((e) => e.id !== id)
    setEntries(next)
    if (id === activeId) {
      setActiveId(next[0]?.id ?? null)
    }
  }

  return (
    <div className="app">
      <Sidebar
        entries={filteredEntries}
        allTags={allTags}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={handleNew}
        query={query}
        onQuery={setQuery}
        activeWeather={activeWeather}
        onWeather={setActiveWeather}
        activeTag={activeTag}
        onTag={setActiveTag}
      />
      <main className="main">
        {activeEntry ? (
          <EntryPage entry={activeEntry} onUpdate={handleUpdate} onDelete={handleDelete} />
        ) : (
          <EmptyState onNew={handleNew} />
        )}
      </main>
    </div>
  )
}
