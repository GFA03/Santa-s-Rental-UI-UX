const KPIS = [
  {
    label: 'Comenzi active',
    value: '47',
    deltaText: '+8 față de ieri',
    deltaKind: 'up',
    deltaIcon: 'bi-arrow-up-short',
  },
  {
    label: 'Venit astăzi',
    value: '4.820 lei',
    valueMono: true,
    deltaText: '+12%',
    deltaKind: 'up',
    deltaIcon: 'bi-arrow-up-short',
  },
  {
    label: 'Rată ocupare echipament',
    value: '68%',
    deltaText: '−4%',
    deltaKind: 'down',
    deltaIcon: 'bi-arrow-down-short',
  },
  {
    label: 'Monitori activi acum',
    value: '11 / 14',
    valueMono: true,
    deltaText: null,
  },
]

export default function KpiRow() {
  return (
    <section className="kpi-row" aria-label="Indicatori cheie">
      {KPIS.map((k) => (
        <div className="kpi" key={k.label}>
          <span className="k-label">{k.label}</span>
          <span className={`k-value${k.valueMono ? ' mono' : ''}`}>{k.value}</span>
          {k.deltaText ? (
            <span className={`k-delta${k.deltaKind ? ` ${k.deltaKind}` : ''}`}>
              {k.deltaIcon && <i className={`bi ${k.deltaIcon}`}></i>} {k.deltaText}
            </span>
          ) : (
            <span className="k-delta">
              <span className="ph">·</span>
            </span>
          )}
        </div>
      ))}
    </section>
  )
}
