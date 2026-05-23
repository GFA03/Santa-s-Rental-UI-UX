const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2' },
  { id: 'locatii', label: 'Locații', icon: 'bi-geo-alt' },
  { id: 'operatori', label: 'Operatori', icon: 'bi-people' },
  { id: 'rapoarte', label: 'Rapoarte', icon: 'bi-bar-chart' },
  { id: 'stoc', label: 'Stoc consolidat', icon: 'bi-box-seam' },
]

export default function Sidebar({ active, onSelect }) {
  return (
    <nav className="sidebar" aria-label="Navigație principală">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          className={`nav-btn${active === item.id ? ' active' : ''}`}
          onClick={() => onSelect(item.id)}
        >
          <i className={`bi ${item.icon}`}></i>
          <span>{item.label}</span>
        </button>
      ))}
      <div className="nav-spacer"></div>
      <button
        className={`nav-btn${active === 'setari' ? ' active' : ''}`}
        onClick={() => onSelect('setari')}
      >
        <i className="bi bi-gear"></i>
        <span>Setări</span>
      </button>
    </nav>
  )
}
