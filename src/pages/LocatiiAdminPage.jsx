import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'

import { NAV } from '../nav.js'

const LOCATION_META = {
  loc1: { sub: 'Clăbucet · Str. Mihail Săulescu 145',  ops: 4, equip: 184, util: 62, orders: 14, state: 'success', stateLabel: 'Operațional' },
  loc2: { sub: 'Cota 1400 · Bulevardul Carol I',        ops: 5, equip: 218, util: 84, orders: 18, state: 'warning', stateLabel: 'Stoc redus' },
  loc3: { sub: 'Pârtia Bradul · Str. Drumul Poienii 1', ops: 8, equip: 312, util: 78, orders: 23, state: 'success', stateLabel: 'Operațional' },
  loc4: { sub: 'Sorica · Str. Independenței 88',        ops: 0, equip: 0,   util: 0,  orders: 0,  state: 'info',    stateLabel: 'Sezon redus' },
}

const PILL_MAP = {
  success: 'pill-ok',
  warning: 'pill-warn',
  info:    'pill-mute',
  error:   'pill-bad',
}

export default function LocatiiAdminPage() {
  const { data: locations } = useApi(() => api.getLocations(), [])

  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="locatii" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Toate locațiile · {(locations ?? []).length} active</div>
              <h1>Locații</h1>
            </div>
            <div className="actions">
              <button className="btn"><i className="bi bi-map"></i> Vedere hartă</button>
              <button className="btn btn-primary"><i className="bi bi-plus-lg"></i> Adaugă locație</button>
            </div>
          </div>

          <div className="ax-loc-grid">
            {(locations ?? []).map((l) => {
              const m = LOCATION_META[l.id] ?? { sub: '', ops: 0, equip: 0, util: 0, orders: 0, state: 'info', stateLabel: 'Inactiv' }
              const pillClass = PILL_MAP[m.state] ?? 'pill-mute'
              return (
                <div className="ax-loc-card" key={l.id}>
                  <div className="top">
                    <div>
                      <div className="name">{l.name}</div>
                      <div className="sub">{m.sub}</div>
                    </div>
                    <span className={`pill ${pillClass}`}>{m.stateLabel}</span>
                  </div>
                  <div className="meta">
                    <div><div className="v">{m.ops}</div><div className="k">Operatori</div></div>
                    <div><div className="v">{m.equip}</div><div className="k">Echipamente</div></div>
                    <div><div className="v">{m.orders}</div><div className="k">Comenzi azi</div></div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-2)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>
                      <span>Utilizare flotă</span>
                      <span className="mono" style={{ textTransform: 'none' }}>{m.util}%</span>
                    </div>
                    <div className="bar">
                      <span style={{ width: m.util + '%', background: m.util > 75 ? 'var(--warn-fg)' : 'var(--primary)' }}></span>
                    </div>
                  </div>
                  <div className="footer">
                    <span><i className="bi bi-clock" style={{ marginRight: 4 }}></i>Sincronizat acum 2 min</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 500, cursor: 'pointer' }}>Detalii →</span>
                  </div>
                </div>
              )
            })}
          </div>

        </main>
      </div>
    </div>
  )
}
