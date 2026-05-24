import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Spinner from '../components/Spinner.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'

import { NAV } from '../nav.js'

function Bar3({ avail, reserved, oos }) {
  const total = avail + reserved + oos || 1
  return (
    <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', background: 'var(--bg)' }}>
      <div style={{ width: (avail / total * 100) + '%', background: 'var(--ok-fg)' }} title="Disponibil"></div>
      <div style={{ width: (reserved / total * 100) + '%', background: 'var(--warn-fg)' }} title="Rezervat"></div>
      <div style={{ width: (oos / total * 100) + '%', background: 'var(--bad-fg)' }} title="Indisponibil"></div>
    </div>
  )
}

export default function StocConsolidatAdminPage() {
  const { data: equipment, loading } = useApi(() => api.getEquipment(), [])

  const rollup = {}
  if (equipment) {
    for (const e of equipment) {
      if (!rollup[e.category]) rollup[e.category] = { avail: 0, reserved: 0, oos: 0, maint: 0 }
      const r = rollup[e.category]
      if (e.state === 'available')   r.avail++
      else if (e.state === 'reserved')    r.reserved++
      else if (e.state === 'unavailable') r.oos++
      else if (e.state === 'maintenance') r.maint++
    }
  }

  const rows = Object.entries(rollup).map(([cat, r]) => ({
    cat,
    total: r.avail + r.reserved + r.oos + r.maint,
    avail: r.avail,
    reserved: r.reserved,
    oos: r.oos + r.maint,
    util: r.total > 0 ? Math.round(((r.reserved) / (r.avail + r.reserved + r.oos + r.maint)) * 100) : 0,
  }))

  const totals = rows.reduce((acc, r) => ({
    total: acc.total + r.total,
    avail: acc.avail + r.avail,
    reserved: acc.reserved + r.reserved,
    oos: acc.oos + r.oos,
  }), { total: 0, avail: 0, reserved: 0, oos: 0 })

  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="stoc-consolidat" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Stoc consolidat · toate locațiile</div>
              <h1>Stoc consolidat</h1>
            </div>
            <div className="actions">
              <button className="btn"><i className="bi bi-download"></i> Export CSV</button>
              <button className="btn btn-primary"><i className="bi bi-arrow-left-right"></i> Mută între locații</button>
            </div>
          </div>

          {loading ? (
            <Spinner label="Se încarcă stocul..." />
          ) : (
            <>
              <div className="gx-stats">
                <div className="gx-stat">
                  <div className="lbl">Total flotă</div>
                  <div className="v">{totals.total}</div>
                  <div className="trend"><i className="bi bi-box-seam"></i> articole</div>
                </div>
                <div className="gx-stat">
                  <div className="lbl">Disponibil</div>
                  <div className="v" style={{ color: 'var(--ok-fg)' }}>{totals.avail}</div>
                  <div className="trend">{Math.round(totals.avail / (totals.total || 1) * 100)}% din flotă</div>
                </div>
                <div className="gx-stat">
                  <div className="lbl">Rezervat</div>
                  <div className="v" style={{ color: 'var(--warn-fg)' }}>{totals.reserved}</div>
                  <div className="trend">{Math.round(totals.reserved / (totals.total || 1) * 100)}% din flotă</div>
                </div>
                <div className="gx-stat">
                  <div className="lbl">Indisponibil</div>
                  <div className="v" style={{ color: 'var(--bad-fg)' }}>{totals.oos}</div>
                  <div className="trend down"><i className="bi bi-tools"></i> service / defect</div>
                </div>
              </div>

              <div className="gx-card" style={{ padding: 0 }}>
                <div style={{ padding: '20px 24px 0' }}>
                  <div className="gx-card-head" style={{ marginBottom: 0 }}>
                    <h2>Pe categorie</h2>
                  </div>
                </div>
                <div style={{ padding: '0 8px 8px' }}>
                  <table className="gx-table">
                    <thead>
                      <tr>
                        <th>Categorie</th>
                        <th>Total</th>
                        <th>Disponibil</th>
                        <th>Rezervat</th>
                        <th>Indisponibil</th>
                        <th style={{ width: 200 }}>Distribuție</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.cat}>
                          <td style={{ fontWeight: 500 }}>{r.cat}</td>
                          <td className="mono">{r.total}</td>
                          <td className="mono" style={{ color: 'var(--ok-fg)' }}>{r.avail}</td>
                          <td className="mono" style={{ color: 'var(--warn-fg)' }}>{r.reserved}</td>
                          <td className="mono" style={{ color: 'var(--bad-fg)' }}>{r.oos}</td>
                          <td><Bar3 avail={r.avail} reserved={r.reserved} oos={r.oos} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-2)' }}>
                {[
                  { color: 'var(--ok-fg)', label: 'Disponibil' },
                  { color: 'var(--warn-fg)', label: 'Rezervat' },
                  { color: 'var(--bad-fg)', label: 'Indisponibil / service' },
                ].map((l) => (
                  <span key={l.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 10, height: 10, background: l.color, borderRadius: 2 }}></span>
                    {l.label}
                  </span>
                ))}
              </div>
            </>
          )}

        </main>
      </div>
    </div>
  )
}
