import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api, setAccessToken, setOnTokenRefresh } from '@/api/client'
import { readJwtPayload } from '@/auth/jwt'
import type { AuthTokens } from '@/types/api'

type Role = 'CUSTOMER' | 'PROVIDER' | 'ADMIN'

interface User {
  userId: string
  email: string
  role: Role
}

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (data: SignupData) => Promise<void>
  logout: () => Promise<void>
  refreshStoredToken: () => Promise<boolean>
  /** Re-read user/token from sessionStorage (e.g. after OAuth callback). */
  hydrateFromStorage: () => void
}

export interface SignupData {
  email: string
  password: string
  role: Role
  firstName: string
  lastName?: string
  phone: string
}

const STORAGE_KEYS = { access: 'platform_access', refresh: 'platform_refresh', user: 'platform_user' }

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const loadStored = useCallback(() => {
    try {
      const access = sessionStorage.getItem(STORAGE_KEYS.access)
      const u = sessionStorage.getItem(STORAGE_KEYS.user)
      if (access && u) {
        setAccessToken(access)
        setUser(JSON.parse(u))
        return true
      }
    } catch {
      //
    }
    setAccessToken(null)
    setUser(null)
    return false
  }, [])

  const refreshStoredToken = useCallback(async (): Promise<boolean> => {
    const refresh = sessionStorage.getItem(STORAGE_KEYS.refresh)
    if (!refresh) return false
    try {
      const data = await api.post<AuthTokens>('/auth/refresh', { refreshToken: refresh })
      sessionStorage.setItem(STORAGE_KEYS.access, data.accessToken)
      if (data.refreshToken) sessionStorage.setItem(STORAGE_KEYS.refresh, data.refreshToken)
      setAccessToken(data.accessToken)
      return true
    } catch {
      sessionStorage.removeItem(STORAGE_KEYS.access)
      sessionStorage.removeItem(STORAGE_KEYS.refresh)
      sessionStorage.removeItem(STORAGE_KEYS.user)
      setUser(null)
      setAccessToken(null)
      return false
    }
  }, [])

  useEffect(() => {
    loadStored()
    setOnTokenRefresh(async () => {
      const ok = await refreshStoredToken()
      return ok ? sessionStorage.getItem(STORAGE_KEYS.access) : null
    })
    setLoading(false)
  }, [loadStored, refreshStoredToken])

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.post<AuthTokens>('/auth/login', { email, password })
    setAccessToken(data.accessToken)
    sessionStorage.setItem(STORAGE_KEYS.access, data.accessToken)
    sessionStorage.setItem(STORAGE_KEYS.refresh, data.refreshToken || '')
    const payload = readJwtPayload(data.accessToken)
    const u: User = {
      userId: payload.sub || '',
      email: payload.email ?? email,
      role: (payload.role as Role) || 'CUSTOMER',
    }
    setUser(u)
    sessionStorage.setItem(STORAGE_KEYS.user, JSON.stringify(u))
  }, [])

  const signup = useCallback(async (data: SignupData) => {
    const res = await api.post<{ userId: string; email: string; role: string }>('/auth/signup', data)
    const u: User = {
      userId: res.userId,
      email: res.email,
      role: res.role as Role,
    }
    setUser(u)
    await login(data.email, data.password)
  }, [login])

  const logout = useCallback(async () => {
    const refresh = sessionStorage.getItem(STORAGE_KEYS.refresh)
    try {
      if (refresh) await api.post('/auth/logout', { refreshToken: refresh })
    } catch {
      //
    }
    sessionStorage.removeItem(STORAGE_KEYS.access)
    sessionStorage.removeItem(STORAGE_KEYS.refresh)
    sessionStorage.removeItem(STORAGE_KEYS.user)
    setAccessToken(null)
    setUser(null)
  }, [])

  const hydrateFromStorage = useCallback(() => {
    loadStored()
  }, [loadStored])

  const value: AuthContextValue = {
    user,
    loading,
    login,
    signup,
    logout,
    refreshStoredToken,
    hydrateFromStorage,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
