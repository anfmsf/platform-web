/** Common API response shapes. */
export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
  tokenType: string
}

export interface Category {
  id: string
  name: string
  code: string
  description?: string
}

export interface CatalogService {
  id: string
  categoryId: string
  categoryCode?: string
  name: string
  description?: string
  basePrice: number
  currency: string
  estimatedMins?: number
}

export interface ProviderListItem {
  id: string
  businessName?: string
  firstName: string
  lastName?: string
  serviceCategoryIds: string[]
  pincodes: string[]
  status?: string
}

export interface ProviderProfile {
  id: string
  authId: string
  businessName?: string
  firstName: string
  lastName?: string
  phone: string
  email?: string
  status: string
}

export interface Booking {
  id: string
  customerId: string
  providerId?: string
  serviceId: string
  addressId: string
  status: string
  scheduledAt: string
  completedAt?: string
  totalAmount: number
  currency: string
  createdAt?: string
}

export interface Address {
  id: string
  type: string
  line1: string
  line2?: string
  city: string
  state?: string
  pincode: string
  isDefault?: boolean
}

export interface UserProfile {
  id: string
  firstName: string
  lastName?: string
  phone: string
}

export interface AdminUser {
  id: string
  email: string
  role: string
  enabled: boolean
  createdAt: string
}

export interface AvailabilitySlot {
  id?: string
  dayOfWeek: number
  startTime: string
  endTime: string
}

export interface ServiceArea {
  id?: string
  pincode: string
  city?: string
}
