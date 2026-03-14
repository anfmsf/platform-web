import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import type { PageResponse } from '@/types/api'
import type { ProviderListItem } from '@/types/api'

export function AdminProviders() {
  const [data, setData] = useState<PageResponse<ProviderListItem> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<PageResponse<ProviderListItem>>('/admin/providers?page=0&size=50')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  const setStatus = async (id: string, status: string) => {
    setSaving(id)
    try {
      await api.patch(`/admin/providers/${id}/status`, { status })
      setData((prev) => ({
        ...prev!,
        content: prev!.content.map((p) => (p.id === id ? { ...p, status } : p)),
      }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed')
    } finally {
      setSaving(null)
    }
  }

  if (loading) return <p className="text-gray-500">Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const list = data?.content ?? []

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Providers</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Business</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="py-2 pr-4">{p.firstName} {p.lastName}</td>
                <td className="py-2 pr-4">{p.businessName || '-'}</td>
                <td className="py-2 pr-4">{p.status || '-'}</td>
                <td className="py-2 flex gap-1">
                  {p.status !== 'ACTIVE' && (
                    <button
                      type="button"
                      onClick={() => setStatus(p.id, 'ACTIVE')}
                      disabled={saving === p.id}
                      className="btn-primary text-xs"
                    >
                      Approve
                    </button>
                  )}
                  {p.status !== 'SUSPENDED' && (
                    <button
                      type="button"
                      onClick={() => setStatus(p.id, 'SUSPENDED')}
                      disabled={saving === p.id}
                      className="btn-secondary text-xs"
                    >
                      Suspend
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {list.length === 0 && <p className="text-gray-500 mt-4">No providers.</p>}
    </div>
  )
}
