import DashboardAdminPage from './pages/DashboardAdminPage.jsx'
import ComenziPage from './pages/ComenziPage.jsx'
import ComandaNouaPage from './pages/ComandaNouaPage.jsx'
import { useRoute } from './hooks/useRoute.js'

const DEFAULT_ROUTE = 'comenzi'

const ROUTES = {
  'dashboard-admin': DashboardAdminPage,
  comenzi: ComenziPage,
  'comanda-noua': ComandaNouaPage,
}

export default function App() {
  const route = useRoute(DEFAULT_ROUTE)
  const Page = ROUTES[route] ?? ROUTES[DEFAULT_ROUTE]
  return <Page />
}
