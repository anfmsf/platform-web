/** Read payload from JWT (no verification; backend validates). Used only for userId and role display. */
export function readJwtPayload(token: string): { sub?: string; role?: string; email?: string } {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return {}
    const payload = JSON.parse(atob(parts[1]))
    return {
      sub: payload.sub,
      role: payload.role,
      email: payload.email,
    }
  } catch {
    return {}
  }
}
