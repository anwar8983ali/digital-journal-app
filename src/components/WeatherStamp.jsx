import { getWeather } from '../utils/journal.js'

const PATHS = {
  clear: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7 5.6 5.6" />
    </>
  ),
  cloudy: (
    <path d="M7.5 17.5a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.6 8.1 4.25 4.25 0 0 1 17 17.5H7.5Z" />
  ),
  rain: (
    <>
      <path d="M7.5 14.2a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.6 4.8 4.25 4.25 0 0 1 17 14.2H7.5Z" />
      <path d="M8 17.5 7 20M12.3 17.5l-1 2.5M16.6 17.5l-1 2.5" />
    </>
  ),
  storm: (
    <>
      <path d="M7.5 12.7a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.6 2.6 4.25 4.25 0 0 1 17 12.7H7.5Z" />
      <path d="M13 13.2 9.8 18.4h3l-1.6 3.9" />
    </>
  ),
  fog: (
    <>
      <path d="M4.5 8.8h11M4.5 12h15M4.5 15.2h11M4.5 18.4h8" />
    </>
  ),
}

export default function WeatherStamp({ id, size = 22, showLabel = false, className = '' }) {
  const weather = getWeather(id)
  return (
    <span className={`weather-stamp ${className}`} style={{ '--stamp-color': weather.color }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {PATHS[weather.id] || PATHS.clear}
      </svg>
      {showLabel && <em>{weather.label}</em>}
    </span>
  )
}
