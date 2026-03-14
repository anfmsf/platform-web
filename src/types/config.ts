/** Branding and UI config loaded from config.json (configurable per organisation). */
export interface BrandingConfig {
  companyName: string
  tagline?: string
  serviceLabels?: Record<string, string>
  supportEmail?: string
  termsUrl?: string
  privacyUrl?: string
}

export const defaultConfig: BrandingConfig = {
  companyName: 'Service Marketplace',
  tagline: 'Book trusted pros at home',
  serviceLabels: {},
}
