import DashboardAdminPage from './pages/DashboardAdminPage.jsx'
import ComenziPage from './pages/ComenziPage.jsx'
import ComandaNouaPage from './pages/ComandaNouaPage.jsx'
import StocPage from './pages/StocPage.jsx'
import MonitoriPage from './pages/MonitoriPage.jsx'
import ClientiPage from './pages/ClientiPage.jsx'
import LocatiiAdminPage from './pages/LocatiiAdminPage.jsx'
import OperatoriAdminPage from './pages/OperatoriAdminPage.jsx'
import RapoarteAdminPage from './pages/RapoarteAdminPage.jsx'
import StocConsolidatAdminPage from './pages/StocConsolidatAdminPage.jsx'
import { useRoute } from './hooks/useRoute.js'

const DEFAULT_ROUTE = 'comenzi'

const ROUTES = {
  'dashboard-admin': DashboardAdminPage,
  comenzi: ComenziPage,
  'comanda-noua': ComandaNouaPage,
  stoc: StocPage,
  monitori: MonitoriPage,
  clienti: ClientiPage,
  'locatii-admin': LocatiiAdminPage,
  'operatori-admin': OperatoriAdminPage,
  'rapoarte-admin': RapoarteAdminPage,
  'stoc-consolidat-admin': StocConsolidatAdminPage,
}

export default function App() {
  const route = useRoute(DEFAULT_ROUTE)
  const Page = ROUTES[route] ?? ROUTES[DEFAULT_ROUTE]
  return <Page />
}
