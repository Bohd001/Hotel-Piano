// ============================================
// EasyMS Adapter
// Real API integration based on EasyMS docs:
// https://docs.easyms.co/swagger-ui.html
//
// Required env variables:
//   EASYMS_USERNAME     — ваш логін в EasyMS
//   EASYMS_PASSWORD     — ваш пароль в EasyMS
//   EASYMS_ORGANIZATION_ID — ID організації в EasyMS
//   EASYMS_RATE_ID      — ID тарифу (отримати через GET /api/integration/rates)
// ============================================

import { easymsGet, easymsPost, EasyMSApiError } from './client'
import type { AvailabilityRequest, AvailabilityResponse, BookingRequest, BookingResponse } from '@/types'

const ORGANIZATION_ID = parseInt(process.env.EASYMS_ORGANIZATION_ID ?? '0', 10)
const DEFAULT_RATE_ID = parseInt(process.env.EASYMS_RATE_ID ?? '0', 10)

// ─── Availability Check ──────────────────────────────────────────

/**
 * Check room availability via GET /api/integration/categories
 * Returns freeRoomsCount for the requested category and date range.
 */
export async function checkRoomAvailability(
  request: AvailabilityRequest
): Promise<AvailabilityResponse> {
  try {
    const params = new URLSearchParams({
      organizationId: String(ORGANIZATION_ID),
      dateFrom: request.checkIn,
      dateTo: request.checkOut,
      categoryIds: request.roomId,
    })

    const result = await easymsGet<{
      data: Array<{ id: number; name: string; freeRoomsCount: number }>
    }>(`/api/integration/categories?${params}`)

    const category = result.data?.find((c) => String(c.id) === String(request.roomId))
    const available = category != null && category.freeRoomsCount > 0

    return {
      available,
      roomId: request.roomId,
      checkIn: request.checkIn,
      checkOut: request.checkOut,
    }
  } catch (error) {
    if (error instanceof EasyMSApiError) {
      console.error('[EasyMS] Availability check failed:', error.message, error.body)
    } else {
      console.error('[EasyMS] Unexpected error during availability check:', error)
    }
    throw error
  }
}

// ─── Create Reservation ─────────────────────────────────────────

/**
 * Create a new reservation via POST /api/integration/orders
 */
export async function createReservation(request: BookingRequest): Promise<BookingResponse> {
  try {
    const checkIn = new Date(request.checkIn)
    const checkOut = new Date(request.checkOut)
    const nights = Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000)

    const payload = {
      organizationId: ORGANIZATION_ID,
      customer: {
        name: request.guestName,
        telephone: request.guestPhone,
        email: request.guestEmail,
        remarks: request.comment ?? '',
      },
      rooms: [
        {
          categoryId: parseInt(request.roomId, 10),
          rateId: DEFAULT_RATE_ID,
          arrival: request.checkIn,
          departure: request.checkOut,
          invoice: 0,
        },
      ],
    }

    const result = await easymsPost<{ data: { orderId: string } }>(
      '/api/integration/orders',
      payload
    )

    return {
      success: true,
      bookingId: result.data?.orderId,
      message: `Reservation created for ${nights} night(s).`,
    }
  } catch (error) {
    if (error instanceof EasyMSApiError) {
      console.error('[EasyMS] Reservation creation failed:', error.message, error.body)
      return { success: false, error: `API error: ${error.message}` }
    }
    console.error('[EasyMS] Unexpected error during reservation creation:', error)
    return { success: false, error: 'Unexpected error' }
  }
}
