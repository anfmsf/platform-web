import React, { createContext, useContext, useEffect, useState } from 'react'
import type { BrandingConfig } from '@/types/config'
import { defaultConfig } from '@/types/config'

const configUrl = import.meta.env.VITE_CONFIG_URL ?? '/config.json'

interface ConfigContextValue {
  config: BrandingConfig
  loading: boolean
  error: string | null
  /** Get display name for a category code (e.g. ELECTRICIAN -> "Electrical"). */
  getServiceLabel: (code: string) => string
}

const ConfigContext = createContext<ConfigContextValue | null>(null)

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<BrandingConfig>(defaultConfig)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(configUrl)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load config'))))
      .then((data: BrandingConfig) => {
        setConfig({
          companyName: data.companyName ?? defaultConfig.companyName,
          tagline: data.tagline ?? defaultConfig.tagline,
          serviceLabels: data.serviceLabels ?? {},
          supportEmail: data.supportEmail,
          termsUrl: data.termsUrl,
          privacyUrl: data.privacyUrl,
        })
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const getServiceLabel = (code: string): string => {
    return config.serviceLabels?.[code] ?? code
  }

  const value: ConfigContextValue = { config, loading, error, getServiceLabel }

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
}

export function useConfig() {
  const ctx = useContext(ConfigContext)
  if (!ctx) throw new Error('useConfig must be used within ConfigProvider')
  return ctx
}
