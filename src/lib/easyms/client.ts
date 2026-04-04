// ============================================
// EasyMS HTTP Client
// Base URL: https://my.easyms.co
// Auth: POST /api/integration/auth → JWT Bearer token
// ============================================

const BASE_URL = 'https://my.easyms.co'

export class EasyMSApiError extends Error {
  status: number
  body: unknown

  constructor(message: string, status: number, body: unknown) {
    super(message)
    this.name = 'EasyMSApiError'
    this.status = status
    this.body = body
  }
}

// Cache JWT token in memory
let cachedToken: string | null = null
let tokenExpiry: number = 0

async function getToken(): Promise<string> {
  if (cachedToken && Date.now() < tokenExpiry - 60_000) {
    return cachedToken
  }

  const username = process.env.EASYMS_USERNAME
  const password = process.env.EASYMS_PASSWORD

  if (!username || !password) {
    throw new Error('[EasyMS] Missing EASYMS_USERNAME or EASYMS_PASSWORD env variables')
  }

  const res = await fetch(`${BASE_URL}/api/integration/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => res.text())
    throw new EasyMSApiError(`EasyMS auth failed: ${res.status}`, res.status, body)
  }

  const data = await res.json()
  cachedToken = data.access_token as string
  tokenExpiry = Date.now() + 55 * 60 * 1000
  return cachedToken
}

export async function easymsRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getToken()

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => res.text())
    throw new EasyMSApiError(`EasyMS API error: ${res.status} ${res.statusText}`, res.status, body)
  }

  return res.json() as Promise<T>
}

export async function easymsGet<T>(path: string): Promise<T> {
  return easymsRequest<T>(path, { method: 'GET' })
}

export async function easymsPost<T>(path: string, body: unknown): Promise<T> {
  return easymsRequest<T>(path, { method: 'POST', body: JSON.stringify(body) })
}
