// ============================================
// EasyMS Adapter
//
// This is the main integration point between
// the hotel website and the EasyMS API.
//
// HOW TO CONNECT:
// 1. Find each TODO comment below
// 2. Replace the placeholder endpoint paths with
//    the real EasyMS API endpoints from their docs
// 3. Adjust the request/response mapping to match
//    the actual EasyMS data shapes
// 4. Set EASYMS_API_URL and EASYMS_API_KEY in .env.local
// ============================================

import { easymsClient, EasyMSApiError } from './client'
import type {
  EasyMSCheckAvailabilityPayload,
  EasyMSCreateReservationPayload,
  EasyMSAvailabilityResponse,
  EasyMSReservationResponse,
} from './types'
import type {
  AvailabilityRequest,
  AvailabilityResponse,
  BookingRequest,
  BookingResponse,
} from '@/types'

const HOTEL_ID = process.env.EASYMS_HOTEL_ID ?? 'REPLACE_HOTEL_ID'

// ─── Availability Check ──────────────────────────────────────────

/**
 * Check if a room is available for the given dates.
 *
 * TODO:
 *  1. Replace '/availability/check' with the real EasyMS endpoint
 *  2. Adjust the request payload fields to match EasyMS docs
 *  3. Adjust the response mapping
 */
export async function checkRoomAvailability(
  request: AvailabilityRequest
): Promise<AvailabilityResponse> {
  try {
    const payload: EasyMSCheckAvailabilityPayload = {
      hotelId: HOTEL_ID,
      roomId: request.roomId, // This should be the easymsRoomId from rooms.ts
      arrivalDate: request.checkIn,
      departureDate: request.checkOut,
      adultsCount: request.guests,
    }

    // TODO: Replace '/availability/check' with the real EasyMS endpoint path
    const result = await easymsClient.post<EasyMSAvailabilityResponse>(
      '/availability/check',
      payload
    )

    // TODO: Map result fields from actual EasyMS response shape
    return {
      available: result.available,
      roomId: request.roomId,
      checkIn: request.checkIn,
      checkOut: request.checkOut,
      totalPrice: result.price,
      currency: result.currency,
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
 * Create a new reservation in EasyMS.
 *
 * TODO:
 *  1. Replace '/reservations' with the real EasyMS endpoint
 *  2. Adjust the request payload fields to match EasyMS docs
 *  3. Adjust the response mapping
 */
export async function createReservation(
  request: BookingRequest
): Promise<BookingResponse> {
  try {
    const [firstName, ...lastParts] = request.guestName.split(' ')
    const lastName = lastParts.join(' ') || '-'

    const payload: EasyMSCreateReservationPayload = {
      hotelId: HOTEL_ID,
      roomId: request.roomId, // easymsRoomId from rooms.ts
      arrivalDate: request.checkIn,
      departureDate: request.checkOut,
      adultsCount: request.guests,
      guest: {
        firstName,
        lastName,
        phone: request.guestPhone,
        email: request.guestEmail,
      },
      comments: request.comment,
      source: 'website',
    }

    // TODO: Replace '/reservations' with the real EasyMS endpoint path
    const result = await easymsClient.post<EasyMSReservationResponse>(
      '/reservations',
      payload
    )

    // TODO: Map result fields from actual EasyMS response shape
    return {
      success: true,
      bookingId: result.reservationId,
      confirmationNumber: result.confirmationCode,
      message: `Reservation created. Status: ${result.status}`,
    }
  } catch (error) {
    if (error instanceof EasyMSApiError) {
      console.error('[EasyMS] Reservation creation failed:', error.message, error.body)
      return {
        success: false,
        error: `API error: ${error.message}`,
      }
    }
    console.error('[EasyMS] Unexpected error during reservation creation:', error)
    return {
      success: false,
      error: 'Unexpected error',
    }
  }
}
