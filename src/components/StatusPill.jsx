const ORDER_STATUS_MAP = {
  active: { className: 'pill-ok', label: 'Activă' },
  completed: { className: 'pill-mute', label: 'Finalizată' },
  canceled: { className: 'pill-bad', label: 'Anulată' },
  overdue: { className: 'pill-warn', label: 'Întârziată' },
}

const EQUIPMENT_STATUS_MAP = {
  available: { className: 'pill-ok', label: 'Disponibil' },
  reserved: { className: 'pill-warn', label: 'Rezervat' },
  unavailable: { className: 'pill-bad', label: 'Indisponibil' },
  maintenance: { className: 'pill-mute', label: 'Mentenanță' },
}

export function OrderStatusPill({ status }) {
  const info = ORDER_STATUS_MAP[status] || { className: 'pill-mute', label: status }
  return <span className={`pill ${info.className}`}>{info.label}</span>
}

export function EquipmentStatusPill({ state, override }) {
  const info = EQUIPMENT_STATUS_MAP[state] || { className: 'pill-mute', label: state }
  return <span className={`pill ${info.className}`}>{override ?? info.label}</span>
}
