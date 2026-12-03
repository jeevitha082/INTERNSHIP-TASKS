import { useEffect, useState } from 'react'
import AuthScreen from './components/AuthScreen'
import Dashboard from './components/Dashboard'
import { authApi } from './services/auth'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [logoutError, setLogoutError] = useState('')

  useEffect(() => {
    authApi.me()
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch(() => setUser(null))
      .finally(() => setCheckingSession(false))
  }, [])

  async function handleLogin(details) {
    const result = await authApi.login(details)
    setUser(result.user)
  }

  async function handleRegister(details) {
    await authApi.register(details)
  }

  async function handleLogout() {
    setLogoutError('')
    try {
      await authApi.logout()
      setUser(null)
    } catch (error) {
      setLogoutError(error.message)
    }
  }

  if (checkingSession) {
    return <main className="loading-screen"><span className="loading-mark">n.</span><span>Opening your workspace…</span></main>
  }

  if (!user) {
    return <><AuthScreen onLogin={handleLogin} onRegister={handleRegister} />{logoutError && <p className="logout-error" role="alert">{logoutError}</p>}</>
  }

  return <><Dashboard user={user} onLogout={handleLogout} />{logoutError && <p className="logout-error" role="alert">{logoutError}</p>}</>
}

export default App
