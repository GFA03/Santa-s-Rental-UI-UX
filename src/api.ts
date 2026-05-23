import clientsData from './mock/clients.json'
import equipmentData from './mock/equipment.json'
import monitorsData from './mock/monitors.json'
import locationsData from './mock/locations.json'
import ordersData from './mock/orders.json'
import dashboardData from './mock/dashboard.json'

// ---------------------------------------------------------------
// Types
// ---------------------------------------------------------------

export type Client = {
  id: string
  name: string
  cnp: string
  phone: string
}

export type EquipmentState = 'available' | 'reserved' | 'unavailable' | 'maintenance'

export type Equipment = {
  code: string
  name: string
  category: string
  size: string
  state: EquipmentState
  locationId: string
  dailyPrice: number
}

export type Monitor = {
  id: string
  name: string
  specialty: string
  hourlyRate: number
  locationId: string
  busySlots: Record<string, string[]>
}

export type LocationStatus = 'open' | 'closed'

export type Location = {
  id: string
  name: string
  status: LocationStatus
}

export type OrderStatus = 'active' | 'completed' | 'canceled' | 'overdue'

export type Order = {
  id: string
  code: string
  createdAt: string
  clientId: string
  locationId: string
  itemCodes: string[]
  monitorId: string | null
  monitorSlot: { date: string; time: string } | null
  rentStart: string
  rentEnd: string
  subtotal: number
  deposit: number
  total: number
  status: OrderStatus
}

export type OrderWithDetails = Order & {
  client: Client | null
  location: Location | null
  items: Equipment[]
  monitor: Monitor | null
}

export type DashboardRange = 'today' | 'week' | 'month'

export type DashboardKpi = {
  label: string
  value: string
  valueMono?: boolean
  delta: string | null
  deltaKind?: 'up' | 'down'
}

export type DashboardLocationRow = {
  id: string
  name: string
  orders: number
  revenue: string
  stock: number
  stockKind?: 'low' | 'empty'
  monitors: string
  status: 'ok' | 'closed'
}

export type DashboardAlert = {
  id: string
  kind: 'warn' | 'bad' | 'info'
  icon: string
  time: string
  html: string
}

export type DashboardActivity = {
  id: string
  time: string
  loc: string
  html: string
}

export type DashboardTopItem = {
  name: string
  pct: number
  count: string
}

export type DashboardData = {
  subtitle: string
  scope: string
  kpis: DashboardKpi[]
  locations: DashboardLocationRow[]
  alerts: DashboardAlert[]
  activity: DashboardActivity[]
  topEquipment: DashboardTopItem[]
}

export type OrderInput = {
  clientId: string
  locationId: string
  itemCodes: string[]
  monitorId: string | null
  monitorSlot: { date: string; time: string } | null
  rentStart: string
  rentEnd: string
  depositOn: boolean
}

export type SlotInfo = {
  time: string
  state: 'free' | 'busy' | 'past'
}

// ---------------------------------------------------------------
// In-memory store
// ---------------------------------------------------------------

let _clients: Client[] = (clientsData as Client[]).slice()
let _orders: Order[] = (ordersData as Order[]).slice()
const _equipment: Equipment[] = (equipmentData as Equipment[]).slice()
const _monitors: Monitor[] = (monitorsData as Monitor[]).slice()
const _locations: Location[] = (locationsData as Location[]).slice()

const SLOT_HOURS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']
const DEFAULT_DEPOSIT = 200

const delay = (ms = 120) => new Promise<void>((r) => setTimeout(r, ms))

function nextId(prefix: string): string {
  return prefix + Math.random().toString(36).slice(2, 9)
}

function decorate(order: Order): OrderWithDetails {
  return {
    ...order,
    client: _clients.find((c) => c.id === order.clientId) ?? null,
    location: _locations.find((l) => l.id === order.locationId) ?? null,
    items: order.itemCodes
      .map((code) => _equipment.find((e) => e.code === code))
      .filter((e): e is Equipment => Boolean(e)),
    monitor: order.monitorId
      ? _monitors.find((m) => m.id === order.monitorId) ?? null
      : null,
  }
}

