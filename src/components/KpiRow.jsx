export default function KpiRow({ kpis }) {
  return (
    <section className="kpi-row" aria-label="Indicatori cheie">
      {kpis.map((k) => (
        <div className="kpi" key={k.label}>
          <span className="k-label">{k.label}</span>
          <span className={`k-value${k.valueMono ? ' mono' : ''}`}>{k.value}</span>
          {k.delta ? (
            <span className={`k-delta${k.deltaKind ? ` ${k.deltaKind}` : ''}`}>
              {k.deltaKind === 'up' && <i className="bi bi-arrow-up-short"></i>}
              {k.deltaKind === 'down' && <i className="bi bi-arrow-down-short"></i>}
              {k.delta}
            </span>
          ) : (
            <span className="k-delta"><span className="ph">·</span></span>
          )}
        </div>
      ))}
    </section>
  )
}
