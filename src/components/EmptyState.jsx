export default function EmptyState({ onNew }) {
  return (
    <div className="empty-state">
      <span className="empty-state__mark">✦</span>
      <h2>A blank page is waiting.</h2>
      <p>Write down today's weather — and whatever came with it.</p>
      <button type="button" className="btn btn--primary" onClick={onNew}>
        Start writing
      </button>
    </div>
  )
}
