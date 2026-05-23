import { useEffect, useRef, useState } from 'react'

export default function PageHead({
  subtitle,
  scope,
  onScopeChange,
  locations,
  onGenerateReport,
}) {
  const [pickerOpen, setPickerOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onDocClick = (e) => {
      if (!ref.current?.contains(e.target)) setPickerOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const isAll = scope === 'all'
  const currentLoc = locations?.find((l) => l.id === scope)

  return (
    <div className="page-head">
      <div>
        <h1>Dashboard</h1>
        <div className="subtitle">{subtitle ?? '—'}</div>
      </div>

      <div className="head-actions">
        <div className="scope-switch" role="tablist" aria-label="Scop dashboard">
          <button
            className={`scope-opt${isAll ? ' active' : ''}`}
            role="tab"
            aria-selected={isAll}
            onClick={() => {
              onScopeChange('all')
              setPickerOpen(false)
            }}
          >
            <i className="bi bi-globe2"></i> Toate locațiile
          </button>
          <div className="scope-loc-wrap" ref={ref}>
            <button
              className={`scope-opt${!isAll ? ' active' : ''}`}
              role="tab"
              aria-selected={!isAll}
              aria-expanded={pickerOpen}
              onClick={() => setPickerOpen((v) => !v)}
            >
              <i className="bi bi-geo-alt"></i>{' '}
              {isAll ? 'Locație specifică' : (currentLoc?.name ?? 'Locație specifică')}{' '}
              <i className="bi bi-chevron-down"></i>
            </button>
            {pickerOpen && (
              <ul className="combo-list scope-picker" role="listbox">
                {locations?.map((l) => (
                  <li
                    key={l.id}
                    role="option"
                    aria-selected={scope === l.id}
                    className={`combo-item${scope === l.id ? ' is-selected' : ''}`}
                    onClick={() => {
                      onScopeChange(l.id)
                      setPickerOpen(false)
                    }}
                  >
                    <span className="combo-name">{l.name}</span>
                    <span className={`pill pill-${l.status === 'open' ? 'ok' : 'mute'}`}>
                      {l.status === 'open' ? 'Operațional' : 'Închis'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <button className="btn btn-primary" onClick={onGenerateReport}>
          <i className="bi bi-download"></i> Generează raport
        </button>
      </div>
    </div>
  )
}
