export default function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="brand">
          <i className="bi bi-snow"></i>
          <span>Santa's Rental</span>
        </div>
        <span className="sep">·</span>
        <span className="scope">Toate locațiile</span>
      </div>
      <div className="topbar-right">
        <button className="bell-btn" aria-label="Notificări">
          <i className="bi bi-bell"></i>
        </button>
        <div className="user-chip">
          <span className="avatar">AT</span>
          <span>
            <strong>Andrei T.</strong> <span className="role">· Administrator</span>
          </span>
        </div>
      </div>
    </header>
  )
}
