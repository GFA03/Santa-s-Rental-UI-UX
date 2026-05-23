import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'

import { NAV } from '../nav.js'

const REVENUE_BY_DAY = [
  { d: 'Lun', a: 22, b: 18 },
  { d: 'Mar', a: 28, b: 23 },
  { d: 'Mie', a: 34, b: 27 },
  { d: 'Joi', a: 41, b: 33 },
  { d: 'Vin', a: 56, b: 48 },
  { d: 'Sâm', a: 78, b: 64 },
  { d: 'Dum', a: 64, b: 52 },
]

const TOP_ITEMS = [
  { name: 'Schi Atomic Redster G9 RS', code: 'SK-04**', rev: '32.180', uses: 348, util: 92 },
  { name: 'Boots Salomon S/Pro 100',   code: 'BT-03**', rev: '24.560', uses: 412, util: 88 },
  { name: 'Snowboard Burton Custom',   code: 'SB-01**', rev: '18.940', uses: 219, util: 76 },
  { name: 'Cască Smith Mission MIPS',  code: 'HM-00**', rev: '9.220',  uses: 503, util: 71 },
  { name: 'Schi Rossignol Hero Elite', code: 'SK-05**', rev: '8.420',  uses: 124, util: 64 },
]

const LOC_BREAKDOWN = [
  { name: 'Predeal',       v: 62, val: '32.880 RON' },
  { name: 'Sinaia',        v: 84, val: '48.140 RON' },
  { name: 'Poiana Brașov', v: 78, val: '64.220 RON' },
  { name: 'Azuga',         v: 48, val: '13.420 RON' },
]

export default function RapoarteAdminPage() {
  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="rapoarte" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Rapoarte · Săpt. 20</div>
              <h1>Rapoarte</h1>
            </div>
            <div className="actions">
              <button className="btn"><i className="bi bi-calendar3"></i> Săpt. 14 – 20 mai</button>
              <button className="btn"><i className="bi bi-download"></i> PDF</button>
              <button className="btn btn-primary"><i className="bi bi-download"></i> Export Excel</button>
            </div>
          </div>

          {/* Revenue chart + location breakdown */}
          <div className="gx-twocol">
            <div className="gx-card">
              <div className="gx-card-head">
                <h2>Încasări săptămânale</h2>
                <span className="more">Vezi raport</span>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12, fontSize: 12, color: 'var(--text-2)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 10, height: 10, background: 'var(--primary)', borderRadius: 2 }}></span>Săpt. 20
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 10, height: 10, background: '#C9D6CF', borderRadius: 2 }}></span>Săpt. 19
                </span>
              </div>
              <div className="ax-chart">
                {REVENUE_BY_DAY.map((r) => (
                  <div className="col" key={r.d}>
                    <div className="ax-chart-stack">
                      <div className="b compare" style={{ height: r.b * 1.8 + 'px' }}></div>
                      <div className="b" style={{ height: r.a * 1.8 + 'px' }}></div>
                    </div>
                    <div className="lab">{r.d}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="gx-card">
              <div className="gx-card-head">
                <h2>Pe locație</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {LOC_BREAKDOWN.map((l) => (
                  <div key={l.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{l.name}</span>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--text-2)' }}>{l.val}</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ width: l.v + '%', height: '100%', background: 'var(--primary)' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top equipment table */}
          <div className="gx-card" style={{ padding: 0 }}>
            <div style={{ padding: '20px 24px 0' }}>
              <div className="gx-card-head" style={{ marginBottom: 0 }}>
                <h2>Top echipamente după venit</h2>
                <span className="more">Toate</span>
              </div>
            </div>
            <div style={{ padding: '0 8px 8px' }}>
              <table className="gx-table">
                <thead>
                  <tr>
                    <th style={{ width: 32 }}></th>
                    <th>Model</th>
                    <th>Familie cod</th>
                    <th>Venit (RON)</th>
                    <th>Utilizări</th>
                    <th style={{ width: 160 }}>Utilizare</th>
                  </tr>
                </thead>
                <tbody>
                  {TOP_ITEMS.map((t, i) => (
                    <tr key={t.code}>
                      <td className="mono" style={{ color: 'var(--text-2)' }}>{i + 1}</td>
                      <td style={{ fontWeight: 500 }}>{t.name}</td>
                      <td className="mono">{t.code}</td>
                      <td className="mono">{t.rev}</td>
                      <td className="mono">{t.uses}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 80, height: 6, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                            <div style={{ width: t.util + '%', height: '100%', background: 'var(--primary)' }}></div>
                          </div>
                          <span className="mono">{t.util}%</span>
                        </div>
                      </td>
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
