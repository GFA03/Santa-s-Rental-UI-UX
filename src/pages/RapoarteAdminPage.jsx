import * as XLSX from 'xlsx'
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

const MONITOR_STATS = [
  { name: 'Radu Tomescu',      spec: 'Schi de competiție',       ore: 20, venit: '3.000', util: 89, peak: '09:00 – 13:00' },
  { name: 'Cristian Ionescu',  spec: 'Snowboard',                ore: 15, venit: '1.950', util: 67, peak: '10:00' },
  { name: 'Andrei Munteanu',   spec: 'Schi adult & avansat',     ore: 15, venit: '1.800', util: 67, peak: '14:00 – 16:00' },
  { name: 'Diana Stoica',      spec: 'Schi copil & începători',  ore: 14, venit: '1.540', util: 62, peak: '12:00 – 14:00' },
  { name: 'Vlad Petrescu',     spec: 'Schi alpin',               ore: 10, venit: '1.300', util: 44, peak: '10:00 – 12:00' },
  { name: 'Elena Munteanu',    spec: 'Snowboard freestyle',      ore: 2,  venit: '280',   util: 9,  peak: '14:00' },
]

const HOURLY_DEMAND = [
  { h: '09:00', v: 5  },
  { h: '10:00', v: 14 },
  { h: '11:00', v: 11 },
  { h: '12:00', v: 9  },
  { h: '13:00', v: 12 },
  { h: '14:00', v: 8  },
  { h: '15:00', v: 6  },
  { h: '16:00', v: 4  },
  { h: '17:00', v: 1  },
]

const HOURLY_MAX = Math.max(...HOURLY_DEMAND.map((h) => h.v))

function initials(name) {
  return name.split(' ').slice(0, 2).map((n) => n[0]).join('')
}

function exportExcel() {
  const wb = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      REVENUE_BY_DAY.map((r) => ({ Zi: r.d, 'Încasări Săpt. 20 (mii RON)': r.a, 'Încasări Săpt. 19 (mii RON)': r.b }))
    ),
    'Încasări zilnice',
  )

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      LOC_BREAKDOWN.map((l) => ({ Locație: l.name, 'Venit săptămânal': l.val, 'Utilizare (%)': l.v }))
    ),
    'Pe locație',
  )

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      TOP_ITEMS.map((t, i) => ({
        '#': i + 1,
        Model: t.name,
        'Familie cod': t.code,
        'Venit (RON)': t.rev,
        Utilizări: t.uses,
        'Utilizare (%)': t.util,
      }))
    ),
    'Top echipamente',
  )

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      MONITOR_STATS.map((m) => ({
        Monitor: m.name,
        Specializare: m.spec,
        'Ore rezervate (săpt.)': m.ore,
        'Venit (RON)': m.venit,
        'Oră de vârf': m.peak,
        'Utilizare (%)': m.util,
      }))
    ),
    'Monitori',
  )

  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(
      HOURLY_DEMAND.map((h) => ({ Oră: h.h, 'Rezervări monitori': h.v }))
    ),
    'Distribuție orară',
  )

  const stamp = new Date().toISOString().slice(0, 10)
  XLSX.writeFile(wb, `raport-sapt20-${stamp}.xlsx`)
}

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
              <button className="btn btn-primary" onClick={exportExcel}><i className="bi bi-file-earmark-excel"></i> Export Excel</button>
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

          {/* Monitor stats table */}
          <div className="gx-card" style={{ padding: 0 }}>
            <div style={{ padding: '20px 24px 0' }}>
              <div className="gx-card-head" style={{ marginBottom: 0 }}>
                <h2>Monitori — activitate săptămânală</h2>
                <span className="more">Toate</span>
              </div>
            </div>
            <div style={{ padding: '0 8px 8px' }}>
              <table className="gx-table">
                <thead>
                  <tr>
                    <th style={{ width: 42 }}></th>
                    <th>Monitor</th>
                    <th>Specializare</th>
                    <th>Ore rezervate</th>
                    <th>Venit (RON)</th>
                    <th>Oră de vârf</th>
                    <th style={{ width: 160 }}>Utilizare</th>
                  </tr>
                </thead>
                <tbody>
                  {MONITOR_STATS.map((m, i) => (
                    <tr key={m.name}>
                      <td>
                        <div
                          className="gx-avatar"
                          style={{
                            background: i === 0 ? 'var(--primary)' : 'var(--bg)',
                            color: i === 0 ? '#fff' : 'var(--text)',
                            border: i === 0 ? 'none' : '1px solid var(--border)',
                          }}
                        >
                          {initials(m.name)}
                        </div>
                      </td>
                      <td style={{ fontWeight: 500 }}>{m.name}</td>
                      <td style={{ color: 'var(--text-2)', fontSize: 13 }}>{m.spec}</td>
                      <td className="mono">{m.ore}h</td>
                      <td className="mono">{m.venit}</td>
                      <td className="mono" style={{ color: 'var(--text-2)', fontSize: 12 }}>{m.peak}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 80, height: 6, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                            <div style={{
                              width: m.util + '%',
                              height: '100%',
                              background: m.util >= 70 ? 'var(--primary)' : m.util >= 40 ? 'var(--warn-fg)' : 'var(--bad-fg)',
                            }}></div>
                          </div>
                          <span className="mono">{m.util}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Hourly demand chart */}
          <div className="gx-twocol">
            <div className="gx-card">
              <div className="gx-card-head">
                <h2>Distribuție orară rezervări monitori</h2>
                <span style={{ fontSize: 12, color: 'var(--text-2)' }}>Săpt. 20 · total rezervări pe oră</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {HOURLY_DEMAND.map((row) => (
                  <div key={row.h} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--text-2)', width: 48, flexShrink: 0 }}>{row.h}</span>
                    <div style={{ flex: 1, height: 22, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                      <div
                        style={{
                          width: (row.v / HOURLY_MAX * 100) + '%',
                          height: '100%',
                          background: row.v === HOURLY_MAX ? 'var(--primary)' : '#A8C9B8',
                          borderRadius: 4,
                          transition: 'width 0.3s',
                        }}
                      ></div>
                    </div>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 600, width: 28, textAlign: 'right', color: row.v === HOURLY_MAX ? 'var(--primary)' : 'var(--text-2)' }}>
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-2)', display: 'flex', gap: 16 }}>
                <span><span style={{ color: 'var(--primary)', fontWeight: 600 }}>10:00</span> — oră de vârf (14 rezervări)</span>
                <span>Interval activ: <span style={{ fontWeight: 500 }}>09:00 – 17:00</span></span>
              </div>
            </div>

            <div className="gx-card">
              <div className="gx-card-head">
                <h2>Sumar monitori</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'Total ore rezervate (săpt.)', val: `${MONITOR_STATS.reduce((s, m) => s + m.ore, 0)}h` },
                  { label: 'Venit total monitori (săpt.)', val: `${MONITOR_STATS.reduce((s, m) => s + parseInt(m.venit.replace('.', '')), 0).toLocaleString('ro-RO')} RON` },
                  { label: 'Utilizare medie', val: `${Math.round(MONITOR_STATS.reduce((s, m) => s + m.util, 0) / MONITOR_STATS.length)}%` },
                  { label: 'Monitor cu cele mai multe ore', val: MONITOR_STATS[0].name },
                  { label: 'Monitor disponibil (ore libere)', val: MONITOR_STATS[MONITOR_STATS.length - 1].name },
                ].map((row) => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{row.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
