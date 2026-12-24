import { useState } from 'react'

const empty = { name: '', location: '', phone: '', photo: '' }

export default function AddContactForm({ onSave }) {
  const [form, setForm] = useState(empty)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const contact = Object.fromEntries(
      Object.entries(form).map(([field, value]) => [field, value.trim()]),
    )
    if (!contact.name || !contact.location || !contact.phone) {
      setError('Please fill in name, location and phone.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await onSave(contact)
    } catch (err) {
      setError(`Could not save: ${err.message}`)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Name<input name="name" value={form.name} onChange={change} required /></label>
      <label>Location<input name="location" value={form.location} onChange={change} placeholder="City/State" required /></label>
      <label>Phone<input name="phone" type="tel" value={form.phone} onChange={change} required /></label>
      <label>Photo URL (optional)<input name="photo" type="url" value={form.photo} onChange={change} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn primary" disabled={saving}>{saving ? 'Saving...' : 'Save Contact'}</button>
    </form>
  )
}
