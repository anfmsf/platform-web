import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import { useConfig } from '@/config/ConfigContext'
import type { ProviderProfile as ProviderProfileType } from '@/types/api'
import type { AvailabilitySlot, ServiceArea } from '@/types/api'
import type { Category } from '@/types/api'

export function ProviderProfile() {
  const { getServiceLabel } = useConfig()
  const [profile, setProfile] = useState<ProviderProfileType | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [myCategoryIds, setMyCategoryIds] = useState<string[]>([])
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([])
  const [serviceAreas, setServiceAreas] = useState<ServiceArea[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [edit, setEdit] = useState({ businessName: '', firstName: '', lastName: '', phone: '', email: '' })

  useEffect(() => {
    Promise.all([
      api.get<ProviderProfileType>('/providers/me'),
      api.get<Category[]>('/catalog/categories'),
      api.get<AvailabilitySlot[]>('/providers/me/availability'),
      api.get<ServiceArea[]>('/providers/me/service-areas'),
      api.get<string[]>('/providers/me/categories'),
    ])
      .then(([p, cats, avail, areas, myIds]) => {
        setProfile(p)
        setEdit({
          businessName: p.businessName || '',
          firstName: p.firstName,
          lastName: p.lastName || '',
          phone: p.phone,
          email: p.email || '',
        })
        setCategories(cats || [])
        setMyCategoryIds(myIds || [])
        setAvailability(avail || [])
        setServiceAreas(areas || [])
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const updated = await api.put<ProviderProfileType>('/providers/me', edit)
      setProfile(updated)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveAvailability = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const slots = availability.map((s) => ({
        dayOfWeek: s.dayOfWeek,
        startTime: s.startTime,
        endTime: s.endTime,
      }))
      await api.put('/providers/me/availability', slots)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const addSlot = () => {
    setAvailability((prev) => [...prev, { dayOfWeek: 1, startTime: '09:00', endTime: '18:00' }])
  }

  const handleSaveAreas = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/providers/me/service-areas', serviceAreas.map((a) => ({ pincode: a.pincode, city: a.city })))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const addArea = () => {
    setServiceAreas((prev) => [...prev, { pincode: '', city: '' }])
  }

  const handleSaveCategories = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/providers/me/categories', myCategoryIds)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const toggleCategory = (id: string) => {
    setMyCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  if (loading) return <p className="text-gray-500">Loading...</p>

  const dayNames: Record<number, string> = { 1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat', 7: 'Sun' }

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold text-gray-800 mb-6">Provider profile</h1>
      {error && <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

      <section className="card mb-6">
        <h2 className="font-medium text-gray-800 mb-3">Business info</h2>
        <form onSubmit={handleSaveProfile} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Business name</label>
            <input value={edit.businessName} onChange={(e) => setEdit((p) => ({ ...p, businessName: e.target.value }))} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">First name</label>
              <input value={edit.firstName} onChange={(e) => setEdit((p) => ({ ...p, firstName: e.target.value }))} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Last name</label>
              <input value={edit.lastName} onChange={(e) => setEdit((p) => ({ ...p, lastName: e.target.value }))} className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Phone</label>
            <input value={edit.phone} onChange={(e) => setEdit((p) => ({ ...p, phone: e.target.value }))} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email</label>
            <input type="email" value={edit.email} onChange={(e) => setEdit((p) => ({ ...p, email: e.target.value }))} className="input-field" />
          </div>
          <p className="text-sm text-gray-500">Status: {profile?.status}</p>
          <button type="submit" className="btn-primary" disabled={saving}>Save profile</button>
        </form>
      </section>

      <section className="card mb-6">
        <h2 className="font-medium text-gray-800 mb-3">Categories I offer</h2>
        <form onSubmit={handleSaveCategories} className="space-y-2">
          {categories.map((c) => (
            <label key={c.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={myCategoryIds.includes(c.id)}
                onChange={() => toggleCategory(c.id)}
              />
              <span>{getServiceLabel(c.code || '') || c.name}</span>
            </label>
          ))}
          <button type="submit" className="btn-secondary text-sm mt-2" disabled={saving}>Save categories</button>
        </form>
      </section>

      <section className="card mb-6">
        <h2 className="font-medium text-gray-800 mb-3">Availability (1=Mon, 7=Sun)</h2>
        <form onSubmit={handleSaveAvailability} className="space-y-2">
          {availability.map((s, i) => (
            <div key={i} className="flex flex-wrap gap-2 items-center">
              <select
                value={s.dayOfWeek}
                onChange={(e) =>
                  setAvailability((prev) => {
                    const next = [...prev]
                    next[i] = { ...next[i], dayOfWeek: Number(e.target.value) }
                    return next
                  })
                }
              >
                {Object.entries(dayNames).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="09:00"
                value={s.startTime}
                onChange={(e) =>
                  setAvailability((prev) => {
                    const next = [...prev]
                    next[i] = { ...next[i], startTime: e.target.value }
                    return next
                  })
                }
                className="w-20 input-field"
              />
              <span>-</span>
              <input
                type="text"
                placeholder="18:00"
                value={s.endTime}
                onChange={(e) =>
                  setAvailability((prev) => {
                    const next = [...prev]
                    next[i] = { ...next[i], endTime: e.target.value }
                    return next
                  })
                }
                className="w-20 input-field"
              />
            </div>
          ))}
          <button type="button" onClick={addSlot} className="btn-secondary text-sm">Add slot</button>
          <button type="submit" className="btn-primary text-sm ml-2" disabled={saving}>Save availability</button>
        </form>
      </section>

      <section className="card">
        <h2 className="font-medium text-gray-800 mb-3">Service areas (pincodes)</h2>
        <form onSubmit={handleSaveAreas} className="space-y-2">
          {serviceAreas.map((a, i) => (
            <div key={i} className="flex gap-2">
              <input
                placeholder="Pincode"
                value={a.pincode}
                onChange={(e) =>
                  setServiceAreas((prev) => {
                    const next = [...prev]
                    next[i] = { ...next[i], pincode: e.target.value }
                    return next
                  })
                }
                className="input-field flex-1"
              />
              <input
                placeholder="City"
                value={a.city || ''}
                onChange={(e) =>
                  setServiceAreas((prev) => {
                    const next = [...prev]
                    next[i] = { ...next[i], city: e.target.value }
                    return next
                  })
                }
                className="input-field flex-1"
              />
            </div>
          ))}
          <button type="button" onClick={addArea} className="btn-secondary text-sm">Add area</button>
          <button type="submit" className="btn-primary text-sm ml-2" disabled={saving}>Save areas</button>
        </form>
      </section>
    </div>
  )
}
