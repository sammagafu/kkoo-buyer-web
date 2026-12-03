import { ref } from 'vue'
import { healthApi } from '@/api'

const isMockPayments = ref(true)
const paymentMode = ref<'MOCK' | 'LIVE' | string>('MOCK')
const testReceipts = ref(true)
const loaded = ref(false)
let inflight: Promise<void> | null = null

export function usePaymentMode() {
  async function loadPaymentMode(force = false) {
    if (loaded.value && !force) return
    if (inflight && !force) return inflight
    inflight = (async () => {
      try {
        const { data } = await healthApi.getHealth()
        const payload = (data ?? {}) as Record<string, unknown>
        const mode = String(payload.payment_mode ?? '').toUpperCase()
        const mockFlag =
          payload.is_mock === true ||
          mode === 'MOCK' ||
          payload.test_receipts === true
        paymentMode.value = mode || (mockFlag ? 'MOCK' : 'LIVE')
        isMockPayments.value = mockFlag
        testReceipts.value = payload.test_receipts === true || mockFlag
        loaded.value = true
      } catch {
        // Keep safe default (test mode disclosure stays visible rather than overclaiming live payouts).
      } finally {
        inflight = null
      }
    })()
    return inflight
  }

  return {
    isMockPayments,
    paymentMode,
    testReceipts,
    loadPaymentMode,
  }
}
