import { useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Spinner from '../components/Spinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'

import { NAV } from '../nav.js'

const STATE_MAP = {
  available:   { pill: 'pill-ok',   label: 'Disponibil',   icon: 'bi-check-circle-fill' },
  reserved:    { pill: 'pill-warn', label: 'Rezervat',     icon: 'bi-clock-fill' },
  unavailable: { pill: 'pill-bad',  label: 'Indisponibil', icon: 'bi-x-circle-fill' },
  maintenance: { pill: 'pill-mute', label: 'Service',      icon: 'bi-tools' },
}

export default function StocPage() {
  const [query, setQuery]       = useState('')
  const [category, setCategory] = useState('all')

  const { data: categories } = useApi(() => api.getCategories(), [])
  const { data: equipment, loading } = useApi(
    () => api.getEquipment({ category: category === 'all' ? undefined : category }),
    [category],
  )

  const filtered = (equipment ?? []).filter((e) => {
    if (!query) return true
    const q = query.toLowerCase()
    return e.code.toLowerCase().includes(q) || e.name.toLowerCase().includes(q)
  })

  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="stoc" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Inventar · Predeal</div>
              <h1>Stoc</h1>
            </div>
            <div className="actions">
              <button className="btn"><i className="bi bi-upc-scan"></i> Scanează cod</button>
              <button className="btn"><i className="bi bi-plus-lg"></i> Adaugă echipament</button>
            </div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 16px 0' }}>
              <div className="gx-toolbar">
                <div className="gx-toolbar-left">
                  <div className="gx-search">
                    <i className="bi bi-search"></i>
                    <input
                      placeholder="Caută după cod, model sau categorie"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <span
                    className={`gx-chip${category === 'all' ? ' active' : ''}`}
                    onClick={() => setCategory('all')}
                  >Toate</span>
                  {(categories ?? []).map((c) => (
                    <span
                      key={c}
                      className={`gx-chip${category === c ? ' active' : ''}`}
                      onClick={() => setCategory(c)}
                    >{c}</span>
                  ))}
                </div>
                <button className="btn"><i className="bi bi-funnel"></i> Filtre</button>
              </div>
            </div>

            {loading && !equipment ? (
              <Spinner label="Se încarcă stocul..." />
            ) : filtered.length === 0 ? (
              <EmptyState icon="bi-box-seam" title="Niciun echipament găsit" description="Încearcă un alt filtru sau cod." />
            ) : (
              <div style={{ padding: '0 8px 8px' }}>
                <table className="gx-table">
                  <thead>
                    <tr>
                      <th style={{ width: 48 }}></th>
                      <th style={{ width: 120 }}>Cod</th>
                      <th>Model</th>
                      <th>Categorie</th>
                      <th style={{ width: 120 }}>Mărime</th>
                      <th style={{ width: 160 }}>Stare</th>
                      <th style={{ width: 100 }}>Preț / zi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((e) => {
                      const s = STATE_MAP[e.state] ?? STATE_MAP.available
                      return (
                        <tr key={e.code}>
                          <td><div className="thumb"><i className="bi bi-box-seam" style={{ fontSize: 15 }}></i></div></td>
                          <td className="mono">{e.code}</td>
                          <td>{e.name}</td>
                          <td style={{ color: 'var(--text-2)' }}>{e.category}</td>
                          <td className="mono">{e.size}</td>
                          <td>
                            <span className={`pill ${s.pill}`}>
                              <i className={`bi ${s.icon}`}></i>{s.label}
                            </span>
                          </td>
                          <td className="mono">{e.dailyPrice} lei</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  )
}
