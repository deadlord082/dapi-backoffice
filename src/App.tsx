import { useEffect, useState } from 'react'
import { ApiError, apiRequest, getStoredAccessToken, login, logout, type BackofficeUser } from './lib/api'
import { DashboardPage } from './pages/DashboardPage'
import { LoadingPage } from './pages/LoadingPage'
import { LoginPage } from './pages/LoginPage'
import './App.scss'

function App() {
  const [user, setUser] = useState<BackofficeUser | null>(null)
  const [isCheckingSession, setIsCheckingSession] = useState(
    () => Boolean(getStoredAccessToken()),
  )
  const [sessionError, setSessionError] = useState('')

  useEffect(() => {
    let active = true
    const token = getStoredAccessToken()

    if (!token) return

    apiRequest<BackofficeUser>('/auth/backoffice/me')
      .then((authenticatedUser) => {
        if (active) setUser(authenticatedUser)
      })
      .catch((requestError: unknown) => {
        if (!active) return
        setSessionError(
          requestError instanceof ApiError && requestError.status === 401
            ? 'Votre session a expiré. Veuillez vous reconnecter.'
            : requestError instanceof ApiError
              ? requestError.message
              : 'Impossible de vérifier votre session. Réessayez.',
        )
      })
      .finally(() => {
        if (active) setIsCheckingSession(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function handleLogin(email: string, password: string) {
    const authenticatedUser = await login(email.trim(), password)
    setUser(authenticatedUser)
  }

  function handleLogout() {
    logout()
    setUser(null)
    setSessionError('')
  }

  if (isCheckingSession) return <LoadingPage />

  if (!user) {
    return <LoginPage onLogin={handleLogin} initialError={sessionError} />
  }

  return <DashboardPage user={user} onLogout={handleLogout} />
}

export default App
