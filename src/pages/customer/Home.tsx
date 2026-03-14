import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '@/api/client'
import { useConfig } from '@/config/ConfigContext'
import type { Category } from '@/types/api'

export function Home() {
  const { config, getServiceLabel } = useConfig()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get<Category[]>('/catalog/categories')
      .then(setCategories)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-gray-500">Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <div>
      <section className="mb-10">
        <h1 className="text-2xl font-semibold text-gray-800">{config.tagline || 'Book trusted pros at home'}</h1>
        <p className="text-gray-600 mt-1">Choose a category to find providers near you.</p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-gray-800 mb-4">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalog?categoryId=${cat.id}`}
              className="card hover:shadow-md transition block"
            >
              <h3 className="font-medium text-primary">
                {getServiceLabel(cat.code || '') || cat.name}
              </h3>
              {cat.description && (
                <p className="text-sm text-gray-500 mt-1">{cat.description}</p>
              )}
            </Link>
          ))}
        </div>
        {categories.length === 0 && (
          <p className="text-gray-500">No categories yet. Check back later.</p>
        )}
      </section>
    </div>
  )
}
