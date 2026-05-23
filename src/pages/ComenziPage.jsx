import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Spinner from '../components/Spinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { OrderStatusPill } from '../components/StatusPill.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { useDebounced } from '../hooks/useDebounced'
import { navigate } from '../hooks/useRoute'

const STATUS_PILL_CLASS = {
  active: 'pill-ok',
  completed: 'pill-mute',
  overdue: 'pill-bad',
  canceled: 'pill-bad',
}

const STATUS_LABEL = {
  active: 'Activă',
  completed: 'Finalizată',
  overdue: 'Întârziată',
  canceled: 'Anulată',
}

function fmtDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}
function fmtTime(iso) {
  const d = new Date(iso)
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
}
function fmtDuration(start, end) {
  const diff = (new Date(end) - new Date(start)) / 3600000
  return diff === 1 ? '1 oră' : `${diff} ore`
}
function initials(name) {
  return name ? name.split(' ').slice(0, 2).map((n) => n[0]).join('') : '?'
}

function ItemCard({ item }) {
  const icon = item.category?.toLowerCase().includes('schi') ? 'bi-snow'
    : item.category?.toLowerCase().includes('boot') ? 'bi-boombox'
    : item.category?.toLowerCase().includes('cască') ? 'bi-shield'
    : 'bi-box-seam'
  return (
    <div className="gx-detail-card">
      <div className="cap"><span>Echipament</span><span className="pill pill-ok" style={{ padding: '1px 6px', fontSize: 10 }}>În uz</span></div>
      <div className="head">
        <div className="thumb"><i className={`bi ${icon}`}></i></div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="title">{item.name}</div>
          <div className="sub">{item.code}</div>
        </div>
      </div>
      <div className="gx-kv">
        <span className="k">Categorie</span><span className="v">{item.category}</span>
        <span className="k">Mărime</span><span className="v mono">{item.size}</span>
        <span className="k">Tarif zi</span><span className="v mono">{item.dailyPrice} RON</span>
      </div>
    </div>
  )
}

