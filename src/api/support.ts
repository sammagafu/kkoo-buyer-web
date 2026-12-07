/**
 * Public contact, customer support tickets, data-deletion requests,
 * and self-serve permanent account deletion API helpers.
 */
import client from './client'

export interface PublicContactInfo {
  whatsapp_business_number: string
  whatsapp_business_number_display: string
  whatsapp_business_number_digits: string
  whatsapp_href: string
  support_email: string
  safety_email: string
  privacy_email: string
  support_phone: string
  support_phone_href: string
  support_hours: string
  office_address: string
  legal_entity: string
  brela_number: string
}

export type SupportCaseCategory =
  | 'general'
  | 'order_issue'
  | 'payment_refund'
  | 'ride_issue'
  | 'seller_onboarding'
  | 'rider_onboarding'
  | 'safety_report'
  | 'data_deletion'
  | 'partial_data_deletion'
  | 'city_waitlist'
  | 'ugc_report'
  | 'order'
  | 'payment'
  | 'ride'
  | 'account'
  | 'delivery'
  | 'other'

export type SupportCaseChannel =
  | 'web'
  | 'mobile_app'
  | 'in_app'
  | 'whatsapp'
  | 'email'
  | 'phone'
  | 'ios'
  | 'android'

export interface SupportCasePayload {
  name?: string
  email?: string
  phone?: string
  category?: SupportCaseCategory | string
  subject?: string
  description?: string
  order_number?: string
  channel?: SupportCaseChannel | string
}

export interface SupportCaseCreatedResponse {
  id: number
  case_number: string
  status: string
  category: string
  message: string
}

export interface SupportCaseNote {
  id: number
  body: string
  created_at: string
}

export interface MySupportCase {
  id: number
  case_number: string
  status: string
  priority: string
  channel: string
  category: string
  subject: string
  description: string
  order_number?: string
  resolved_at?: string | null
  resolution_note?: string
  notes: SupportCaseNote[]
  created_at: string
  updated_at: string
}

export interface MySupportCasesResponse {
  results: MySupportCase[]
  count: number
}

export type DataDeletionScope = 'full_account' | 'partial_data'

export interface DataDeletionRequestPayload {
  name?: string
  email?: string
  phone?: string
  scope: DataDeletionScope
  details?: string
  app_name?: string
}

export interface DataDeletionRequestResponse {
  id: number
  case_number: string
  status: string
  scope: DataDeletionScope
  message: string
}

export interface DeleteAccountPayload {
  reason?: string
  confirm_text: 'DELETE'
  confirm: true
}

export interface DeleteAccountResponse {
  deleted: boolean
  account_status: string
  deleted_at: string
  case_number?: string
  message: string
}

export async function fetchPublicContact(): Promise<PublicContactInfo> {
  return client.get<PublicContactInfo>('/public/contact/').then((r) => r.data)
}

export async function submitSupportCase(
  payload: SupportCasePayload,
): Promise<SupportCaseCreatedResponse> {
  return client.post<SupportCaseCreatedResponse>('/support/cases/', payload).then((r) => r.data)
}

export async function listMySupportCases(): Promise<MySupportCasesResponse> {
  return client.get<MySupportCasesResponse>('/support/cases/mine/').then((r) => r.data)
}

export async function submitDataDeletionRequest(
  payload: DataDeletionRequestPayload,
): Promise<DataDeletionRequestResponse> {
  return client
    .post<DataDeletionRequestResponse>('/support/data-deletion/', payload)
    .then((r) => r.data)
}

export async function deleteMyAccountPermanently(
  payload: DeleteAccountPayload,
): Promise<DeleteAccountResponse> {
  return client.post<DeleteAccountResponse>('/auth/delete-account/', payload).then((r) => r.data)
}
