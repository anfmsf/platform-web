import { Link } from 'react-router-dom'

export function ProviderDashboard() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-800 mb-2">Provider Dashboard</h1>
      <p className="text-gray-600 mb-6">Manage your profile, availability, and service areas.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <Link to="/provider/profile" className="card hover:shadow-md transition block">
          <h3 className="font-medium text-primary">Profile & services</h3>
          <p className="text-sm text-gray-500 mt-1">Update your business info, categories, and service areas.</p>
        </Link>
        <Link to="/provider/bookings" className="card hover:shadow-md transition block">
          <h3 className="font-medium text-primary">My jobs</h3>
          <p className="text-sm text-gray-500 mt-1">View and manage your bookings.</p>
        </Link>
      </div>
    </div>
  )
}
