import { Fragment, useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Spinner from '../components/Spinner.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { navigate } from '../hooks/useRoute'

import { NAV } from '../nav.js'

const HOURS = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00']
const DEMO_DATE = '2026-05-17'

// Rich booking blocks for demo date, keyed by monitor id.
// col = 0-based index in HOURS, len = number of hours spanned.
const DEMO_BOOKINGS = {
  m1: [
    { col: 1, len: 1, who: 'Familia Popescu', client: 'Familia Popescu (3 pers.)', when: '10:00 – 11:00', tone: 'active', orderId: '#CMD-2026-0483' },
    { col: 5, len: 2, who: 'Maria Ionescu',   client: 'Maria Ionescu',            when: '14:00 – 16:00', tone: 'active', orderId: '#CMD-2026-0481' },
  ],
  m2: [
    { col: 0, len: 1, who: 'Andrei D.',                  client: 'Andrei Dumitrescu',   when: '09:00 – 10:00', tone: 'active',  orderId: '#CMD-2026-0480' },
    { col: 2, len: 1, who: 'Rezervare în așteptare',     client: 'Confirmare necesară', when: '11:00 – 12:00', tone: 'pending', orderId: '#CMD-2026-0488' },
    { col: 4, len: 1, who: 'Grup adulți',                client: 'Grup adulți Brașov',  when: '13:00 – 14:00', tone: 'active',  orderId: '#CMD-2026-0477' },
  ],
  m3: [
    { col: 3, len: 2, who: 'Familia Dumitrescu', client: 'Familia Dumitrescu', when: '12:00 – 14:00', tone: 'active', orderId: '#CMD-2026-0476' },
    { col: 7, len: 1, who: 'Radu Albu',          client: 'Radu Albu',          when: '16:00 – 17:00', tone: 'active', orderId: '#CMD-2026-0482' },
  ],
  m4: [
    { col: 1, len: 2, who: 'Grup copii (6)', client: 'Grup copii Sinaia', when: '10:00 – 12:00', tone: 'active', orderId: '#CMD-2026-0475' },
  ],
  m5: [],
  m6: [
    { col: 0, len: 4, who: 'Club Ski Brașov (8)', client: 'Club Ski Brașov', when: '09:00 – 13:00', tone: 'active', orderId: '#CMD-2026-0471' },
  ],
}

const MONITOR_META = {
  m1: { rating: 4.8, phone: '+40 723 410 992' },
  m2: { rating: 4.7, phone: '+40 731 220 408' },
  m3: { rating: 4.9, phone: '+40 745 102 884' },
  m4: { rating: 4.8, phone: '+40 723 145 882' },
  m5: { rating: 4.6, phone: '+40 745 820 113' },
  m6: { rating: 4.9, phone: '+40 734 551 002' },
}

function initials(name) {
  return name.split(' ').slice(0, 2).map((n) => n[0]).join('')
}

export default function MonitoriPage() {
  const [date, setDate]     = useState(DEMO_DATE)
  const [filter, setFilter] = useState(null)

  const { data: monitors, loading } = useApi(() => api.getMonitors(), [])

  const isDemo = date === DEMO_DATE

  const getBookings = (monitorId) =>
    isDemo ? (DEMO_BOOKINGS[monitorId] ?? []) : []

  const visible  = filter ? (monitors ?? []).filter((m) => m.id === filter) : (monitors ?? [])
  const focused  = filter ? (monitors ?? []).find((m) => m.id === filter) : null
  const focusedBookings = focused ? getBookings(focused.id) : []

  const totalOccupied = (monitors ?? []).reduce(
    (s, m) => s + getBookings(m.id).reduce((ss, b) => ss + b.len, 0), 0,
  )
  const focusedOccupied = focusedBookings.reduce((s, b) => s + b.len, 0)
  const focusedFree     = HOURS.length - focusedOccupied
  const focusedRevenue  = focused
    ? focusedBookings.filter((b) => b.tone === 'active').reduce((s, b) => s + b.len * focused.hourlyRate, 0)
    : 0

  const CAL_COLS = `160px repeat(${HOURS.length}, 1fr)`

  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="monitori" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Monitori · {date}</div>
              <h1>Calendar monitori</h1>
            </div>
            <div className="actions">
              <button className="btn" onClick={() => setDate(DEMO_DATE)}>
                <i className="bi bi-calendar-event"></i> Demo: 17 mai
              </button>
              <button className="btn btn-primary" onClick={() => navigate('comanda-noua')}>
                <i className="bi bi-plus-lg"></i> Rezervare nouă
              </button>
            </div>
          </div>

          {/* Date picker */}
          <div className="card" style={{ padding: '12px 16px', marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)', whiteSpace: 'nowrap' }}>Data:</label>
              <input
                type="date"
                className="input"
                style={{ width: 180 }}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              {!isDemo && (
                <span style={{ fontSize: 12, color: 'var(--text-2)' }}>
                  <i className="bi bi-info-circle" style={{ marginRight: 4 }}></i>
                  Rezervările detaliate sunt disponibile pentru 17 mai (date demo).
                </span>
              )}
            </div>
          </div>

          {/* Monitor filter strip */}
          <div className="gx-mon-filter">
            <span className="gx-mon-filter-lbl"><i className="bi bi-funnel"></i>Monitor</span>
            <span className={`gx-chip${filter === null ? ' active' : ''}`} onClick={() => setFilter(null)}>
              Toți <span className="mono" style={{ opacity: 0.7, marginLeft: 4 }}>{(monitors ?? []).length}</span>
            </span>
            {(monitors ?? []).map((m) => {
              const on = filter === m.id
              return (
                <span key={m.id} className={`gx-chip${on ? ' active' : ''}`} onClick={() => setFilter(on ? null : m.id)}>
                  <span className="gx-chip-av">{initials(m.name)}</span>
                  {m.name}
                </span>
              )
            })}
            {filter && (
              <span className="gx-chip-clear" onClick={() => setFilter(null)}>
                Curăță <i className="bi bi-x"></i>
              </span>
            )}
          </div>

          {/* Calendar + optional detail panel */}
          <div className={filter ? 'gx-mon-layout-focused' : ''}>
            <div className="card" style={{ padding: 0 }}>
              {/* Legend + stats bar */}
              <div style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="pill pill-ok">Confirmat</span>
                  <span className="pill pill-warn">În așteptare</span>
                </div>
                <span className="mono" style={{ fontSize: 13, color: 'var(--text-2)' }}>
                  {filter
                    ? `${focusedBookings.length} rezervări · ${focusedOccupied}/${HOURS.length} sloturi ocupate`
                    : `${(monitors ?? []).length} monitori · ${(monitors ?? []).length * HOURS.length} sloturi · ${totalOccupied} ocupate`}
                </span>
              </div>

              {loading ? (
                <Spinner label="Se încarcă monitorii..." />
              ) : (
                <div className="gx-cal-wrap">
                  <div className="gx-cal" style={{ gridTemplateColumns: CAL_COLS }}>
                    {/* Header row */}
                    <div className="h first">Monitor</div>
                    {HOURS.map((h) => (
                      <div key={h} className="h"><span className="mono">{h}</span></div>
                    ))}

                    {/* Monitor rows */}
                    {visible.map((m) => {
                      const bookings = getBookings(m.id)
                      return (
                        <Fragment key={m.id}>
                          <div className="row-lbl">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}>
                              <div className="gx-avatar" style={{ background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', width: 28, height: 28, fontSize: 11 }}>
                                {initials(m.name)}
                              </div>
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div>
                                <div className="mono" style={{ fontSize: 11, color: 'var(--text-2)' }}>{m.specialty}</div>
                              </div>
                            </div>
                          </div>

                          {HOURS.map((_, colIdx) => {
                            const booking = bookings.find((b) => b.col === colIdx)
                            const covered = bookings.find((b) => colIdx > b.col && colIdx < b.col + b.len)
                            if (covered) return null
                            const isLast = !booking && colIdx === HOURS.length - 1
                            return (
                              <div
                                key={colIdx}
                                className={`slot${isLast ? ' last' : ''}`}
                                style={booking ? { gridColumn: `span ${booking.len}` } : undefined}
                              >
                                {booking && (
                                  <div className={`booking${booking.tone === 'pending' ? ' pending' : ''}`}>
                                    <div className="who">{booking.who}</div>
                                    <div className="when">{booking.when}</div>
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </Fragment>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Detail panel */}
            {filter && focused && (
              <div className="gx-mon-detail">
                <div className="gx-detail-card" style={{ minHeight: 0 }}>
                  <div className="cap">
                    <span>Monitor selectat</span>
                    {MONITOR_META[focused.id] && (
                      <span>
                        <i className="bi bi-star-fill" style={{ color: '#B8861B', fontSize: 11, marginRight: 2 }}></i>
                        <span className="mono" style={{ fontSize: 11 }}>{MONITOR_META[focused.id].rating}</span>
                      </span>
                    )}
                  </div>
                  <div className="head">
                    <div className="thumb" style={{ background: 'var(--primary)', color: '#fff', border: 'none', fontSize: 14, fontWeight: 600 }}>
                      {initials(focused.name)}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="title">{focused.name}</div>
                      <div className="sub">{focused.id.toUpperCase()}</div>
                    </div>
                  </div>
                  <div className="gx-kv">
                    <span className="k">Specializare</span><span className="v" style={{ fontSize: 12 }}>{focused.specialty}</span>
                    <span className="k">Tarif</span><span className="v mono">{focused.hourlyRate} RON / oră</span>
                    {MONITOR_META[focused.id] && (
                      <><span className="k">Telefon</span><span className="v mono">{MONITOR_META[focused.id].phone}</span></>
                    )}
                  </div>
                </div>

                <div className="gx-detail-card" style={{ minHeight: 0 }}>
                  <div className="cap">Ziua selectată</div>
                  <div className="gx-kv">
                    <span className="k">Rezervări</span><span className="v mono">{focusedBookings.length}</span>
                    <span className="k">Ocupat</span><span className="v mono">{focusedOccupied}h / {HOURS.length}h</span>
                    <span className="k">Liber</span><span className="v mono">{focusedFree}h</span>
                    <span className="k">Venit estimat</span>
                    <span className="v mono" style={{ color: 'var(--primary)' }}>{focusedRevenue} RON</span>
                  </div>
                </div>

                {focusedBookings.length > 0 && (
                  <div className="gx-detail-card" style={{ minHeight: 0 }}>
                    <div className="cap">
                      <span>Rezervări azi</span>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--text-2)' }}>{focusedBookings.length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: -4 }}>
                      {focusedBookings.map((b, i) => (
                        <div
                          key={i}
                          style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 0', borderTop: i === 0 ? 'none' : '1px solid var(--border)' }}
                        >
                          <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: b.tone === 'pending' ? '#B8861B' : 'var(--primary)', flexShrink: 0 }}></div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                              <span className="mono" style={{ fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap' }}>{b.when}</span>
                              <span className={`pill ${b.tone === 'pending' ? 'pill-warn' : 'pill-ok'}`} style={{ padding: '1px 6px', fontSize: 10 }}>
                                {b.tone === 'pending' ? 'În așteptare' : 'Confirmat'}
                              </span>
                            </div>
                            <div style={{ fontSize: 13, fontWeight: 500 }}>{b.client}</div>
                            <div className="mono" style={{ fontSize: 11, color: 'var(--text-2)' }}>{b.orderId}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => navigate('comanda-noua')}
                >
                  <i className="bi bi-plus-lg"></i> Rezervare nouă
                </button>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  )
}
