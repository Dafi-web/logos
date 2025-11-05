import { useState } from 'react'
import axios from 'axios'

axios.defaults.withCredentials = true

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setMessage('')
    try {
      await axios.post('/api/auth/register', form)
      setMessage('Registered! You can go to Dashboard.')
    } catch (err) {
      setMessage(err.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Register</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Create account</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  )
}
