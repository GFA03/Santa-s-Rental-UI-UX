import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import PageHead from './components/PageHead.jsx'
import KpiRow from './components/KpiRow.jsx'
import LocationsCard from './components/LocationsCard.jsx'
import AlertsCard from './components/AlertsCard.jsx'
import ActivityCard from './components/ActivityCard.jsx'
import TopEquipmentCard from './components/TopEquipmentCard.jsx'

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [scope, setScope] = useState('all')
  const [range, setRange] = useState('today')

  return (
    <div className="shell">
      <TopBar />
      <div className="body">
        <Sidebar active={activeNav} onSelect={setActiveNav} />
        <main className="main">
          <PageHead scope={scope} onScopeChange={setScope} />
          <KpiRow />
          <LocationsCard range={range} onRangeChange={setRange} />
          <section className="two-col">
            <AlertsCard />
            <ActivityCard />
          </section>
          <TopEquipmentCard />
        </main>
      </div>
    </div>
  )
}
