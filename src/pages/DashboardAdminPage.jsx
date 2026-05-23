import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import PageHead from '../components/PageHead.jsx'
import KpiRow from '../components/KpiRow.jsx'
import LocationsCard from '../components/LocationsCard.jsx'
import AlertsCard from '../components/AlertsCard.jsx'
import ActivityCard from '../components/ActivityCard.jsx'
import TopEquipmentCard from '../components/TopEquipmentCard.jsx'
import Spinner from '../components/Spinner.jsx'
import Toast from '../components/Toast.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2', route: 'dashboard-admin' },
  { id: 'comenzi', label: 'Comenzi', icon: 'bi-receipt', route: 'comenzi' },
  { id: 'locatii', label: 'Locații', icon: 'bi-geo-alt' },
  { id: 'operatori', label: 'Operatori', icon: 'bi-people' },
  { id: 'rapoarte', label: 'Rapoarte', icon: 'bi-bar-chart' },
  { id: 'stoc', label: 'Stoc consolidat', icon: 'bi-box-seam' },
]

export default function DashboardAdminPage() {
  const [scope, setScope] = useState('all')
  const [range, setRange] = useState('today')
  const [dismissed, setDismissed] = useState(() => new Set())
  const [toast, setToast] = useState(null)

  const { data: locations } = useApi(() => api.getLocations(), [])
  const { data, loading } = useApi(
    () => api.getDashboard({ range, scope }),
    [range, scope],
  )

  const alerts = useMemo(
    () => (data?.alerts ?? []).filter((a) => !dismissed.has(a.id)),
    [data, dismissed],
  )

  const dismissAlert = (id) =>
    setDismissed((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })

  const generateReport = () => {
    if (!data) return
    const payload = {
      generatedAt: new Date().toISOString(),
      range,
      scope,
      kpis: data.kpis,
      locations: data.locations,
      topEquipment: data.topEquipment,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    const stamp = new Date().toISOString().slice(0, 10)
    a.download = `raport-${range}-${stamp}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setToast({ kind: 'success', message: 'Raportul a fost descărcat.' })
  }

  return (
    <div className="shell">
      <TopBar
        location={
          scope === 'all'
            ? 'Toate locațiile'
            : locations?.find((l) => l.id === scope)?.name ?? '—'
        }
        userName="Andrei T."
        userRole="Administrator"
        avatarText="AT"
        avatarTone="info"
      />
      <div className="body">
        <Sidebar items={NAV} active="dashboard" />
        <main className="main">
          <PageHead
            subtitle={data?.subtitle}
            scope={scope}
            onScopeChange={setScope}
            locations={locations ?? []}
            onGenerateReport={generateReport}
          />

          {loading && !data ? (
            <Spinner label="Se încarcă dashboard-ul..." />
          ) : data ? (
            <>
              <KpiRow kpis={data.kpis} />
              <LocationsCard
                rows={data.locations}
                range={range}
                onRangeChange={setRange}
                onSelectLocation={(id) => setScope(id)}
              />
              <section className="two-col">
                <AlertsCard alerts={alerts} onDismiss={dismissAlert} />
                <ActivityCard entries={data.activity} />
              </section>
              <TopEquipmentCard items={data.topEquipment} />
            </>
          ) : null}
        </main>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
