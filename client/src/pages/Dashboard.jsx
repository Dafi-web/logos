import { useEffect, useState } from 'react'
import axios from 'axios'

axios.defaults.withCredentials = true

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    axios
      .get('/api/auth/me')
      .then((res) => {
        if (!mounted) return
        setUser(res.data.user)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.response?.data?.error || 'Not authenticated')
      })
    return () => {
      mounted = false
    }
  }, [])

  async function logout() {
    await axios.post('/api/auth/logout')
    setUser(null)
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Dashboard</h2>
      {user ? (
        <div>
          <p>Welcome, {user.name} ({user.email})</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <p>{error || 'Loading...'}</p>
      )}
    </div>
  )
}
