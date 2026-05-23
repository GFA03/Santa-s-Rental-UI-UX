const FEED = [
  {
    time: '14:32',
    loc: 'Predeal',
    msg: (
      <>
        Comandă <span className="mono">#1284</span> confirmată — <strong>320 lei</strong>
      </>
    ),
  },
  {
    time: '14:18',
    loc: 'Sinaia',
    msg: (
      <>
        Echipament <span className="mono">SK-A-022</span> returnat
      </>
    ),
  },
  {
    time: '13:55',
    loc: 'Poiana Brașov',
    msg: <>Rezervare monitor — Cristian I.</>,
  },
  {
    time: '13:40',
    loc: 'Predeal',
    msg: (
      <>
        Garanție reținută (daune) — <strong>200 lei</strong>
      </>
    ),
  },
]

export default function ActivityCard() {
  return (
    <div className="card" aria-label="Activitate recentă în rețea">
      <div className="card-head">
        <div className="card-title">Activitate recentă în rețea</div>
        <span className="label">Live</span>
      </div>
      <div className="feed">
        {FEED.map((item, i) => (
          <div className="feed-item" key={i}>
            <span className="feed-time">{item.time}</span>
            <span className="feed-loc">{item.loc}</span>
            <span className="feed-msg">{item.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
