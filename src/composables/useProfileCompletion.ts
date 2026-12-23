import { ref, computed, onMounted } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { userApi, sellerDocumentsApi } from '@/api'

const PROFILE_BANNER_DISMISSED_KEY = 'kkoo_profile_completion_banner_dismissed'

const FIELD_LABELS: Record<string, string> = {
  business_name: 'Business name',
  tin_number: 'TIN number',
  business_license_number: 'Business license number',
  business_license_expiry: 'Business license expiry',
  contact_phone: 'Contact phone',
  contact_email: 'Contact email',
  business_address: 'Business address',
  whatsapp_number: 'WhatsApp number',
  business_license: 'Business license document',
  tax_certificate: 'Tax / TIN certificate',
  financial_reports: 'Financial reports',
  address_proof: 'Address proof',
}

function labelFor(code: string): string {
  return FIELD_LABELS[code] ?? code.replace(/_/g, ' ')
}

/**
 * Profile completion for sellers (seller profile + KYC docs) and other users (me: name, phone, email).
 * Returns percentage (0–100), route to profile page, and whether to show the update banner.
 */
export function useProfileCompletion() {
  const auth = useAuthStore()
  const loading = ref(true)
  const percentage = ref(100)
  const kycComplete = ref(true)
  const missingItems = ref<string[]>([])
  const profileRoute = ref<RouteLocationRaw>({ name: 'account.profile' })
  const profileLabel = ref('Profile')

  const dismissed = ref(false)
  try {
    dismissed.value = sessionStorage.getItem(PROFILE_BANNER_DISMISSED_KEY) === '1'
  } catch {}

  const showBanner = computed(() => {
    return !dismissed.value && percentage.value < 100 && !loading.value
  })

  /** Show profile completion in TopBar whenever profile is incomplete (no dismiss). */
  const showInTopBar = computed(() => !loading.value && percentage.value < 100)

  /** Unwrapped for template use (router-link :to). */
  const profileRouteTo = computed<RouteLocationRaw>(() => profileRoute.value)
  const profileLabelLower = computed(() => profileLabel.value.toLowerCase())

  function dismiss() {
    dismissed.value = true
    try {
      sessionStorage.setItem(PROFILE_BANNER_DISMISSED_KEY, '1')
    } catch {}
  }

  function filled(s: unknown): boolean {
    return typeof s === 'string' && s.trim().length > 0
  }

  function applySellerDetails(details: Record<string, unknown>) {
    if (details.kyc_complete === true) {
      percentage.value = 100
      kycComplete.value = true
      missingItems.value = []
      return
    }
    kycComplete.value = false
    const requiredFields =
      (details.required_kyc_profile_fields as string[] | undefined) ??
      (details.required_profile_fields as string[] | undefined) ??
      []
    const missingFields =
      (details.missing_kyc_profile_fields as string[] | undefined) ??
      (details.missing_profile_fields as string[] | undefined) ??
      []
    const requiredDocs =
      (details.required_kyc_document_types as string[] | undefined) ??
      (details.required_document_types as string[] | undefined) ??
      []
    const missingDocs =
      (details.missing_kyc_document_types as string[] | undefined) ??
      (details.missing_document_types as string[] | undefined) ??
      []

    const required = requiredFields.length + requiredDocs.length
    const missing = missingFields.length + missingDocs.length
    const total = required || 1
    const completed = Math.max(0, total - missing)
    percentage.value = Math.min(100, Math.round((completed / total) * 100))
    missingItems.value = [
      ...missingFields.map(labelFor),
      ...missingDocs.map((d) => `${labelFor(d)} (approved upload)`),
    ]
  }

  onMounted(async () => {
    loading.value = true
    percentage.value = 100
    kycComplete.value = true
    missingItems.value = []
    try {
      if (auth.isSeller) {
        profileRoute.value = { name: 'account.profile' }
        profileLabel.value = 'Seller profile'
        const detailsRes = await userApi.getSellerProfileDetails().catch(() => null)
        const details = detailsRes?.data
        if (details && typeof details === 'object') {
          applySellerDetails(details as Record<string, unknown>)
        } else {
          const [profileRes, docsRes] = await Promise.all([
            userApi.getSellerProfile().catch(() => ({ data: {} })),
            sellerDocumentsApi.list().catch(() => ({ data: [] })),
          ])
          const p = (profileRes.data ?? {}) as Record<string, unknown>
          const docs = Array.isArray(docsRes.data)
            ? docsRes.data
            : ((docsRes.data as { results?: unknown[] })?.results ?? [])
          const checks: { ok: boolean; label: string }[] = [
            { ok: filled(p.business_name), label: labelFor('business_name') },
            { ok: filled(p.tin_number), label: labelFor('tin_number') },
            {
              ok: filled(p.business_license_number),
              label: labelFor('business_license_number'),
            },
            {
              ok: !!p.business_license_expiry,
              label: labelFor('business_license_expiry'),
            },
            { ok: filled(p.contact_phone), label: labelFor('contact_phone') },
            { ok: filled(p.contact_email), label: labelFor('contact_email') },
            {
              ok: filled(p.business_address),
              label: labelFor('business_address'),
            },
            {
              ok: filled(p.whatsapp_number),
              label: labelFor('whatsapp_number'),
            },
            {
              ok: (docs as { status?: string }[]).some(
                (d) => String(d.status || '').toLowerCase() === 'approved',
              ),
              label: 'At least one approved KYC document',
            },
          ]
          const completed = checks.filter((c) => c.ok).length
          percentage.value = Math.round((completed / checks.length) * 100)
          kycComplete.value = completed === checks.length
          missingItems.value = checks.filter((c) => !c.ok).map((c) => c.label)
        }
      } else {
        profileRoute.value = { name: 'account.profile' }
        profileLabel.value = 'Account profile'
        const u = auth.user
        const checks: { ok: boolean; label: string }[] = [
          { ok: filled(u?.first_name), label: 'First name' },
          { ok: filled(u?.last_name), label: 'Last name' },
          { ok: filled(u?.phone_number), label: 'Phone number' },
          { ok: filled(u?.email), label: 'Email' },
        ]
        const completed = checks.filter((c) => c.ok).length
        percentage.value = Math.round((completed / checks.length) * 100)
        kycComplete.value = completed === checks.length
        missingItems.value = checks.filter((c) => !c.ok).map((c) => c.label)
      }
    } catch {
      percentage.value = 100
      kycComplete.value = true
      missingItems.value = []
    } finally {
      loading.value = false
    }
  })

  return {
    loading,
    percentage,
    kycComplete,
    missingItems,
    profileRoute: profileRouteTo,
    profileLabel,
    profileLabelLower,
    showBanner,
    showInTopBar,
    dismiss,
  }
}
