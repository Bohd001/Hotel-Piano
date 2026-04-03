// ============================================
// EasyMS HTTP Client
//
// Low-level fetch wrapper for EasyMS API.
// All credentials come from environment variables.
// ============================================

const EASYMS_API_URL = process.env.EASYMS_API_URL
const EASYMS_API_KEY = process.env.EASYMS_API_KEY

if (!EASYMS_API_URL || !EASYMS_API_KEY) {
  // Only warn — do not throw at module-load time so the app boots in dev
  console.warn(
    '[EasyMS] Missing env variables: EASYMS_API_URL and/or EASYMS_API_KEY. ' +
      'Set them in .env.local before going to production.'
  )
}

export class EasyMSClient {
  private baseUrl: string
  private apiKey: string

  constructor() {
    this.baseUrl = (EASYMS_API_URL ?? '').replace(/\/$/, '')
    this.apiKey = EASYMS_API_KEY ?? ''
  }

  /**
   * Generic fetch helper.
   * TODO: Adjust authentication header name/scheme to match
   *       what EasyMS actually expects (Bearer, X-Api-Key, Basic, etc.)
   */
  async request<T>(
    path: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${path}`

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        // TODO: Replace this header with the correct EasyMS auth header
        'X-Api-Key': this.apiKey,
        // 'Authorization': `Bearer ${this.apiKey}`,
        ...options.headers,
      },
    })

    if (!response.ok) {
      let errorBody: unknown
      try {
        errorBody = await response.json()
      } catch {
        errorBody = await response.text()
      }
      console.error('[EasyMS] API error', response.status, errorBody)
      throw new EasyMSApiError(
        `EasyMS API error: ${response.status} ${response.statusText}`,
        response.status,
        errorBody
      )
    }

    return response.json() as Promise<T>
  }

  async get<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: 'GET' })
  }

  async post<T>(path: string, body: unknown): Promise<T> {
    return this.request<T>(path, {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }
}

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

// Singleton instance
export const easymsClient = new EasyMSClient()
