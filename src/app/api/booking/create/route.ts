import { NextRequest, NextResponse } from 'next/server'
import { checkRoomAvailability, createReservation } from '@/lib/easyms/adapter'
import type { BookingRequest } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as BookingRequest

    // Basic validation
    const required: (keyof BookingRequest)[] = [
      'roomId', 'checkIn', 'checkOut', 'guests',
      'guestName', 'guestPhone', 'guestEmail',
    ]
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    if (new Date(body.checkIn) >= new Date(body.checkOut)) {
      return NextResponse.json(
        { success: false, error: 'checkOut must be after checkIn' },
        { status: 400 }
      )
    }

    // 1. Re-check availability before booking
    const availability = await checkRoomAvailability({
      roomId: body.roomId,
      checkIn: body.checkIn,
      checkOut: body.checkOut,
      guests: body.guests,
    })

    if (!availability.available) {
      return NextResponse.json(
        { success: false, error: 'Room is not available for the selected dates', unavailable: true },
        { status: 409 }
      )
    }

    // 2. Create the reservation
    const booking = await createReservation(body)

    if (!booking.success) {
      return NextResponse.json(
        { success: false, error: booking.error || 'Failed to create reservation' },
        { status: 500 }
      )
    }

    return NextResponse.json(booking)
  } catch (error) {
    console.error('[API] /api/booking/create error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
