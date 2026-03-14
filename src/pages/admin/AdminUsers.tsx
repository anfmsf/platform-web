import { useEffect, useState } from 'react'
import { api } from '@/api/client'
import type { PageResponse } from '@/types/api'
import type { AdminUser } from '@/types/api'

export function AdminUsers() {
  const [data, setData] = useState<PageResponse<AdminUser> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<PageResponse<AdminUser>>('/admin/auth/users?page=0&size=50')
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  const setEnabled = async (id: string, enabled: boolean) => {
    setSaving(id)
    try {
      await api.patch(`/admin/auth/users/${id}/enabled`, { enabled })
      setData((prev) => ({
        ...prev!,
        content: prev!.content.map((u) => (u.id === id ? { ...u, enabled } : u)),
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
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Users</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Email</th>
              <th className="py-2 pr-4">Role</th>
              <th className="py-2 pr-4">Enabled</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="py-2 pr-4">{u.email}</td>
                <td className="py-2 pr-4">{u.role}</td>
                <td className="py-2 pr-4">{u.enabled ? 'Yes' : 'No'}</td>
                <td className="py-2">
                  <button
                    type="button"
                    onClick={() => setEnabled(u.id, !u.enabled)}
                    disabled={saving === u.id}
                    className="btn-secondary text-xs"
                  >
                    {u.enabled ? 'Disable' : 'Enable'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {list.length === 0 && <p className="text-gray-500 mt-4">No users.</p>}
    </div>
  )
}
