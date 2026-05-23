import { useEffect } from 'react'

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => onDismiss?.(), toast.duration ?? 3500)
    return () => clearTimeout(t)
  }, [toast, onDismiss])

  if (!toast) return null

  const icon =
    toast.kind === 'success'
      ? 'bi-check-circle-fill'
      : toast.kind === 'error'
        ? 'bi-exclamation-octagon-fill'
        : 'bi-info-circle-fill'

  return (
    <div className={`toast toast-${toast.kind ?? 'info'}`} role="status" aria-live="polite">
      <i className={`bi ${icon}`}></i>
      <span>{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        aria-label="Închide notificarea"
        onClick={onDismiss}
      >
        <i className="bi bi-x"></i>
      </button>
    </div>
  )
}
