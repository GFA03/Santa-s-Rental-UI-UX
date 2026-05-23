const ITEMS = [
  { name: 'Schi adult 165 cm', pct: 90, count: '142 închirieri' },
  { name: 'Snowboard adult', pct: 70, count: '108 închirieri' },
  { name: 'Clăpari mărimea 42', pct: 55, count: '84 închirieri' },
  { name: 'Schi copil 120 cm', pct: 40, count: '61 închirieri' },
]

export default function TopEquipmentCard() {
  return (
    <section className="card" aria-label="Top echipamente închiriate">
      <div className="card-head">
        <div className="card-title">
          Top echipamente închiriate{' '}
          <span style={{ color: 'var(--text-2)', fontWeight: 400 }}>(luna curentă)</span>
        </div>
        <span className="label">Top 4</span>
      </div>
      <div className="top-list">
        {ITEMS.map((it) => (
          <div className="top-row" key={it.name}>
            <span className="name">{it.name}</span>
            <div className="top-bar">
              <div className="fill" style={{ width: `${it.pct}%` }}></div>
            </div>
            <span className="count">{it.count}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
