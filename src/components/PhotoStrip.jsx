import { useRef, useState } from 'react'
import { fileToDataUrl } from '../utils/storage.js'
import { makeId } from '../utils/journal.js'

export default function PhotoStrip({ photos, onChange, editable = true }) {
  const inputRef = useRef(null)
  const [lightbox, setLightbox] = useState(null)
  const [busy, setBusy] = useState(false)

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'))
    if (!files.length) return
    setBusy(true)
    try {
      const next = await Promise.all(
        files.map(async (file) => ({
          id: makeId(),
          src: await fileToDataUrl(file),
          name: file.name,
        }))
      )
      onChange([...photos, ...next])
    } catch (err) {
      console.error(err)
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  function removePhoto(id) {
    onChange(photos.filter((p) => p.id !== id))
  }

  if (!editable && photos.length === 0) return null

  return (
    <div className="photo-strip">
      <div className="photo-strip__grid">
        {photos.map((p) => (
          <figure className="photo-strip__item" key={p.id}>
            <img src={p.src} alt={p.name || 'Journal attachment'} onClick={() => setLightbox(p)} />
            {editable && (
              <button
                type="button"
                className="photo-strip__remove"
                aria-label="Remove photo"
                onClick={() => removePhoto(p.id)}
              >
                ×
              </button>
            )}
          </figure>
        ))}
        {editable && (
          <button
            type="button"
            className="photo-strip__add"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {busy ? '…' : '+ Photo'}
          </button>
        )}
      </div>
      {editable && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      )}

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox.src} alt={lightbox.name || 'Journal attachment'} />
        </div>
      )}
    </div>
  )
}
