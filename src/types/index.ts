// ============================================
// Room Types
// ============================================

export type RoomCategory = 'standard' | 'semi-suite' | 'suite'

export interface RoomAmenity {
  icon: string
  nameUk: string
  nameEn: string
}

export interface RoomPhoto {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface Room {
  id: string
  slug: string
  category: RoomCategory
  nameUk: string
  nameEn: string
  descriptionUk: string
  descriptionEn: string
  shortDescriptionUk: string
  shortDescriptionEn: string
  capacity: number
  size: number
  pricePerNight: number
  currency: string
  amenities: RoomAmenity[]
  photos: RoomPhoto[]
  coverPhoto: string
  features: {
    bed: string
    view?: string
    floor?: string
  }
  easymsRoomId: string
}

// ============================================
// Booking Types
// ============================================

export interface BookingFormData {
  firstName: string
  lastName: string
  phone: string
  email: string
  checkIn: Date
  checkOut: Date
  guests: number
  roomId: string
  comment?: string
}

export interface BookingRequest {
  roomId: string
  checkIn: string
  checkOut: string
  guests: number
  guestName: string
  guestPhone: string
  guestEmail: string
  comment?: string
}

export interface AvailabilityRequest {
  roomId: string
  checkIn: string
  checkOut: string
  guests: number
}

export interface AvailabilityResponse {
  available: boolean
  roomId: string
  checkIn: string
  checkOut: string
  totalPrice?: number
  currency?: string
  message?: string
}

export interface BookingResponse {
  success: boolean
  bookingId?: string
  confirmationNumber?: string
  message?: string
  error?: string
}

export interface GalleryPhoto {
  src: string
  alt: string
  category: 'exterior' | 'lobby' | 'room' | 'restaurant' | 'spa' | 'pool' | 'general'
  width?: number
  height?: number
}

export interface EasyMSAvailabilityPayload {
  hotelId: string
  roomId: string
  arrivalDate: string
  departureDate: string
  adultsCount: number
}

export interface EasyMSBookingPayload {
  hotelId: string
  roomId: string
  arrivalDate: string
  departureDate: string
  adultsCount: number
  guestFirstName: string
  guestLastName: string
  guestPhone: string
  guestEmail: string
  comments?: string
}

export interface EasyMSAvailabilityResult {
  isAvailable: boolean
  price?: number
  currency?: string
}

export interface EasyMSBookingResult {
  reservationId: string
  confirmationCode: string
  status: string
}
