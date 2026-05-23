import EmptyState from './EmptyState.jsx'

export default function AlertsCard({ alerts, onDismiss }) {
  return (
    <div className="card" aria-label="Alerte și atenționări">
      <div className="card-head">
        <div className="card-title">Alerte și atenționări</div>
        <span className="label">
          {alerts.length} {alerts.length === 1 ? 'activă' : 'active'}
        </span>
      </div>
      {alerts.length === 0 ? (
        <EmptyState
          icon="bi-check2-circle"
          title="Niciun semnal de alertă"
          description="Toate procesele rulează normal."
        />
      ) : (
        <div className="alerts">
          {alerts.map((a) => (
            <div className={`alert-item alert-${a.kind}`} key={a.id}>
              <span className="accent"></span>
              <span className="icon">
                <i className={`bi ${a.icon}`}></i>
              </span>
              <span
                className="alert-msg"
                dangerouslySetInnerHTML={{ __html: a.html }}
              />
              <span className="time">{a.time}</span>
              <button
                type="button"
                className="alert-dismiss"
                onClick={() => onDismiss(a.id)}
                aria-label="Marchează ca rezolvată"
                title="Marchează ca rezolvată"
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
