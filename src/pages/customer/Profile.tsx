import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import type { UserProfile } from '@/types/api'
import type { Address } from '@/types/api'

export function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [edit, setEdit] = useState({ firstName: '', lastName: '', phone: '' })
  const [newAddress, setNewAddress] = useState({ type: 'HOME', line1: '', line2: '', city: '', state: '', pincode: '', isDefault: false })

  useEffect(() => {
    Promise.all([
      api.get<UserProfile>('/users/me').catch(() => null),
      api.get<Address[] | { content: Address[] }>('/users/me/addresses').then((r) => (Array.isArray(r) ? r : (r as { content: Address[] }).content || [])).catch(() => []),
    ])
      .then(([p, a]) => {
        setProfile(p || null)
        setEdit(p ? { firstName: p.firstName, lastName: p.lastName || '', phone: p.phone } : { firstName: '', lastName: '', phone: '' })
        setAddresses(Array.isArray(a) ? a : [])
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/users/me', edit)
      setProfile((prev) => prev ? { ...prev, ...edit } : null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const added = await api.post<Address>('/users/me/addresses', newAddress)
      setAddresses((prev) => [...prev, added])
      setNewAddress({ type: 'HOME', line1: '', line2: '', city: '', state: '', pincode: '', isDefault: false })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Add address failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-gray-500">Loading...</p>

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold text-gray-800 mb-6">Profile</h1>
      {error && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

      <section className="card mb-6">
        <h2 className="font-medium text-gray-800 mb-3">Personal info</h2>
        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">First name</label>
            <input
              value={edit.firstName}
              onChange={(e) => setEdit((p) => ({ ...p, firstName: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Last name</label>
            <input
              value={edit.lastName}
              onChange={(e) => setEdit((p) => ({ ...p, lastName: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Phone</label>
            <input
              value={edit.phone}
              onChange={(e) => setEdit((p) => ({ ...p, phone: e.target.value }))}
              className="input-field"
            />
          </div>
          <button type="submit" className="btn-primary" disabled={saving}>Save</button>
        </form>
      </section>

      <section className="card">
        <h2 className="font-medium text-gray-800 mb-3">Addresses</h2>
        <ul className="space-y-2 mb-4">
          {addresses.map((a) => (
            <li key={a.id} className="text-sm text-gray-700">
              {a.line1}{a.line2 ? `, ${a.line2}` : ''}, {a.city} {a.state ? `, ${a.state}` : ''} - {a.pincode}
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddAddress} className="space-y-2">
          <input
            placeholder="Line 1"
            value={newAddress.line1}
            onChange={(e) => setNewAddress((p) => ({ ...p, line1: e.target.value }))}
            className="input-field"
            required
          />
          <input
            placeholder="Line 2"
            value={newAddress.line2}
            onChange={(e) => setNewAddress((p) => ({ ...p, line2: e.target.value }))}
            className="input-field"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              placeholder="City"
              value={newAddress.city}
              onChange={(e) => setNewAddress((p) => ({ ...p, city: e.target.value }))}
              className="input-field"
              required
            />
            <input
              placeholder="Pincode"
              value={newAddress.pincode}
              onChange={(e) => setNewAddress((p) => ({ ...p, pincode: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="btn-secondary text-sm" disabled={saving}>Add address</button>
        </form>
      </section>
    </div>
  )
}
