export default function TopEquipmentCard({ items }) {
  return (
    <section className="card" aria-label="Top echipamente închiriate">
      <div className="card-head">
        <div className="card-title">
          Top echipamente închiriate{' '}
          <span style={{ color: 'var(--text-2)', fontWeight: 400 }}>(luna curentă)</span>
        </div>
        <span className="label">Top {items.length}</span>
      </div>
      <div className="top-list">
        {items.map((it) => (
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
