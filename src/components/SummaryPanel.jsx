export default function SummaryPanel({
  client,
  preview,
  monitor,
  monitorSlot,
  depositOn,
  onDepositToggle,
  canSubmit,
  submitting,
  onSubmit,
  onSaveDraft,
}) {
  const hasContent =
    preview.itemLines.length > 0 || preview.monitorPrice > 0 || client

  return (
    <aside className="summary" aria-label="Sumar comandă">
      <div className="label">Sumar comandă</div>

      <div className="sum-lines">
        <div className="sum-line">
          <span>Client</span>
          <span className="v">{client?.name ?? '—'}</span>
        </div>
        {preview.itemLines.map((it) => (
          <div className="sum-line" key={it.code}>
            <span className="ellipsis" title={it.name}>{it.name}</span>
            <span className="v">{it.line} lei</span>
          </div>
        ))}
        {monitor && monitorSlot && (
          <div className="sum-line">
            <span>
              {monitor.name} · 1h
              <div className="text-muted small">{monitorSlot.time}</div>
            </span>
            <span className="v">{preview.monitorPrice} lei</span>
          </div>
        )}
        {preview.days > 1 && (
          <div className="sum-line meta">
            <span>Durată închiriere</span>
            <span className="v">{preview.days} zile</span>
          </div>
        )}
        {!hasContent && (
          <div className="text-muted" style={{ padding: '8px 0' }}>
            Adaugă echipament sau un monitor pentru a vedea totalul.
          </div>
        )}
      </div>

      <div className="deposit-card">
        <div className="deposit-head">
          <span className="dep-label">Garanție echipament</span>
          <span className="pill pill-opt">Opțional</span>
          <button
            type="button"
            className={`toggle${depositOn ? '' : ' off'}`}
            role="switch"
            aria-checked={depositOn}
            aria-label="Comută garanție"
            onClick={onDepositToggle}
            style={{ marginLeft: 'auto' }}
          ></button>
        </div>
        <div className="deposit-row">
          <span className="deposit-value">{preview.deposit > 0 ? '200 lei' : '0 lei'}</span>
          {preview.deposit > 0 && (
            <span className="deposit-incl">
              <i className="bi bi-check-circle-fill"></i> Inclusă
            </span>
          )}
        </div>
      </div>

      <div className="totals">
        <div className="row">
          <span>Subtotal</span>
          <span className="v">{preview.subtotal} lei</span>
        </div>
        <div className="row">
          <span>Garanție</span>
          <span className="v">{preview.deposit} lei</span>
        </div>
        <div className="row grand">
          <span>Total de încasat</span>
          <span className="v">{preview.total} lei</span>
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn"
          onClick={onSaveDraft}
          disabled={submitting}
        >
          <i className="bi bi-floppy"></i> Salvează draft
        </button>
        <button
          type="button"
          className="btn btn-info"
          onClick={onSubmit}
          disabled={!canSubmit || submitting}
        >
          <i className="bi bi-cash-coin"></i>{' '}
          {submitting ? 'Se salvează...' : 'Confirmă și încasează'}
        </button>
      </div>
    </aside>
  )
}