function OrderDetailView({ order, onBack }) {
  const rentDuration = fmtDuration(order.rentStart, order.rentEnd)
  const monitorCost = order.monitor && order.monitorSlot
    ? order.monitor.hourlyRate * 2
    : 0

  const timelineSteps = [
    { label: 'Creată', time: fmtTime(order.createdAt), done: true },
    { label: 'Plătită', time: fmtTime(order.createdAt), done: order.status !== 'canceled' },
    { label: 'În uz', time: fmtTime(order.rentStart), active: order.status === 'active' || order.status === 'overdue', done: order.status === 'completed' },
    { label: 'Returnare', time: fmtTime(order.rentEnd), done: order.status === 'completed' },
  ]

  return (
    <>
      <div className="gx-page-head">
        <div>
          <div className="crumbs" style={{ cursor: 'pointer' }} onClick={onBack}>
            <i className="bi bi-chevron-left" style={{ marginRight: 4 }}></i>Comenzi
          </div>
          <h1>Comandă {order.code}</h1>
        </div>
        <div className="actions">
          <button className="btn"><i className="bi bi-printer"></i> Tipărește chitanță</button>
          <button className="btn"><i className="bi bi-pencil"></i> Editează</button>
          <button className="btn" style={{ color: 'var(--bad-fg)' }}><i className="bi bi-x-lg"></i> Anulează</button>
          <button className="btn btn-primary"><i className="bi bi-arrow-counterclockwise"></i> Confirmă returnarea</button>
        </div>
      </div>

      <div className="gx-detail-head">
        <div>
          <span className="id">{order.code}</span>
          <div className="name">{order.client?.name ?? '—'}</div>
          <div className="meta">
            <span><i className="bi bi-geo-alt" style={{ marginRight: 4 }}></i>{order.location?.name ?? '—'}</span>
            <span className="dot">·</span>
            <span><i className="bi bi-calendar3" style={{ marginRight: 4 }}></i>{fmtDate(order.rentStart)}</span>
            <span className="dot">·</span>
            <span className="mono">{fmtTime(order.rentStart)} – {fmtTime(order.rentEnd)}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className={`pill ${STATUS_PILL_CLASS[order.status] ?? 'pill-mute'}`}>
            {STATUS_LABEL[order.status] ?? order.status}
          </span>
        </div>
      </div>

      <div className="gx-timeline">
        {timelineSteps.map((s, i) => (
          <div key={s.label} className={`gx-tl-step${s.done ? ' done' : s.active ? ' active' : ''}`}>
            <span className="dot">
              {s.done ? <i className="bi bi-check2"></i>
                : s.active ? <i className="bi bi-circle-fill" style={{ fontSize: 8 }}></i>
                : i + 1}
            </span>
            <span className="lbl">{s.label}</span>
            <span className="time">{s.time}</span>
          </div>
        ))}
      </div>

      <div className="gx-detail-grid">
        {/* Client */}
        <div className="gx-detail-card">
          <div className="cap"><span>Client</span></div>
          <div className="head">
            <div className="thumb" style={{ background: 'var(--primary)', color: '#fff', border: 'none', fontSize: 14, fontWeight: 600 }}>
              {initials(order.client?.name)}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="title">{order.client?.name ?? '—'}</div>
              <div className="sub">{order.clientId}</div>
            </div>
          </div>
          <div className="gx-kv">
            <span className="k">Telefon</span><span className="v mono">{order.client?.phone ?? '—'}</span>
            <span className="k">CNP</span><span className="v mono">{order.client?.cnp ?? '—'}</span>
          </div>
        </div>

        {/* Interval */}
        <div className="gx-detail-card">
          <div className="cap"><span>Interval &amp; locație</span></div>
          <div className="head">
            <div className="thumb"><i className="bi bi-calendar3"></i></div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="title">{fmtDate(order.rentStart)}</div>
              <div className="sub">{fmtTime(order.rentStart)} – {fmtTime(order.rentEnd)}</div>
            </div>
          </div>
          <div className="gx-kv">
            <span className="k">Durată</span><span className="v">{rentDuration}</span>
            <span className="k">Locație</span><span className="v">{order.location?.name ?? '—'}</span>
          </div>
          <div className="foot">
            <span>Returnare <span className="mono">{fmtTime(order.rentEnd)}</span></span>
          </div>
        </div>

        {/* Equipment cards */}
        {order.items.map((item) => <ItemCard key={item.code} item={item} />)}

        {/* Monitor */}
        {order.monitor && (
          <div className="gx-detail-card">
            <div className="cap"><span>Monitor</span></div>
            <div className="head">
              <div className="thumb" style={{ background: 'var(--bg)', fontSize: 14, fontWeight: 600 }}>
                {initials(order.monitor.name)}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="title">{order.monitor.name}</div>
                <div className="sub">{order.monitor.id}</div>
              </div>
            </div>
            <div className="gx-kv">
              <span className="k">Specializare</span><span className="v" style={{ fontSize: 12 }}>{order.monitor.specialty}</span>
              {order.monitorSlot && <><span className="k">Slot</span><span className="v mono">{order.monitorSlot.time}</span></>}
              <span className="k">Tarif</span><span className="v mono">{order.monitor.hourlyRate} RON / oră</span>
            </div>
          </div>
        )}

        {/* Payment */}
        <div className="gx-detail-card brand">
          <div className="cap">
            <span>Plată</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#fff' }}>
              <i className="bi bi-check-circle-fill" style={{ fontSize: 11 }}></i>Încasat
            </span>
          </div>
          <div className="head">
            <div className="thumb"><i className="bi bi-credit-card-2-front"></i></div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="title">{order.total} RON</div>
              <div className="sub">Total comandă</div>
            </div>
          </div>
          <div className="gx-kv">
            <span className="k">Echipament</span><span className="v mono">{order.subtotal} RON</span>
            {order.monitor && <><span className="k">Monitor</span><span className="v mono">{monitorCost} RON</span></>}
            <span className="k">Garanție</span><span className="v mono">{order.deposit} RON</span>
          </div>
        </div>
      </div>
    </>
  )
}

import { NAV } from '../nav.js'

const STATUS_FILTERS = [
  { id: 'all', label: 'Toate' },
  { id: 'active', label: 'Active' },
  { id: 'overdue', label: 'Întârziate' },
  { id: 'completed', label: 'Finalizate' },
  { id: 'canceled', label: 'Anulate' },
]

