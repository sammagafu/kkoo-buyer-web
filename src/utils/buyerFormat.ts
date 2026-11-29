export function formatBuyerMoney(value: unknown, fallback = '—') {
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(n)
}

export function formatBuyerDateTime(value: unknown) {
  if (!value) return '—'
  const d = new Date(String(value))
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString()
}

/** Guest-facing hotel ready time — same wording as the buyer app. */
export function hotelReservationReadyLabel(
  estimatedReadyAt: unknown,
  t: (key: string, values?: Record<string, unknown>) => string,
  now = Date.now(),
): string | null {
  if (!estimatedReadyAt) return null
  const at = new Date(String(estimatedReadyAt))
  if (Number.isNaN(at.getTime())) return null
  const mins = Math.round((at.getTime() - now) / 60_000)
  if (mins <= 0) return t('buyerXp.reservations.readyNow')
  if (mins < 90) return t('buyerXp.reservations.readyIn', { n: mins })
  const hh = String(at.getHours()).padStart(2, '0')
  const mm = String(at.getMinutes()).padStart(2, '0')
  return t('buyerXp.reservations.readyAround', { time: `${hh}:${mm}` })
}

export function hotelTypicalReadyLabel(
  prepMinutes: unknown,
  t: (key: string, values?: Record<string, unknown>) => string,
): string | null {
  const n = Number(prepMinutes)
  if (!Number.isFinite(n) || n <= 0) return null
  return t('buyerXp.booking.typicalReady', { n: Math.round(n) })
}

export function googleMapsNavigateUrl(lat: number, lng: number, label?: string) {
  const dest = `${lat},${lng}`
  const query = label?.trim() ? encodeURIComponent(`${label} @${dest}`) : dest
  return `https://www.google.com/maps/dir/?api=1&destination=${query}&travelmode=walking`
}

export function googleMapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function formatBuyerDistance(value: unknown) {
  const n = Number(value)
  if (!Number.isFinite(n) || n < 0) return ''
  if (n < 1) return `${Math.round(n * 1000)} m away`
  return `${n.toFixed(1)} km away`
}

export function orderStatusPillClass(status: unknown) {
  const s = String(status ?? '').toLowerCase()
  if (s === 'delivered' || s === 'completed') return 'buyer-status-pill buyer-status-pill--ok'
  if (s === 'cancelled' || s === 'refunded') return 'buyer-status-pill'
  if (s === 'shipped' || s === 'processing' || s === 'confirmed') return 'buyer-status-pill buyer-status-pill--warn'
  return 'buyer-status-pill'
}

export function rideStatusPillClass(status: unknown) {
  const s = String(status ?? '').toLowerCase().replace(/-/g, '_')
  if (s === 'delivered' || s === 'completed') return 'buyer-status-pill buyer-status-pill--ok'
  if (s === 'cancelled' || s === 'canceled' || s === 'failed') {
    return 'buyer-status-pill buyer-status-pill--danger'
  }
  if (
    [
      'assigned',
      'en_route',
      'accepted',
      'searching',
      'pending',
      'scheduled',
      'picked_up',
      'in_progress',
      'arriving',
      'driver_arrived',
    ].includes(s)
  ) {
    return 'buyer-status-pill buyer-status-pill--warn'
  }
  return 'buyer-status-pill'
}

export function formatRideStatus(status: unknown) {
  return String(status ?? 'pending').replace(/_/g, ' ')
}

export function formatOrderStatus(status: unknown) {
  return String(status ?? 'pending').replace(/_/g, ' ')
}

export function flashSaleCountdown(endAt: string, now = Date.now()) {
  const end = new Date(endAt).getTime()
  const diff = end - now
  if (!Number.isFinite(end) || diff <= 0) return 'Ended'
  const h = Math.floor(diff / 3_600_000)
  const m = Math.floor((diff % 3_600_000) / 60_000)
  const s = Math.floor((diff % 60_000) / 1000)
  if (h > 48) {
    const days = Math.floor(h / 24)
    return `${days}d ${h % 24}h left`
  }
  if (h > 0) return `${h}h ${m}m left`
  return `${m}m ${s}s left`
}

export function verticalLabel(vertical: string) {
  const map: Record<string, string> = {
    marketplace: 'Marketplace',
    eats: 'Eats',
    grocery: 'Grocery',
    hotel: 'Stays',
    wholesale: 'Wholesale',
  }
  return map[vertical.toLowerCase()] ?? vertical
}
