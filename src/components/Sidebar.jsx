const DEFAULT_BOTTOM = { id: 'setari', label: 'Setări', icon: 'bi-gear' }

function go(item) {
  if (item.route) {
    window.location.hash = `#/${item.route}`
  }
}

export default function Sidebar({ items, active, bottomItem = DEFAULT_BOTTOM }) {
  return (
    <nav className="sidebar" aria-label="Navigație principală">
      {items.map((item) => (
        <button
          key={item.id}
          className={`nav-btn${active === item.id ? ' active' : ''}`}
          onClick={() => go(item)}
          disabled={!item.route}
          title={item.route ? undefined : 'Pagină indisponibilă în prototip'}
        >
          <i className={`bi ${item.icon}`}></i>
          <span>{item.label}</span>
        </button>
      ))}
      <div className="nav-spacer"></div>
      <button
        className={`nav-btn${active === bottomItem.id ? ' active' : ''}`}
        onClick={() => go(bottomItem)}
        disabled={!bottomItem.route}
        title={bottomItem.route ? undefined : 'Pagină indisponibilă în prototip'}
      >
        <i className={`bi ${bottomItem.icon}`}></i>
        <span>{bottomItem.label}</span>
      </button>
    </nav>
  )
}