function formatDate(iso) {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${day}.${month}.${year} · ${hh}:${mm}`
}

export default function ComenziPage() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [locationId, setLocationId] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const debouncedQuery = useDebounced(query, 250)

  const { data: locations } = useApi(() => api.getLocations(), [])
  const { data: stats } = useApi(() => api.getOrderStats(), [])
  const { data: orders, loading } = useApi(
    () =>
      api.getOrders({
        query: debouncedQuery,
        status,
        locationId: locationId === 'all' ? undefined : locationId,
      }),
    [debouncedQuery, status, locationId],
  )

  const summaryCards = useMemo(() => {
    if (!stats) return null
    return [
      { label: 'Total comenzi', value: stats.total, accent: null },
      { label: 'Active', value: stats.active, accent: 'ok' },
      { label: 'Întârziate', value: stats.overdue, accent: 'warn' },
      { label: 'Finalizate luna aceasta', value: stats.completed, accent: 'mute' },
    ]
  }, [stats])

  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="comenzi" />
        <main className="main">
          {selectedOrder ? (
            <OrderDetailView order={selectedOrder} onBack={() => setSelectedOrder(null)} />
          ) : (
            <>
              <div className="page-head">
                <div>
                  <h1 className="page-title" style={{ margin: 0 }}>Comenzi</h1>
                  <div className="subtitle">
                    Toate comenzile · gestionare închirieri și rezervări monitori
                  </div>
                </div>
                <div className="head-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('comanda-noua')}
                  >
                    <i className="bi bi-plus-lg"></i> Adaugă comandă nouă
                  </button>
                </div>
              </div>

              {summaryCards && (
                <section className="kpi-row" aria-label="Sumar comenzi">
                  {summaryCards.map((s) => (
                    <div className="kpi" key={s.label}>
                      <span className="k-label">{s.label}</span>
                      <span className={`k-value k-accent-${s.accent ?? 'none'}`}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </section>
              )}

              <section className="card filters-card" aria-label="Filtre">
                <div className="filters-row">
                  <label className="search-field grow">
                    <i className="bi bi-search"></i>
                    <input
                      type="text"
                      placeholder="Caută după cod (#1284) sau client..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      autoComplete="off"
                    />
                  </label>
                  <div className="field">
                    <span className="label">Locație</span>
                    <select
                      className="select"
                      value={locationId}
                      onChange={(e) => setLocationId(e.target.value)}
                    >
                      <option value="all">Toate locațiile</option>
                      {locations?.map((l) => (
                        <option key={l.id} value={l.id}>{l.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="status-tabs" role="tablist" aria-label="Status">
                  {STATUS_FILTERS.map((s) => (
                    <button
                      key={s.id}
                      className={`status-tab${status === s.id ? ' active' : ''}`}
                      onClick={() => setStatus(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </section>

              <section className="card" aria-label="Listă comenzi">
                {loading && !orders ? (
                  <Spinner label="Se încarcă comenzile..." />
                ) : !orders || orders.length === 0 ? (
                  <EmptyState
                    icon="bi-inbox"
                    title="Nicio comandă găsită"
                    description="Modifică filtrele sau adaugă o comandă nouă."
                    action={
                      <button
                        className="btn btn-primary"
                        onClick={() => navigate('comanda-noua')}
                      >
                        <i className="bi bi-plus-lg"></i> Adaugă comandă nouă
                      </button>
                    }
                  />
                ) : (
                  <table className="orders-table">
                    <thead>
                      <tr>
                        <th>Cod</th>
                        <th>Data</th>
                        <th>Client</th>
                        <th>Locație</th>
                        <th>Articole</th>
                        <th>Monitor</th>
                        <th className="num-col">Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedOrder(o)}>
                          <td className="mono code">{o.code}</td>
                          <td className="mono small">{formatDate(o.createdAt)}</td>
                          <td>{o.client?.name ?? '—'}</td>
                          <td className="loc-cell">{o.location?.name ?? '—'}</td>
                          <td>
                            {o.items.length === 0 ? (
                              <span className="text-muted">—</span>
                            ) : (
                              <span title={o.items.map((i) => i.name).join(', ')}>
                                {o.items.length} {o.items.length === 1 ? 'articol' : 'articole'}
                              </span>
                            )}
                          </td>
                          <td>{o.monitor?.name ?? <span className="text-muted">—</span>}</td>
                          <td className="num-col mono">{o.total} lei</td>
                          <td><OrderStatusPill status={o.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
