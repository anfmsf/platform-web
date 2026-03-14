import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/auth/AuthContext'
import { useConfig } from '@/config/ConfigContext'

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const { config } = useConfig()
  const navigate = useNavigate()

  useEffect(() => {
    document.title = config.companyName || 'Service Marketplace'
  }, [config.companyName])

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg text-primary">
            {config.companyName}
          </Link>
          <nav className="flex items-center gap-4">
            {!user ? (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary">Login</Link>
                <Link to="/signup" className="btn-primary">Sign up</Link>
              </>
            ) : (
              <>
                {user.role === 'CUSTOMER' && (
                  <>
                    <Link to="/" className="text-gray-600 hover:text-primary">Home</Link>
                    <Link to="/bookings" className="text-gray-600 hover:text-primary">My Bookings</Link>
                    <Link to="/profile" className="text-gray-600 hover:text-primary">Profile</Link>
                  </>
                )}
                {user.role === 'PROVIDER' && (
                  <>
                    <Link to="/provider" className="text-gray-600 hover:text-primary">Dashboard</Link>
                    <Link to="/provider/bookings" className="text-gray-600 hover:text-primary">My Jobs</Link>
                    <Link to="/provider/profile" className="text-gray-600 hover:text-primary">Profile</Link>
                  </>
                )}
                {user.role === 'ADMIN' && (
                  <>
                    <Link to="/admin/users" className="text-gray-600 hover:text-primary">Users</Link>
                    <Link to="/admin/providers" className="text-gray-600 hover:text-primary">Providers</Link>
                    <Link to="/admin/bookings" className="text-gray-600 hover:text-primary">Bookings</Link>
                  </>
                )}
                <span className="text-gray-500 text-sm">{user.email}</span>
                <button type="button" onClick={handleLogout} className="btn-secondary text-sm">
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-gray-200 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} {config.companyName}. {config.tagline}
      </footer>
    </div>
  )
}
