import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import ClientSearch from '../components/ClientSearch.jsx'
import EquipmentCard from '../components/EquipmentCard.jsx'
import MonitorCard from '../components/MonitorCard.jsx'
import SummaryPanel from '../components/SummaryPanel.jsx'
import Modal from '../components/Modal.jsx'
import Toast from '../components/Toast.jsx'
import NewClientForm from '../components/NewClientForm.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { navigate } from '../hooks/useRoute'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2', route: 'dashboard-admin' },
  { id: 'comenzi', label: 'Comenzi', icon: 'bi-receipt', route: 'comenzi' },
  { id: 'stoc', label: 'Stoc', icon: 'bi-box-seam' },
  { id: 'monitori', label: 'Monitori', icon: 'bi-calendar3' },
  { id: 'clienti', label: 'Clienți', icon: 'bi-people' },
]

const CURRENT_LOCATION_ID = 'loc1' // Predeal (gestionar's location)

function defaultRentStart() {
  const d = new Date()
  d.setHours(9, 0, 0, 0)
  return toLocalInput(d)
}
function defaultRentEnd() {
  const d = new Date()
  d.setHours(18, 0, 0, 0)
  return toLocalInput(d)
}
function toLocalInput(d) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}
function todayIso() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export default function ComandaNouaPage() {
  const [client, setClient] = useState(null)
  const [selected, setSelected] = useState([])
  const [rentStart, setRentStart] = useState(defaultRentStart)
  const [rentEnd, setRentEnd] = useState(defaultRentEnd)
  const [monitorId, setMonitorId] = useState(null)
  const [monitorDate, setMonitorDate] = useState(todayIso)
  const [monitorSlot, setMonitorSlot] = useState(null)
  const [forName, setForName] = useState('')
  const [depositOn, setDepositOn] = useState(true)
  const [showNewClient, setShowNewClient] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  const { data: monitors } = useApi(() => api.getMonitors(), [])
  const monitor = useMemo(
    () => monitors?.find((m) => m.id === monitorId) ?? null,
    [monitors, monitorId],
  )

  const preview = useMemo(
    () =>
      api.computePreview({
        itemCodes: selected,
        monitorId,
        rentStart,
        rentEnd,
        depositOn,
      }),
    [selected, monitorId, rentStart, rentEnd, depositOn],
  )

  const toggleItem = (code) =>
    setSelected((cur) => (cur.includes(code) ? cur.filter((c) => c !== code) : [...cur, code]))

  const canSubmit = Boolean(
    client && (selected.length > 0 || (monitorId && monitorSlot)),
  )

  async function handleSubmit() {
    if (!canSubmit) return
    setSubmitting(true)
    try {
      const order = await api.createOrder({
        clientId: client.id,
        locationId: CURRENT_LOCATION_ID,
        itemCodes: selected,
        monitorId: monitorId,
        monitorSlot: monitorId && monitorSlot ? { date: monitorDate, time: monitorSlot } : null,
        rentStart: new Date(rentStart).toISOString(),
        rentEnd: new Date(rentEnd).toISOString(),
        depositOn,
      })
      setToast({
        kind: 'success',
        message: `Comanda ${order.code} a fost creată — ${order.total} lei.`,
      })
      setTimeout(() => navigate('comenzi'), 700)
    } catch (err) {
      setToast({ kind: 'error', message: err.message || 'Eroare la salvarea comenzii' })
      setSubmitting(false)
    }
  }

  function handleSaveDraft() {
    setToast({
      kind: 'info',
      message: 'Draft salvat local (demo). Continuă editarea oricând.',
    })
  }

  return (
    <div className="shell">
      <TopBar
        location="Predeal"
        userName="Maria P."
        userRole="Gestionar"
        avatarText="MP"
        avatarTone="ok"
      />
      <div className="body with-summary">
        <Sidebar items={NAV} active="comenzi" />

        <main className="main">
          <div className="breadcrumb">
            <a className="crumb-link" onClick={() => navigate('comenzi')} role="link" tabIndex={0}>
              Comenzi
            </a>
            <i className="bi bi-chevron-right"></i>
            <span className="crumb-current">Comandă nouă</span>
          </div>
          <h1 className="page-title">Comandă nouă</h1>

          <ClientSearch
            selected={client}
            onSelect={setClient}
            onNewClient={() => setShowNewClient(true)}
          />

          <EquipmentCard
            selected={selected}
            onToggle={toggleItem}
            rentStart={rentStart}
            rentEnd={rentEnd}
            onRentStartChange={setRentStart}
            onRentEndChange={setRentEnd}
          />

          <MonitorCard
            monitorId={monitorId}
            onMonitorChange={(id) => {
              setMonitorId(id)
              setMonitorSlot(null)
            }}
            forName={forName}
            onForNameChange={setForName}
            date={monitorDate}
            onDateChange={setMonitorDate}
            selectedSlot={monitorSlot}
            onSelectSlot={setMonitorSlot}
          />
        </main>

        <SummaryPanel
          client={client}
          preview={preview}
          monitor={monitor}
          monitorSlot={monitorId && monitorSlot ? { date: monitorDate, time: monitorSlot } : null}
          depositOn={depositOn}
          onDepositToggle={() => setDepositOn((v) => !v)}
          canSubmit={canSubmit}
          submitting={submitting}
          onSubmit={handleSubmit}
          onSaveDraft={handleSaveDraft}
        />
      </div>

      <Modal
        open={showNewClient}
        onClose={() => setShowNewClient(false)}
        title="Adaugă client nou"
      >
        <NewClientForm
          onCreated={(c) => {
            setClient(c)
            setShowNewClient(false)
            setToast({ kind: 'success', message: `Client adăugat: ${c.name}` })
          }}
          onCancel={() => setShowNewClient(false)}
        />
      </Modal>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
