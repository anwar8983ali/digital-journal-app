export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

// A journal's oldest metaphor for mood: today's weather.
// Each entry is stamped with one of these instead of a generic emoji.
export const WEATHERS = [
  { id: 'clear', label: 'Clear', color: 'var(--ink-amber)' },
  { id: 'cloudy', label: 'Cloudy', color: 'var(--ink-slate)' },
  { id: 'rain', label: 'Rain', color: 'var(--ink-teal)' },
  { id: 'storm', label: 'Storm', color: 'var(--ink-rose)' },
  { id: 'fog', label: 'Fog', color: 'var(--ink-mauve)' },
]

export function getWeather(id) {
  return WEATHERS.find((w) => w.id === id) || WEATHERS[0]
}

export function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatShortDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function excerpt(text, len = 90) {
  if (!text) return ''
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length > len ? clean.slice(0, len).trim() + '…' : clean
}
