import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import type { PageResponse } from '@/types/api'
import type { Booking } from '@/types/api'

export function Bookings() {
  const [data, setData] = useState<PageResponse<Booking> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get<PageResponse<Booking>>('/bookings?page=0&size=50')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-gray-500">Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const list = data?.content ?? []

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-800 mb-4">My Bookings</h1>
      {list.length === 0 ? (
        <p className="text-gray-500">No bookings yet.</p>
      ) : (
        <ul className="space-y-3">
          {list.map((b) => (
            <li key={b.id} className="card flex justify-between items-center">
              <div>
                <span className="font-medium text-gray-800">Booking #{b.id.slice(0, 8)}</span>
                <span className="ml-2 text-sm text-gray-500">{b.status}</span>
                <p className="text-sm text-gray-600">
                  {b.currency} {b.totalAmount} · {new Date(b.scheduledAt).toLocaleString()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
