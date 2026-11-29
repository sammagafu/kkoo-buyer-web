import { describe, expect, it } from 'vitest'
import { hotelReservationReadyLabel, hotelTypicalReadyLabel } from './buyerFormat'

function t(key: string, values?: Record<string, unknown>) {
  if (key === 'buyerXp.reservations.readyNow') return 'Room should be ready now'
  if (key === 'buyerXp.reservations.readyIn') return `Room ready in ${values?.n} min`
  if (key === 'buyerXp.reservations.readyAround') return `Room ready around ${values?.time}`
  if (key === 'buyerXp.booking.typicalReady') return `Rooms usually ready in ${values?.n} min`
  return key
}

describe('hotel ready copy', () => {
  it('uses now / minutes / clock labels like the buyer app', () => {
    const now = Date.parse('2026-10-28T12:00:00')
    expect(hotelReservationReadyLabel(new Date(now - 60_000).toISOString(), t, now)).toBe('Room should be ready now')
    expect(hotelReservationReadyLabel(new Date(now + 25 * 60_000).toISOString(), t, now)).toBe('Room ready in 25 min')
    expect(hotelReservationReadyLabel(new Date(now + 120 * 60_000).toISOString(), t, now)).toMatch(/^Room ready around /)
  })

  it('shows typical prep minutes for listings', () => {
    expect(hotelTypicalReadyLabel(45, t)).toBe('Rooms usually ready in 45 min')
    expect(hotelTypicalReadyLabel(0, t)).toBeNull()
  })
})
