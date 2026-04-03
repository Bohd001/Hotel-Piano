import { NextRequest, NextResponse } from 'next/server'
import { checkRoomAvailability } from '@/lib/easyms/adapter'
import type { AvailabilityRequest } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as AvailabilityRequest

    // Basic validation
    if (!body.roomId || !body.checkIn || !body.checkOut || !body.guests) {
      return NextResponse.json(
        { error: 'Missing required fields: roomId, checkIn, checkOut, guests' },
        { status: 400 }
      )
    }

    if (new Date(body.checkIn) >= new Date(body.checkOut)) {
      return NextResponse.json(
        { error: 'checkOut must be after checkIn' },
        { status: 400 }
      )
    }

    const result = await checkRoomAvailability(body)
    return NextResponse.json(result)
  } catch (error) {
    console.error('[API] /api/booking/check-availability error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
