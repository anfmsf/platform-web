import { Routes, Route, Navigate } from 'react-router-dom'
import { useConfig } from '@/config/ConfigContext'
import { Layout } from '@/components/Layout'
import { ProtectedRoute } from '@/components/ProtectedRoute'

import { Login } from '@/pages/auth/Login'
import { Signup } from '@/pages/auth/Signup'
import { OAuthCallback } from '@/pages/auth/OAuthCallback'
import { Home } from '@/pages/customer/Home'
import { Catalog } from '@/pages/customer/Catalog'
import { Book } from '@/pages/customer/Book'
import { Bookings } from '@/pages/customer/Bookings'
import { Profile } from '@/pages/customer/Profile'

import { ProviderDashboard } from '@/pages/provider/Dashboard'
import { ProviderProfile } from '@/pages/provider/ProviderProfile'
import { ProviderBookings } from '@/pages/provider/ProviderBookings'

import { AdminUsers } from '@/pages/admin/AdminUsers'
import { AdminProviders } from '@/pages/admin/AdminProviders'
import { AdminBookings } from '@/pages/admin/AdminBookings'

function AppRoutes() {
  const { loading, error } = useConfig()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600">Config error: {error}</p>
      </div>
    )
  }

  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />

        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route
          path="/book"
          element={
            <ProtectedRoute roles={['CUSTOMER']}>
              <Book />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <ProtectedRoute roles={['CUSTOMER']}>
              <Bookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute roles={['CUSTOMER']}>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/provider"
          element={
            <ProtectedRoute roles={['PROVIDER']}>
              <ProviderDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/profile"
          element={
            <ProtectedRoute roles={['PROVIDER']}>
              <ProviderProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/bookings"
          element={
            <ProtectedRoute roles={['PROVIDER']}>
              <ProviderBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute roles={['ADMIN']}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/providers"
          element={
            <ProtectedRoute roles={['ADMIN']}>
              <AdminProviders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute roles={['ADMIN']}>
              <AdminBookings />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  return <AppRoutes />
}
