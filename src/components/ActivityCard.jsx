export default function ActivityCard({ entries }) {
  return (
    <div className="card" aria-label="Activitate recentă în rețea">
      <div className="card-head">
        <div className="card-title">Activitate recentă în rețea</div>
        <span className="label">Live</span>
      </div>
      <div className="feed">
        {entries.map((item) => (
          <div className="feed-item" key={item.id}>
            <span className="feed-time">{item.time}</span>
            <span className="feed-loc">{item.loc}</span>
            <span
              className="feed-msg"
              dangerouslySetInnerHTML={{ __html: item.html }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
