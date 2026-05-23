const LOCATIONS = [
  { name: 'Predeal', orders: 22, revenue: '2.100 lei', stock: 78, monitors: '5 / 6', status: 'ok' },
  { name: 'Sinaia', orders: 18, revenue: '1.640 lei', stock: 71, monitors: '3 / 4', status: 'ok' },
  { name: 'Poiana Brașov', orders: 7, revenue: '1.080 lei', stock: 42, stockKind: 'low', monitors: '3 / 4', status: 'ok' },
  { name: 'Azuga', orders: 0, revenue: '0 lei', stock: 0, stockKind: 'empty', monitors: '0 / 0', status: 'closed' },
]

const RANGES = [
  { id: 'today', label: 'Astăzi' },
  { id: 'week', label: 'Săptămână' },
  { id: 'month', label: 'Lună' },
]

export default function LocationsCard({ range, onRangeChange }) {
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
          {LOCATIONS.map((loc) => (
            <tr key={loc.name}>
              <td>
                <a className="loc-link">{loc.name}</a>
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
        <a>Vezi detalii →</a>
      </div>
    </section>
  )
}
