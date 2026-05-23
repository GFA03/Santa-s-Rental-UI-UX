const RANGES = [
  { id: 'today', label: 'Astăzi' },
  { id: 'week', label: 'Săptămână' },
  { id: 'month', label: 'Lună' },
]

export default function LocationsCard({ rows, range, onRangeChange, onSelectLocation }) {
  return (
    <section className="card" aria-label="Performanță pe locații">
      <div className="card-head">
        <div className="card-title">Performanță pe locații</div>
        <div className="mini-seg" role="tablist">
          {RANGES.map((r) => (
            <button
              key={r.id}
              className={range === r.id ? 'active' : ''}
              onClick={() => onRangeChange(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <table className="loc-table">
        <thead>
          <tr>
            <th>Locație</th>
            <th>Comenzi</th>
            <th>Venit</th>
            <th>Stoc folosit</th>
            <th>Monitori</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((loc) => (
            <tr key={loc.id}>
              <td>
                <a
                  className="loc-link"
                  onClick={() => onSelectLocation?.(loc.id)}
                  role="link"
                  tabIndex={0}
                >
                  {loc.name}
                </a>
              </td>
              <td className="num">{loc.orders}</td>
              <td className="num">{loc.revenue}</td>
              <td>
                <div className="stock-bar">
                  <div className="track">
                    <div
                      className={`fill${loc.stockKind ? ` ${loc.stockKind}` : ''}`}
                      style={{ width: `${loc.stock}%` }}
                    ></div>
                  </div>
                  <span className="num">{loc.stock}%</span>
                </div>
              </td>
              <td className="num">{loc.monitors}</td>
              <td>
                {loc.status === 'ok' ? (
                  <span className="pill pill-ok">Operațional</span>
                ) : (
                  <span className="pill pill-mute">Închis</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="card-foot">
        <a onClick={() => onSelectLocation?.(rows[0]?.id)}>Vezi detalii →</a>
      </div>
    </section>
  )
}
