import client from './client'

export type EventTicketClass = {
  id: number
  uuid: string
  name: string
  description?: string
  benefits?: string[]
  price: number
  currency: string
  capacity: number
  sold_count: number
  remaining: number
  on_sale: boolean
  gift_card_amount?: number
  attendance_bonus_points?: number
  is_group_package?: boolean
  group_size?: number
  allow_bill_split?: boolean
  package_includes?: string
  per_person_price?: number
}

export type PlatformEvent = {
  id: number
  uuid: string
  title: string
  slug: string
  summary?: string
  description?: string
  category: string
  venue_name?: string
  venue_address?: string
  city?: string
  cover_image?: string
  starts_at: string
  ends_at: string
  organizer_name?: string
  is_featured?: boolean
  has_group_packages?: boolean
  group_package_count?: number
  min_group_price?: number
  ticket_classes?: EventTicketClass[]
}

export type TicketSplitShare = {
  id: number
  uuid: string
  user_id?: number | null
  name: string
  phone?: string
  amount: number
  status: 'pending' | 'paid' | 'cancelled' | string
  is_host?: boolean
  is_mine?: boolean
  paid_at?: string | null
  payment_reference?: string
}

export type TicketSplitBill = {
  id: number
  uuid: string
  share_code: string
  share_url?: string
  split_mode: 'equal' | 'custom' | string
  status: 'open' | 'partially_paid' | 'completed' | 'cancelled' | 'expired' | string
  total_amount: number
  amount_paid: number
  remaining_amount: number
  currency: string
  paid_count: number
  total_shares: number
  host_user_id: number
  host_name?: string
  host_phone?: string
  is_host?: boolean
  expires_at?: string
  created_at?: string
  event_ticket_purchase_id: number
  purchase?: {
    id: number
    quantity: number
    status: string
    payment_status: string
    ticket_code?: string
  }
  event?: {
    id: number
    title: string
    slug: string
    starts_at: string
    venue_name?: string
    city?: string
  }
  ticket_class?: {
    id: number
    name: string
    is_group_package?: boolean
    group_size?: number
    package_includes?: string
  }
  shares: TicketSplitShare[]
}

export type TicketPurchase = {
  purchase_id: number
  purchase_uuid: string
  ticket_code?: string
  total_amount: number
  currency: string
  quantity: number
  status: string
  payment_status: string
  message?: string
  split?: TicketSplitBill
}

export type MyTicketRow = {
  id: number
  uuid: string
  ticket_code: string
  quantity: number
  total_amount: number
  currency: string
  status: string
  payment_status: string
  attendee_name?: string
  event?: {
    title: string
    slug: string
    starts_at: string
    ends_at?: string
    venue_name?: string
    city?: string
    calendar_url?: string
  }
  transferred_at?: string
  ticket_class?: {
    name: string
    benefits?: string[]
  }
}

export const eventsApi = {
  list(params?: { category?: string; city?: string; featured?: boolean; group_packages?: boolean }) {
    return client.get<{ results: PlatformEvent[] }>('/discover/events/', {
      params: {
        ...(params?.category ? { category: params.category } : {}),
        ...(params?.city ? { city: params.city } : {}),
        ...(params?.featured ? { featured: '1' } : {}),
        ...(params?.group_packages ? { group_packages: '1' } : {}),
      },
    })
  },
  get(ref: string) {
    return client.get<PlatformEvent>(`/discover/events/${encodeURIComponent(ref)}/`)
  },
  purchase(
    ref: string,
    body: {
      ticket_class_id: number
      quantity: number
      attendee_name?: string
      attendee_email?: string
      attendee_phone?: string
      split_bill?: boolean
      split_mode?: 'equal' | 'custom'
      split_count?: number
      participants?: Array<{ name?: string; phone?: string; amount?: number }>
    },
  ) {
    return client.post<TicketPurchase>(`/discover/events/${encodeURIComponent(ref)}/tickets/purchase/`, body)
  },
  myTickets() {
    return client.get<{ results: MyTicketRow[] }>('/discover/events/my-tickets/')
  },
  transferTicket(id: number, phone: string) {
    return client.post<{ message: string; calendar_url?: string }>(
      `/discover/events/tickets/${id}/transfer/`,
      { phone },
    )
  },
  mySplits() {
    return client.get<{ results: TicketSplitBill[] }>('/discover/events/my-splits/')
  },
  getSplit(code: string) {
    return client.get<TicketSplitBill>(`/discover/events/splits/${encodeURIComponent(code)}/`)
  },
  claimSplitShare(code: string, body?: { share_id?: number; name?: string }) {
    return client.post<TicketSplitBill>(`/discover/events/splits/${encodeURIComponent(code)}/claim/`, body ?? {})
  },
  /** Record venue spend to earn loyalty points; optional gift voucher at the event. */
  recordSpend(
    ref: string,
    body: {
      amount: number
      merchant_label?: string
      gift_voucher_code?: string
      ticket_code?: string
    },
  ) {
    return client.post(`/discover/events/${encodeURIComponent(ref)}/spend/`, body)
  },
  initiatePayment(body: {
    event_ticket_purchase_id: number
    amount: number
    redirect_url?: string
    cancel_url?: string
  }) {
    return client.post<{
      payment_ref?: string
      payment_gateway_url?: string
      ticket_code?: string
    }>('/payments/selcom/event-tickets/initiate/', body)
  },
  initiateSplitPayment(body: {
    split_share_id: number
    redirect_url?: string
    cancel_url?: string
  }) {
    return client.post<{
      payment_ref?: string
      payment_gateway_url?: string
      split_share_id?: number
      share_code?: string
      amount?: number
    }>('/payments/selcom/event-tickets/split-initiate/', body)
  },
}
