export default function PageHead({ scope, onScopeChange }) {
  return (
    <div className="page-head">
      <div>
        <h1>Dashboard</h1>
        <div className="subtitle">17 mai 2026 · Sezon activ</div>
      </div>

      <div className="head-actions">
        <div className="scope-switch" role="tablist" aria-label="Scop dashboard">
          <button
            className={`scope-opt${scope === 'all' ? ' active' : ''}`}
            role="tab"
            aria-selected={scope === 'all'}
            onClick={() => onScopeChange('all')}
          >
            <i className="bi bi-globe2"></i> Toate locațiile
          </button>
          <button
            className={`scope-opt${scope === 'one' ? ' active' : ''}`}
            role="tab"
            aria-selected={scope === 'one'}
            onClick={() => onScopeChange('one')}
          >
            <i className="bi bi-geo-alt"></i> Locație specifică{' '}
            <i className="bi bi-chevron-down"></i>
          </button>
        </div>
        <button className="btn btn-primary">
          <i className="bi bi-download"></i> Generează raport
        </button>
      </div>
    </div>
  )
}
