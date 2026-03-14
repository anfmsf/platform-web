import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { api } from '@/api/client'
import { useConfig } from '@/config/ConfigContext'
import type { PageResponse } from '@/types/api'
import type { CatalogService } from '@/types/api'

export function Catalog() {
  const [searchParams] = useSearchParams()
  const categoryId = searchParams.get('categoryId')
  const { getServiceLabel } = useConfig()
  const [data, setData] = useState<PageResponse<CatalogService> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const url = categoryId
      ? `/catalog/services?categoryId=${categoryId}&page=0&size=50`
      : '/catalog/services?page=0&size=50'
    api
      .get<PageResponse<CatalogService>>(url)
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [categoryId])

  if (loading) return <p className="text-gray-500">Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!data) return null

  const services = data.content || []

  return (
    <div>
      <Link to="/" className="text-primary hover:underline text-sm mb-4 inline-block">← Back to home</Link>
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Services</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((svc) => (
          <div key={svc.id} className="card">
            <h3 className="font-medium text-gray-800">{svc.name}</h3>
            {svc.description && <p className="text-sm text-gray-500 mt-1">{svc.description}</p>}
            <p className="mt-2 text-primary font-medium">
              {svc.currency} {svc.basePrice}
              {svc.estimatedMins && ` · ${svc.estimatedMins} min`}
            </p>
            <Link
              to={`/book?serviceId=${svc.id}`}
              className="mt-3 inline-block btn-primary text-sm"
            >
              Book
            </Link>
          </div>
        ))}
      </div>
      {services.length === 0 && <p className="text-gray-500">No services in this category.</p>}
    </div>
  )
}
