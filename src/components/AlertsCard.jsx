const ALERTS = [
  {
    kind: 'warn',
    icon: 'bi-exclamation-triangle-fill',
    time: 'acum 10 min',
    body: (
      <>
        Stoc redus la <strong>Predeal</strong> — schiuri adult mărimea 165 cm (2 disponibile)
      </>
    ),
  },
  {
    kind: 'bad',
    icon: 'bi-exclamation-octagon-fill',
    time: 'acum 1h',
    body: (
      <>
        Comandă întârziată — <span className="mono">SK-A-009</span> nereturnat de 2 ore (
        <strong>Sinaia</strong>)
      </>
    ),
  },
  {
    kind: 'info',
    icon: 'bi-info-circle-fill',
    time: 'azi',
    body: (
      <>
        Operator nou adăugat — Maria Popescu (<strong>Poiana Brașov</strong>)
      </>
    ),
  },
]

export default function AlertsCard() {
  return (
    <div className="card" aria-label="Alerte și atenționări">
      <div className="card-head">
        <div className="card-title">Alerte și atenționări</div>
        <span className="label">3 active</span>
      </div>
      <div className="alerts">
        {ALERTS.map((a, i) => (
          <div className={`alert-item alert-${a.kind}`} key={i}>
            <span className="accent"></span>
            <span className="icon">
              <i className={`bi ${a.icon}`}></i>
            </span>
            <span className="alert-msg">{a.body}</span>
            <span className="time">{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
