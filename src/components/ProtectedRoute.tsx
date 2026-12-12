import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="container-industrial py-24 text-center text-muted-foreground">
        Verificando sua sessão…
      </div>
    )
  }
  if (!user) {
    const returnTo = `${location.pathname}${location.search}`
    return <Navigate to={`/entrar?returnTo=${encodeURIComponent(returnTo)}`} replace />
  }
  return <Outlet />
}
