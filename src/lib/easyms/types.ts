// ============================================
// EasyMS API Types
//
// TODO: Replace these type definitions with the
// actual structures from EasyMS API documentation.
// ============================================

// ─── Request Payloads ───────────────────────

/**
 * Payload to check room availability.
 * TODO: Align field names with actual EasyMS endpoint.
 */
export interface EasyMSCheckAvailabilityPayload {
  hotelId: string
  roomId: string        // EasyMS room/unit ID
  arrivalDate: string   // "YYYY-MM-DD"
  departureDate: string // "YYYY-MM-DD"
  adultsCount: number
}

/**
 * Payload to create a reservation.
 * TODO: Align field names with actual EasyMS endpoint.
 */
export interface EasyMSCreateReservationPayload {
  hotelId: string
  roomId: string
  arrivalDate: string
  departureDate: string
  adultsCount: number
  guest: {
    firstName: string
    lastName: string
    phone: string
    email: string
  }
  comments?: string
  source?: string // e.g. "website"
}

// ─── Response Structures ───────────────────

/**
 * TODO: Replace with actual EasyMS availability response shape.
 */
export interface EasyMSAvailabilityResponse {
  available: boolean
  price?: number
  currency?: string
  message?: string
}

/**
 * TODO: Replace with actual EasyMS reservation creation response shape.
 */
export interface EasyMSReservationResponse {
  reservationId: string
  confirmationCode: string
  status: string // e.g. "confirmed", "pending"
  arrivalDate?: string
  departureDate?: string
  totalPrice?: number
  currency?: string
}

// ─── Error ───────────────────────────────

export interface EasyMSErrorResponse {
  code?: string | number
  message: string
  details?: unknown
}
