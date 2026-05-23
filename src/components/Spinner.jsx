export default function Spinner({ label = 'Se încarcă...' }) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true"></span>
      <span className="spinner-label">{label}</span>
    </div>
  )
}
