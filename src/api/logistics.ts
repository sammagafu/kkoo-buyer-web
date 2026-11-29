import client from './client'

export interface DispatchRulesPayload {
  dispatch_directed_offers_enabled?: boolean
  dispatch_bundle_enabled?: boolean
  default_search_radius_meters?: number
  max_search_radius_meters?: number
  offer_timeout_seconds?: number
  max_reassignments?: number
  bundle_pickup_radius_meters?: number
  bundle_dropoff_radius_meters?: number
  bundle_max_added_eta_minutes?: number
  updated_at?: string
}

/** Public. API.md: areas, places search, delivery-quote (surge pricing). */
export const logisticsPublicApi = {
  listAreas() {
    return client.get('/logistics/areas/')
  },
  /** Internal EV fleet quote: standard_fee, express_fee (TZS 3000 under 5 km), total_fee. */
  deliveryQuote(params: {
    delivery_area_id?: number
    base_fee?: number
    lat?: number
    lng?: number
    pickup_lat?: number
    pickup_lng?: number
  }) {
    return client.get<{
      base_fee?: number
      surge_multiplier?: number
      total_fee?: number
      demand?: number
      available_riders?: number
      serviceable?: boolean
      fleet?: string
      standard_fee?: number
      express_fee?: number
      express_eligible?: boolean
      express_max_km?: number
      distance_km?: number
    }>('/logistics/delivery-quote/', { params })
  },
  searchPlaces(q: string, params?: { lat?: number; lng?: number; limit?: number }) {
    return client.get<Array<{ formatted: string; latitude?: number; longitude?: number; id?: number; source?: string }>>(
      '/logistics/places/search/',
      { params: { q, ...params } },
    )
  },
}

export const mapPlacesApi = {
  contribute(data: {
    name: string
    latitude: number
    longitude: number
    formatted_address?: string
    source?: string
  }) {
    return client.post('/logistics/map-places/', data)
  },
  listAliases(placeId: number) {
    return client.get(`/logistics/map-places/${placeId}/aliases/`)
  },
  proposeAlias(placeId: number, data: { name: string; lat?: number; lng?: number }) {
    return client.post(`/logistics/map-places/${placeId}/aliases/`, data)
  },
  voteAlias(placeId: number, aliasId: number, data?: { lat?: number; lng?: number }) {
    return client.post(`/logistics/map-places/${placeId}/aliases/${aliasId}/vote/`, data ?? {})
  },
  select(placeId: number) {
    return client.post(`/logistics/map-places/${placeId}/select/`)
  },
}

/** Buyer (auth). API.md: order tracking, review assignment. */
export const logisticsBuyerApi = {
  getTracking(order_id: number | string) {
    return client.get<{
      status?: string
      rider?: unknown
      gps_track_link?: string
      delivery_address?: unknown
      pickup_lat?: number
      pickup_lng?: number
      pickup_address?: string
      dropoff_lat?: number
      dropoff_lng?: number
      dropoff_address?: string
      maps_url?: string
      google_maps_url?: string
    }>(`/logistics/orders/${order_id}/tracking/`)
  },
  requestDelivery(
    order_id: number | string,
    data?: {
      notes?: string
      convert_to_delivery?: boolean
      share_with_riders?: boolean
      delivery_lat?: number
      delivery_lng?: number
      delivery_location_text?: string
    },
  ) {
    return client.post<{
      message?: string
      fulfillment_type?: string
      maps_url?: string
      google_maps_url?: string
      pickup?: { address?: string; name?: string; lat?: number; lng?: number }
      ride?: unknown
      error?: string
    }>(`/logistics/orders/${order_id}/request-delivery/`, data ?? {})
  },
  reviewAssignment(assignmentId: number, data: { rating: number; comment?: string }) {
    return client.post(`/logistics/assignments/${assignmentId}/review/`, data)
  },
}

/** Admin-only. API.md: use these for admin UI to avoid 403 admin_use_admin_endpoints (rider endpoints are for rider app). */
export const logisticsAdminApi = {
  /** GET /logistics/settings/ — commission %, pay-after-N, free rides, min payout. */
  getSettings() {
    return client.get<{
      delivery_commission_percent?: number
      payout_every_n_rides?: number
      free_rides_before_payout?: number
      min_payout_amount?: number
      updated_at?: string
      updated_by?: { id?: number; first_name?: string; last_name?: string }
    }>('/logistics/settings/')
  },
  /** PUT /logistics/settings/ — update commission, pay-after-N, free rides, min payout. */
  updateSettings(data: {
    delivery_commission_percent?: number
    payout_every_n_rides?: number
    free_rides_before_payout?: number
    min_payout_amount?: number
  }) {
    return client.put('/logistics/settings/', data)
  },
  /** GET /logistics/zones/ — list delivery zones (admin). Use this instead of public /logistics/areas/ on admin pages. */
  listZones(params?: Record<string, unknown>) {
    return client.get('/logistics/zones/', { params })
  },
  /**
   * Drivers (a.k.a. riders) — admin management.
   * Note: backend paths remain `/logistics/riders/*`.
   */
  listDrivers(params?: { status?: string; zone?: string }) {
    return client.get('/logistics/riders/', { params })
  },
  getDriver(id: number) {
    return client.get(`/logistics/riders/${id}/`)
  },
  /** PATCH /logistics/riders/:id/ — quotas, status, and onboarding fields (name, vehicle, license, etc.). */
  updateDriver(id: number, data: Record<string, unknown>) {
    return client.patch(`/logistics/riders/${id}/`, data)
  },
  /** POST /logistics/riders/:id/verify/ — action "approve" | "reject" */
  verifyDriver(id: number, payload: { action: 'approve' | 'reject'; rejection_reason?: string }) {
    return client.post(`/logistics/riders/${id}/verify/`, payload)
  },
  listDriverDocuments(driverId: number) {
    return client.get<{ results?: unknown[] }>(`/logistics/riders/${driverId}/documents/`)
  },
  listDriverPayouts(driverId: number) {
    return client.get<{ results?: unknown[] }>(`/logistics/riders/${driverId}/payouts/`)
  },
  listPendingOrders(params?: { area?: string; area_id?: number; group_by?: string }) {
    return client.get('/logistics/orders/pending-assignment/', { params })
  },
  getZone(id: number) {
    return client.get(`/logistics/zones/${id}/`)
  },
  getDispatchRules() {
    return client.get<DispatchRulesPayload>('/logistics/dispatch-rules/')
  },
  updateDispatchRules(data: DispatchRulesPayload) {
    return client.put<DispatchRulesPayload>('/logistics/dispatch-rules/', data)
  },
  getZonePricing(id: number) {
    return client.get(`/logistics/zones/${id}/pricing/`)
  },
  setZonePricing(id: number, data: { base_fee?: number; per_km_fee?: number; min_fee?: number; max_fee?: number; currency?: string }) {
    return client.put(`/logistics/zones/${id}/pricing/`, data)
  },
  updateZone(id: number, data: Record<string, unknown>) {
    return client.patch(`/logistics/zones/${id}/`, data)
  },
}

export const logisticsAreasApi = {
  list() {
    return client.get('/logistics/areas/')
  },
}