function diffDays(startIso: string, endIso: string): number {
  const start = new Date(startIso).getTime()
  const end = new Date(endIso).getTime()
  if (!isFinite(start) || !isFinite(end) || end <= start) return 1
  return Math.max(1, Math.ceil((end - start) / (24 * 3600 * 1000)))
}

// ---------------------------------------------------------------
// API
// ---------------------------------------------------------------

export const api = {
  // ----- dashboard -----
  async getDashboard(
    { range = 'today', scope = 'all' }: { range?: DashboardRange; scope?: string } = {},
  ): Promise<DashboardData> {
    await delay()
    const bucket = (dashboardData as Record<DashboardRange, Omit<DashboardData, 'scope'>>)[range]
    const data: DashboardData = { ...bucket, scope }
    if (scope !== 'all') {
      data.locations = bucket.locations.filter((l) => l.id === scope)
    }
    return data
  },

  // ----- clients -----
  async searchClients(query: string): Promise<Client[]> {
    await delay(80)
    const q = query.trim().toLowerCase()
    if (!q) return _clients.slice(0, 6)
    return _clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.cnp.includes(q) ||
        c.phone.replace(/\s/g, '').includes(q.replace(/\s/g, '')),
    )
  },

  async getClient(id: string): Promise<Client | null> {
    await delay(40)
    return _clients.find((c) => c.id === id) ?? null
  },

  async createClient(input: Omit<Client, 'id'>): Promise<Client> {
    await delay()
    const trimmed = input.name.trim()
    if (!trimmed) throw new Error('Numele clientului este obligatoriu')
    const created: Client = {
      id: nextId('c'),
      name: trimmed,
      cnp: input.cnp.trim(),
      phone: input.phone.trim(),
    }
    _clients = [created, ..._clients]
    return created
  },

  // ----- equipment -----
  async getEquipment(filter?: {
    category?: string
    size?: string
    state?: EquipmentState | 'all'
    locationId?: string
  }): Promise<Equipment[]> {
    await delay()
    return _equipment.filter((e) => {
      if (filter?.category && e.category !== filter.category) return false
      if (filter?.size && e.size !== filter.size) return false
      if (filter?.state && filter.state !== 'all' && e.state !== filter.state) return false
      if (filter?.locationId && e.locationId !== filter.locationId) return false
      return true
    })
  },

  async getCategories(): Promise<string[]> {
    await delay(40)
    return Array.from(new Set(_equipment.map((e) => e.category)))
  },

  async getSizes(category?: string): Promise<string[]> {
    await delay(40)
    const pool = category
      ? _equipment.filter((e) => e.category === category)
      : _equipment
    return Array.from(new Set(pool.map((e) => e.size)))
  },

  // ----- monitors -----
  async getMonitors(locationId?: string): Promise<Monitor[]> {
    await delay()
    if (locationId) return _monitors.filter((m) => m.locationId === locationId)
    return _monitors.slice()
  },

  async getMonitor(id: string): Promise<Monitor | null> {
    await delay(40)
    return _monitors.find((m) => m.id === id) ?? null
  },

  async getMonitorSlots(monitorId: string, dateIso: string): Promise<SlotInfo[]> {
    await delay(60)
    const monitor = _monitors.find((m) => m.id === monitorId)
    if (!monitor) return []
    const date = dateIso.slice(0, 10)
    const busy = new Set(monitor.busySlots[date] ?? [])
    const todayIso = new Date().toISOString().slice(0, 10)
    const isToday = date === todayIso
    const now = new Date()
    return SLOT_HOURS.map((time): SlotInfo => {
      if (busy.has(time)) return { time, state: 'busy' }
      if (isToday) {
        const [hh, mm] = time.split(':').map(Number)
        const slotDate = new Date()
        slotDate.setHours(hh, mm, 0, 0)
        if (slotDate < now) return { time, state: 'past' }
      }
      return { time, state: 'free' }
    })
  },

  // ----- locations -----
  async getLocations(): Promise<Location[]> {
    await delay()
    return _locations.slice()
  },

  // ----- orders -----
  async getOrders(filter?: {
    query?: string
    status?: OrderStatus | 'all'
    locationId?: string
    from?: string
    to?: string
  }): Promise<OrderWithDetails[]> {
    await delay()
    let result = _orders.slice()
    if (filter?.locationId) result = result.filter((o) => o.locationId === filter.locationId)
    if (filter?.status && filter.status !== 'all') result = result.filter((o) => o.status === filter.status)
    if (filter?.from) result = result.filter((o) => o.createdAt >= filter.from!)
    if (filter?.to) result = result.filter((o) => o.createdAt <= filter.to!)
    if (filter?.query) {
      const q = filter.query.toLowerCase()
      const matchingClients = new Set(
        _clients.filter((c) => c.name.toLowerCase().includes(q)).map((c) => c.id),
      )
      result = result.filter(
        (o) => o.code.toLowerCase().includes(q) || matchingClients.has(o.clientId),
      )
    }
    result.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return result.map(decorate)
  },

  async getOrderStats(): Promise<Record<OrderStatus | 'total', number>> {
    await delay(40)
    const counts: Record<OrderStatus | 'total', number> = {
      active: 0,
      completed: 0,
      canceled: 0,
      overdue: 0,
      total: 0,
    }
    for (const o of _orders) {
      counts[o.status] += 1
      counts.total += 1
    }
    return counts
  },

  async createOrder(input: OrderInput): Promise<OrderWithDetails> {
    await delay()
    if (!input.clientId) throw new Error('Lipsește clientul')
    if (input.itemCodes.length === 0 && !input.monitorId) {
      throw new Error('Adăugați cel puțin un echipament sau un monitor')
    }
    const items = input.itemCodes
      .map((code) => _equipment.find((e) => e.code === code))
      .filter((e): e is Equipment => Boolean(e))

    const days = diffDays(input.rentStart, input.rentEnd)
    const itemSubtotal = items.reduce((s, e) => s + e.dailyPrice * days, 0)
    let monitorPrice = 0
    if (input.monitorId && input.monitorSlot) {
      const m = _monitors.find((x) => x.id === input.monitorId)
      if (m) monitorPrice = m.hourlyRate
    }
    const subtotal = itemSubtotal + monitorPrice
    const deposit = input.depositOn && items.length > 0 ? DEFAULT_DEPOSIT : 0
    const total = subtotal + deposit
    const code = '#' + (1285 + _orders.length).toString()

    const order: Order = {
      id: nextId('o'),
      code,
      createdAt: new Date().toISOString(),
      clientId: input.clientId,
      locationId: input.locationId,
      itemCodes: input.itemCodes,
      monitorId: input.monitorId,
      monitorSlot: input.monitorSlot,
      rentStart: input.rentStart,
      rentEnd: input.rentEnd,
      subtotal,
      deposit,
      total,
      status: 'active',
    }
    _orders = [order, ..._orders]
    return decorate(order)
  },

  // ----- price preview (used by Comanda noua summary) -----
  computePreview(input: {
    itemCodes: string[]
    monitorId: string | null
    rentStart: string
    rentEnd: string
    depositOn: boolean
  }): {
    days: number
    itemSubtotal: number
    monitorPrice: number
    subtotal: number
    deposit: number
    total: number
    itemLines: { code: string; name: string; line: number }[]
  } {
    const items = input.itemCodes
      .map((c) => _equipment.find((e) => e.code === c))
      .filter((e): e is Equipment => Boolean(e))
    const days = diffDays(input.rentStart, input.rentEnd)
    const itemLines = items.map((e) => ({
      code: e.code,
      name: e.name,
      line: e.dailyPrice * days,
    }))
    const itemSubtotal = itemLines.reduce((s, l) => s + l.line, 0)
    let monitorPrice = 0
    if (input.monitorId) {
      const m = _monitors.find((x) => x.id === input.monitorId)
      if (m) monitorPrice = m.hourlyRate
    }
    const subtotal = itemSubtotal + monitorPrice
    const deposit = input.depositOn && itemLines.length > 0 ? DEFAULT_DEPOSIT : 0
    return {
      days,
      itemSubtotal,
      monitorPrice,
      subtotal,
      deposit,
      total: subtotal + deposit,
      itemLines,
    }
  },
}
