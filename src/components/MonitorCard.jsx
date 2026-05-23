import { useEffect } from 'react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import Spinner from './Spinner.jsx'

export default function MonitorCard({
  monitorId,
  onMonitorChange,
  forName,
  onForNameChange,
  date,
  onDateChange,
  selectedSlot,
  onSelectSlot,
}) {
  const { data: monitors } = useApi(() => api.getMonitors(), [])
  const { data: slots, loading } = useApi(
    () => (monitorId ? api.getMonitorSlots(monitorId, date) : Promise.resolve([])),
    [monitorId, date],
  )

  // if monitor cleared, clear slot
  useEffect(() => {
    if (!monitorId && selectedSlot) onSelectSlot(null)
  }, [monitorId, selectedSlot, onSelectSlot])

  // if date changed and selected slot is no longer free, clear it
  useEffect(() => {
    if (!selectedSlot || !slots) return
    const s = slots.find((x) => x.time === selectedSlot)
    if (!s || s.state !== 'free') onSelectSlot(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slots])

  const monitor = monitors?.find((m) => m.id === monitorId) ?? null

  return (
    <section className="card" aria-label="Monitor / Antrenament">
      <div className="card-head">
        <div className="icon-wrap"><i className="bi bi-person-check"></i></div>
        <div className="title">Monitor / Antrenament</div>
        <span className="pill pill-opt">Opțional</span>
        <div className="counter">
          {monitorId && selectedSlot
            ? `1 slot rezervat · ${monitor?.hourlyRate ?? 0} lei`
            : 'niciun slot rezervat'}
        </div>
      </div>

      <div className="monitor-row">
        <div className="field">
          <span className="label" id="lbl-mon">Monitor</span>
          <select
            className="select"
            aria-labelledby="lbl-mon"
            value={monitorId ?? ''}
            onChange={(e) => onMonitorChange(e.target.value || null)}
          >
            <option value="">— Fără monitor —</option>
            {monitors?.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} · {m.specialty}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <span className="label" id="lbl-for">Pentru</span>
          <input
            className="input"
            aria-labelledby="lbl-for"
            placeholder="ex. Ana M."
            value={forName}
            onChange={(e) => onForNameChange(e.target.value)}
          />
        </div>
      </div>

      <div className="field" style={{ marginBottom: 12 }}>
        <span className="label" id="lbl-date">Data antrenament</span>
        <input
          type="date"
          className="input mono"
          aria-labelledby="lbl-date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
        />
      </div>

      <div className="slot-grid-wrap">
        <span className="label">
          Sloturi disponibile · {date ? formatShortDate(date) : '—'}
        </span>

        {!monitorId ? (
          <p className="text-muted slot-hint">
            Selectează un monitor pentru a vedea sloturile disponibile.
          </p>
        ) : loading && !slots ? (
          <Spinner label="Se încarcă sloturile..." />
        ) : (
          <>
            <div className="slot-grid">
              {slots?.map((s) => {
                const isSelected = s.state === 'free' && s.time === selectedSlot
                const cls = isSelected ? 'selected' : s.state
                const isClickable = s.state === 'free'
                return (
                  <button
                    type="button"
                    key={s.time}
                    className={`slot ${cls}`}
                    onClick={() =>
                      isClickable && onSelectSlot(s.time === selectedSlot ? null : s.time)
                    }
                    disabled={!isClickable}
                    aria-pressed={isSelected}
                  >
                    {s.time}
                  </button>
                )
              })}
            </div>
            <div className="legend">
              <div className="legend-item"><span className="swatch sel"></span> Selectat</div>
              <div className="legend-item"><span className="swatch free"></span> Liber</div>
              <div className="legend-item"><span className="swatch busy"></span> Ocupat</div>
              <div className="legend-item"><span className="swatch past"></span> Trecut</div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function formatShortDate(iso) {
  const d = new Date(iso)
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`
}
