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

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2', route: 'dashboard-admin' },
  { id: 'comenzi', label: 'Comenzi', icon: 'bi-receipt', route: 'comenzi' },
  { id: 'stoc', label: 'Stoc', icon: 'bi-box-seam' },
  { id: 'monitori', label: 'Monitori', icon: 'bi-calendar3' },
  { id: 'clienti', label: 'Clienți', icon: 'bi-people' },
]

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
      <TopBar
        location="Predeal"
        userName="Maria P."
        userRole="Gestionar"
        avatarText="MP"
        avatarTone="ok"
      />
      <div className="body">
        <Sidebar items={NAV} active="comenzi" />
        <main className="main">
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
                    <tr key={o.id}>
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
        </main>
      </div>
    </div>
  )
}
