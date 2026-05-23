export default function TopBar({
  location,
  userName,
  userRole,
  avatarText,
  avatarTone = 'info',
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="brand">
          <i className="bi bi-snow"></i>
          <span>Santa's Rental</span>
        </div>
        <span className="sep">·</span>
        <span className="scope">{location}</span>
      </div>
      <div className="topbar-right">
        <button className="bell-btn" aria-label="Notificări">
          <i className="bi bi-bell"></i>
        </button>
        <div className="user-chip">
          <span className={`avatar avatar-${avatarTone}`}>{avatarText}</span>
          <span>
            <strong>{userName}</strong> <span className="role">· {userRole}</span>
          </span>
        </div>
      </div>
    </header>
  )
}
