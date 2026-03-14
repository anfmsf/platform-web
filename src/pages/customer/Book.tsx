import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { api } from '@/api/client'
import { useAuth } from '@/auth/AuthContext'
import type { CatalogService } from '@/types/api'
import type { Address } from '@/types/api'

export function Book() {
  const [searchParams] = useSearchParams()
  const serviceId = searchParams.get('serviceId')
  const navigate = useNavigate()
  const { user } = useAuth()
  const [service, setService] = useState<CatalogService | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [addressId, setAddressId] = useState('')
  const [scheduledAt, setScheduledAt] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!serviceId) {
      navigate('/')
      return
    }
    Promise.all([
      api.get<CatalogService>(`/catalog/services/${serviceId}`),
      api.get<Address[] | { content?: Address[] }>('/users/me/addresses').catch(() => []),
    ])
      .then(([svc, rawAddrs]) => {
        setService(svc)
        const addrs = Array.isArray(rawAddrs) ? rawAddrs : (rawAddrs as { content?: Address[] }).content || []
        setAddresses(addrs)
        if (addrs.length > 0) setAddressId(addrs[0].id)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [serviceId, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!serviceId || !addressId || !scheduledAt) {
      setError('Please select address and date/time')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await api.post('/bookings', {
        serviceId,
        addressId,
        scheduledAt: new Date(scheduledAt).toISOString(),
        notes: '',
      })
      navigate('/bookings')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Booking failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || !service) return <p className="text-gray-500">Loading...</p>

  const minDate = new Date().toISOString().slice(0, 16)

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Book: {service.name}</h1>
      <div className="card mb-4">
        <p className="text-gray-600">{service.currency} {service.basePrice}</p>
        {service.estimatedMins && <p className="text-sm text-gray-500">{service.estimatedMins} min</p>}
      </div>
      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <select
            value={addressId}
            onChange={(e) => setAddressId(e.target.value)}
            className="input-field"
            required
          >
            <option value="">Select address</option>
            {addresses.map((a) => (
              <option key={a.id} value={a.id}>
                {a.line1}, {a.city} - {a.pincode}
              </option>
            ))}
          </select>
          {addresses.length === 0 && (
            <p className="text-sm text-amber-600 mt-1">
              <a href="/profile" className="underline">Add an address</a> in Profile first.
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date & time</label>
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            min={minDate}
            className="input-field"
            required
          />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={submitting || addresses.length === 0}>
          {submitting ? 'Booking...' : 'Confirm booking'}
        </button>
      </form>
    </div>
  )
}
