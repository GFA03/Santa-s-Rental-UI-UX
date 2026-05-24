import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'

import { NAV } from '../nav.js'

const OPERATORS = [
  { name: 'Andrei Pop',       role: 'Gestionar',      loc: 'Predeal',        schedule: 'Lun – Vin', state: 'pill-ok',   stateLabel: 'Activ',           last: 'în tură' },
  { name: 'Carmen Tudor',     role: 'Gestionar',      loc: 'Poiana Brașov',  schedule: 'Mar – Sâm', state: 'pill-ok',   stateLabel: 'Activ',           last: 'în tură' },
  { name: 'Vlad Cristescu',   role: 'Monitor',        loc: 'Predeal',        schedule: 'Lun – Dum', state: 'pill-ok',   stateLabel: 'Activ',           last: 'în tură' },
  { name: 'Ioana Lupu',       role: 'Monitor',        loc: 'Sinaia',         schedule: 'Lun – Vin', state: 'pill-ok',   stateLabel: 'Activ',           last: 'în tură' },
  { name: 'Diana Constantin', role: 'Administrator',  loc: 'Toate',          schedule: '—',          state: 'pill-mute', stateLabel: 'Administrator',  last: 'online' },
  { name: 'Bogdan Marinescu', role: 'Monitor',        loc: 'Predeal',        schedule: 'Mie – Dum', state: 'pill-warn', stateLabel: 'Concediu',       last: 'ieri' },
  { name: 'Sorina Pavel',     role: 'Monitor',        loc: 'Sinaia',         schedule: 'Joi – Dum', state: 'pill-ok',   stateLabel: 'Activ',           last: 'acum 1h' },
  { name: 'Mihai Stanciu',    role: 'Gestionar',      loc: 'Azuga',          schedule: 'Vin – Dum', state: 'pill-mute', stateLabel: 'Tură de noapte', last: 'azi 18:00' },
]

function initials(name) {
  return name.split(' ').slice(0, 2).map((n) => n[0]).join('')
}

export default function OperatoriAdminPage() {
  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="operatori" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Operatori · {OPERATORS.length} activi</div>
              <h1>Operatori</h1>
            </div>
            <div className="actions">
              <button className="btn"><i className="bi bi-download"></i> Export listă</button>
              <button className="btn btn-primary"><i className="bi bi-plus-lg"></i> Invită operator</button>
            </div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 16px 0' }}>
              <div className="gx-toolbar">
                <div className="gx-toolbar-left">
                  <div className="gx-search">
                    <i className="bi bi-search"></i>
                    <input placeholder="Caută operator după nume sau locație" />
                  </div>
                  {['Toți', 'Gestionari', 'Monitori', 'Administratori'].map((c) => (
                    <span key={c} className={`gx-chip${c === 'Toți' ? ' active' : ''}`}>{c}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ padding: '0 8px 8px' }}>
              <table className="gx-table">
                <thead>
                  <tr>
                    <th style={{ width: 42 }}></th>
                    <th>Nume</th>
                    <th>Rol</th>
                    <th>Locație</th>
                    <th>Program</th>
                    <th>Ultima activitate</th>
                    <th style={{ width: 160 }}>Stare</th>
                    <th style={{ width: 36 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {OPERATORS.map((o) => (
                    <tr key={o.name}>
                      <td>
                        <div
                          className="gx-avatar"
                          style={{
                            background: o.role === 'Administrator' ? '#1A1F2B' : 'var(--bg)',
                            color: o.role === 'Administrator' ? '#fff' : 'var(--text)',
                            border: o.role === 'Administrator' ? 'none' : '1px solid var(--border)',
                          }}
                        >
                          {initials(o.name)}
                        </div>
                      </td>
                      <td style={{ fontWeight: 500 }}>{o.name}</td>
                      <td style={{ color: 'var(--text-2)' }}>{o.role}</td>
                      <td>{o.loc}</td>
                      <td className="mono">{o.schedule}</td>
                      <td style={{ color: 'var(--text-2)' }}>{o.last}</td>
                      <td><span className={`pill ${o.state}`}>{o.stateLabel}</span></td>
                      <td><i className="bi bi-three-dots" style={{ color: 'var(--text-2)' }}></i></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
