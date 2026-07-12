import { WEATHERS } from '../utils/journal.js'
import WeatherStamp from './WeatherStamp.jsx'

export default function WeatherPicker({ value, onChange }) {
  return (
    <div className="weather-picker" role="radiogroup" aria-label="Today's weather">
      {WEATHERS.map((w) => (
        <button
          key={w.id}
          type="button"
          role="radio"
          aria-checked={value === w.id}
          className={`weather-picker__option ${value === w.id ? 'is-active' : ''}`}
          onClick={() => onChange(w.id)}
          style={{ '--stamp-color': w.color }}
        >
          <WeatherStamp id={w.id} size={20} />
          <span>{w.label}</span>
        </button>
      ))}
    </div>
  )
}
