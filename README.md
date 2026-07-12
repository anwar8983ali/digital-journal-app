# Almanac — a private journal

A React + Vite journaling app. Entries live in your browser's local storage,
so nothing leaves your machine.

## Features

- **Write & edit entries** — title, date, and free-form body text
- **Today's weather** — mood is logged as weather (clear / cloudy / rain /
  storm / fog) instead of a generic emoji, stamped on every entry
- **Tags** — add freeform tags to entries, filter the list by tag
- **Photos & attachments** — attach multiple photos per entry, click any
  photo to view it full-size, remove with one click
- **Search** — full-text search across titles, body text, and tags, plus
  weather and tag filters
- **Autosave** — every change is saved to local storage immediately, no
  save button needed
- **Responsive** — works down to a phone-width screen

## Getting started

You'll need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Building for production

```bash
npm run build
```

This outputs a static site to `dist/` that you can deploy anywhere
(Netlify, Vercel, GitHub Pages, a plain static file host, etc.). Preview
the production build locally with `npm run preview`.

## How data is stored

Entries — including photo attachments, encoded as base64 — are saved to
your browser's `localStorage` under the key `almanac.entries.v1`. This
means:

- Your journal is private to that browser on that device.
- Clearing your browser's site data will erase your entries, so consider
  exporting or backing up anything important.
- Because photos are stored as base64 text, very large images or a large
  number of photos can approach the browser's local storage limit
  (typically 5–10MB total). For a personal journal with modest photos
  this is plenty of room, but if you plan to attach many high-resolution
  images, you'd want to swap in a real backend or IndexedDB in a future
  pass.

## Project structure

```
src/
  App.jsx                 top-level state: entries, filters, selection
  index.css                design system (colors, type, layout)
  components/
    Sidebar.jsx            entry list, search bar, "new entry" button
    EntryPage.jsx           the open page: title, weather, body, tags, photos
    WeatherPicker.jsx       mood-as-weather selector
    WeatherStamp.jsx        small SVG weather icon, reused everywhere
    TagInput.jsx            tag chip editor
    PhotoStrip.jsx          photo grid, upload, lightbox
    SearchBar.jsx           search input + weather/tag filters
    EmptyState.jsx          shown when there are no entries yet
  utils/
    storage.js              localStorage read/write, image-to-base64
    journal.js               ids, weather definitions, date formatting
```

## Ideas for extending it

- Export entries to a `.json` or `.pdf` backup
- Swap `localStorage` for `IndexedDB` to support larger photo libraries
- Add a calendar view alongside the list
- Sync entries to a backend for access across devices
