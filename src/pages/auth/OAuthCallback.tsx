import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/auth/AuthContext'
import { setAccessToken } from '@/api/client'
import { readJwtPayload } from '@/auth/jwt'

const STORAGE_KEYS = { access: 'platform_access', refresh: 'platform_refresh', user: 'platform_user' } as const

/**
 * Handles redirect from backend after OAuth2 (Google/Facebook) login.
 * Backend sends tokens in URL fragment: #access_token=...&refresh_token=...&token_type=Bearer
 * or #error=...
 */
export function OAuthCallback() {
  const navigate = useNavigate()
  const { hydrateFromStorage } = useAuth()
  const [message, setMessage] = useState<string>('Signing you in...')

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const params = new URLSearchParams(hash)
    const error = params.get('error')
    if (error) {
      setMessage(`Error: ${decodeURIComponent(error)}`)
      setTimeout(() => navigate('/login', { replace: true }), 3000)
      return
    }
    const accessToken = params.get('access_token')
    const refreshToken = params.get('refresh_token')
    if (!accessToken || !refreshToken) {
      setMessage('Missing tokens. Redirecting to login.')
      setTimeout(() => navigate('/login', { replace: true }), 2000)
      return
    }
    setAccessToken(accessToken)
    sessionStorage.setItem(STORAGE_KEYS.access, accessToken)
    sessionStorage.setItem(STORAGE_KEYS.refresh, refreshToken)
    const payload = readJwtPayload(accessToken)
    const user = {
      userId: payload.sub || '',
      email: payload.email ?? '',
      role: (payload.role as 'CUSTOMER' | 'PROVIDER' | 'ADMIN') || 'CUSTOMER',
    }
    sessionStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
    hydrateFromStorage()
    setMessage('Success! Redirecting...')
    navigate('/', { replace: true })
  }, [navigate, hydrateFromStorage])

  return (
    <div className="max-w-md mx-auto mt-12 text-center">
      <div className="card">
        <p className="text-gray-700">{message}</p>
      </div>
    </div>
  )
}
