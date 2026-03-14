import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import type { PageResponse } from '@/types/api'
import type { Booking } from '@/types/api'

export function AdminBookings() {
  const [data, setData] = useState<PageResponse<Booking> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get<PageResponse<Booking>>('/admin/bookings?page=0&size=50')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-gray-500">Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const list = data?.content ?? []

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-800 mb-4">All bookings</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">ID</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2 pr-4">Amount</th>
              <th className="py-2">Scheduled</th>
            </tr>
          </thead>
          <tbody>
            {list.map((b) => (
              <tr key={b.id} className="border-b">
                <td className="py-2 pr-4 font-mono text-xs">{b.id.slice(0, 8)}</td>
                <td className="py-2 pr-4">{b.status}</td>
                <td className="py-2 pr-4">{b.currency} {b.totalAmount}</td>
                <td className="py-2">{new Date(b.scheduledAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {list.length === 0 && <p className="text-gray-500 mt-4">No bookings.</p>}
    </div>
  )
}
