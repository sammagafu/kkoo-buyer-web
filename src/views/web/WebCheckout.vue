<template>
  <div class="buyer-xp buyer-xp--wide webcheckout-page">
    <header class="buyer-page-head">
      <h1 class="buyer-page-head__title">{{ t('buyerXp.checkout.title') }}</h1>
      <p class="buyer-page-head__meta">{{ t('buyerXp.checkout.meta') }}</p>
    </header>

    <nav class="webcheckout-steps" :aria-label="t('buyerXp.checkout.checkoutProgressLabel')">
      <ol class="webcheckout-steps__list">
        <li
          v-for="step in checkoutSteps"
          :key="step.id"
          class="webcheckout-steps__item"
          :class="{
            'is-done': stepStatus(step.id) === 'done',
            'is-current': stepStatus(step.id) === 'current',
          }"
        >
          <span class="webcheckout-steps__dot" aria-hidden="true" />
          <span class="webcheckout-steps__label">{{ step.label }}</span>
        </li>
      </ol>
    </nav>

    <b-alert v-if="!isAuthenticated" variant="warning" show class="mb-3">
      <p class="mb-2 mb-md-0">{{ t('auth.checkoutSignInPrompt') }}</p>
      <div class="buyer-btn-row mt-2">
        <KkooAccountButton variant="primary" size="sm" redirect-from="/checkout" force-sign-in />
      </div>
    </b-alert>

    <section class="buyer-detail-card webcheckout-card">
      <div class="webcheckout-block">
        <header class="webcheckout-block__head">
          <h2 class="webcheckout-block__title">{{ t('buyerXp.checkout.deliveryKicker') }}</h2>
          <button
            type="button"
            class="buyer-venue__chip"
            :disabled="loadingAddresses"
            @click="loadAddresses"
          >
            <Icon icon="solar:refresh-bold" /> {{ t('buyerXp.checkout.reload') }}
          </button>
        </header>
        <p v-if="fulfillmentLabel" class="webcheckout-block__meta">{{ fulfillmentLabel }}</p>

        <p v-if="loadingAddresses" class="text-muted small mb-3">{{ t('buyerXp.checkout.loadingAddresses') }}</p>

        <b-form-group v-if="addressOptions.length" :label="t('buyerXp.checkout.savedAddress')" label-for="address" class="mb-3">
          <b-form-select
            id="address"
            v-model="selectedAddressId"
            :options="addressSelectOptions"
            :disabled="!isAuthenticated"
          />
        </b-form-group>

        <b-form-group
          v-if="needsDeliveryLocation"
          :label="addressOptions.length ? t('buyerXp.checkout.orDeliveryLocation') : t('buyerXp.checkout.deliveryLocation')"
          label-for="delivery-text"
          class="mb-3"
        >
          <b-form-input
            id="delivery-text"
            v-model="deliveryLocationText"
            type="text"
            :placeholder="t('buyerXp.checkout.deliveryPlaceholder')"
            :disabled="!isAuthenticated"
          />
        </b-form-group>

        <div v-if="needsDeliveryLocation" class="mb-3">
          <p class="webcheckout-block__meta mb-2">{{ t('buyerXp.checkout.fleetHint') }}</p>
          <div class="buyer-btn-row">
            <button
              type="button"
              class="buyer-venue__chip"
              :class="{ 'buyer-venue__chip--primary': deliveryType === 'normal' }"
              @click="deliveryType = 'normal'"
            >
              {{ standardDeliveryLabel }} · {{ formatMoney(standardFee) }}
            </button>
            <button
              type="button"
              class="buyer-venue__chip"
              :class="{ 'buyer-venue__chip--primary': deliveryType === 'express' }"
              :disabled="!expressEligible"
              @click="deliveryType = 'express'"
            >
              {{ t('buyerXp.checkout.express') }}
              ·
              {{ expressEligible ? formatMoney(expressFee) : t('buyerXp.checkout.expressUnavailable') }}
            </button>
          </div>
          <p v-if="expressEligible" class="small text-muted mt-2 mb-0">{{ t('buyerXp.checkout.expressHint') }}</p>
        </div>

        <div v-if="fulfillmentType === 'dine_in'" class="mb-0">
          <SeatCountPicker
            v-model="partySize"
            :label="t('buyerXp.checkout.partySize')"
            :max-seats="32"
            allow-above-max
            :above-max-limit="200"
          />
        </div>
      </div>

      <div v-if="hasPreorderItems" class="webcheckout-block">
        <b-alert variant="warning" show class="mb-0">
          <p class="mb-1 fw-semibold">{{ t('buyerXp.checkout.preorderTitle') }}</p>
          <p class="mb-2 small">{{ t('buyerXp.checkout.preorderHint') }}</p>
          <b-form-group :label="t('buyerXp.checkout.scheduledFor')" class="mb-0">
            <b-form-input v-model="scheduledFor" type="date" :disabled="!isAuthenticated" />
          </b-form-group>
        </b-alert>
      </div>

      <div class="webcheckout-block">
        <h2 class="webcheckout-block__title mb-3">{{ t('buyerXp.checkout.payment') }}</h2>
        <b-alert v-if="isMockMode" variant="info" show class="mb-3 py-2 px-3 small">
          <strong>Test mode:</strong> Online payments are simulated — no real mobile-money or card charge will be made.
        </b-alert>
        <p v-if="paymentMethodsLoading" class="text-muted small mb-2">{{ t('buyerXp.checkout.loadingPayments') }}</p>
        <p v-else-if="paymentSelectOptions.length === 0" class="text-muted small mb-2">
          {{ t('buyerXp.checkout.noPaymentMethods') }}
        </p>
        <b-form-select
          v-else
          id="payment"
          v-model="paymentMethod"
          :options="paymentSelectOptions"
          :disabled="!isAuthenticated || paymentSelectOptions.length === 0"
        />
      </div>

      <div class="webcheckout-block webcheckout-block--muted">
        <button
          type="button"
          class="webcheckout-extras-toggle"
          :aria-expanded="showExtras"
          @click="showExtras = !showExtras"
        >
          <span>
            {{ showExtras ? t('buyerXp.checkout.hideExtras') : t('buyerXp.checkout.showExtras') }}
            <span v-if="usableScratchCards.length" class="webcheckout-scratch-badge ms-1">
              {{ usableScratchCards.length }} reward{{ usableScratchCards.length === 1 ? '' : 's' }}
            </span>
          </span>
          <Icon :icon="showExtras ? 'solar:alt-arrow-up-linear' : 'solar:alt-arrow-down-linear'" aria-hidden="true" />
        </button>
        <div v-if="showExtras" class="webcheckout-extras">
          <div v-if="usableScratchCards.length" class="webcheckout-scratch mb-3">
            <p class="webcheckout-scratch__title mb-2">Your scratch card vouchers</p>
            <div class="webcheckout-scratch__list">
              <div
                v-for="card in usableScratchCards"
                :key="card.id"
                class="webcheckout-scratch__item"
                :class="{
                  'is-applied': giftVoucherCode.trim().toUpperCase() === (card.code || '').toUpperCase() && voucherAppliedAmount > 0,
                  'is-ineligible': isScratchCardBelowMin(card),
                }"
              >
                <div class="webcheckout-scratch__info">
                  <strong class="webcheckout-scratch__reward">{{ formatScratchCardReward(card) }}</strong>
                  <div v-if="scratchCardRuleSummary(card)" class="webcheckout-scratch__rules">
                    {{ scratchCardRuleSummary(card) }}
                  </div>
                  <code class="webcheckout-scratch__code">{{ card.code }}</code>
                </div>
                <button
                  type="button"
                  class="buyer-venue__chip"
                  :class="{ 'buyer-venue__chip--primary': !isScratchCardBelowMin(card) }"
                  :disabled="applyingVoucher || isScratchCardBelowMin(card)"
                  @click="applyScratchCardVoucher(card)"
                >
                  {{
                    giftVoucherCode.trim().toUpperCase() === (card.code || '').toUpperCase() && voucherAppliedAmount > 0
                      ? 'Applied ✓'
                      : isScratchCardBelowMin(card)
                        ? 'Min not met'
                        : 'Apply'
                  }}
                </button>
              </div>
            </div>
          </div>
          <b-form-group :label="t('buyerXp.checkout.giftVoucher')" label-for="gift-voucher" class="mb-3">
            <div class="d-flex gap-2">
              <b-form-input
                id="gift-voucher"
                v-model="giftVoucherCode"
                type="text"
                :placeholder="t('buyerXp.checkout.giftVoucherPlaceholder')"
                :disabled="!isAuthenticated || applyingVoucher"
                @keyup.enter="applyVoucher"
              />
              <button
                type="button"
                class="buyer-venue__chip buyer-venue__chip--primary"
                :disabled="!isAuthenticated || applyingVoucher || !giftVoucherCode.trim()"
                @click="applyVoucher"
              >
                {{ applyingVoucher ? t('buyerXp.checkout.applyingVoucher') : t('buyerXp.checkout.applyVoucher') }}
              </button>
            </div>
            <p v-if="voucherAppliedAmount > 0" class="small text-success mt-2 mb-0">
              {{ t('buyerXp.checkout.voucherApplied', { amount: formatMoney(voucherAppliedAmount) }) }}
              <button type="button" class="btn btn-link btn-sm p-0 ms-1" @click="clearVoucher">
                {{ t('buyerXp.checkout.clearVoucher') }}
              </button>
            </p>
            <p v-else-if="voucherError" class="small text-danger mt-2 mb-0">{{ voucherError }}</p>
          </b-form-group>
          <b-form-checkbox
            v-if="loyaltyPointsAvailable"
            v-model="useLoyaltyPoints"
            class="mb-2"
            :disabled="!isAuthenticated"
          >
            {{ t('buyerXp.checkout.useLoyaltyPoints', { points: loyaltyBalance }) }}
          </b-form-checkbox>
          <p v-if="loyaltyPointsAvailable" class="small text-muted mb-0">
            {{ t('buyerXp.checkout.loyaltyPolicyNote') }}
          </p>
        </div>
      </div>

      <div v-if="itemCount > 0" class="webcheckout-block webcheckout-summary">
        <h2 class="webcheckout-block__title mb-2">Order summary</h2>
        <dl class="webcheckout-breakdown">
          <div class="webcheckout-breakdown__row">
            <dt>Subtotal ({{ itemCountLabel }})</dt>
            <dd>{{ formatMoney(cartSubtotal) }}</dd>
          </div>
          <div v-if="needsDeliveryLocation" class="webcheckout-breakdown__row">
            <dt>Delivery ({{ deliveryType === 'express' && expressEligible ? t('buyerXp.checkout.express') : standardDeliveryLabel }})</dt>
            <dd>{{ formatMoney(effectiveDeliveryFee) }}</dd>
          </div>
          <div v-if="voucherDiscount > 0" class="webcheckout-breakdown__row webcheckout-breakdown__row--discount">
            <dt>Voucher discount</dt>
            <dd>−{{ formatMoney(voucherDiscount) }}</dd>
          </div>
          <div v-if="pointsDiscount > 0" class="webcheckout-breakdown__row webcheckout-breakdown__row--discount">
            <dt>Loyalty points ({{ pointsToRedeem }} pts)</dt>
            <dd>−{{ formatMoney(pointsDiscount) }}</dd>
          </div>
          <div class="webcheckout-breakdown__row webcheckout-breakdown__row--total">
            <dt>Total</dt>
            <dd>{{ formatMoney(computedGrandTotal) }}</dd>
          </div>
        </dl>
      </div>

      <footer class="webcheckout-footer">
        <div class="webcheckout-footer__summary">
          <span class="webcheckout-footer__count">{{ itemCountLabel }}</span>
          <strong class="webcheckout-footer__total">{{ formatMoney(computedGrandTotal) }}</strong>
        </div>
        <button
          type="button"
          class="webcheckout-footer__cta"
          :disabled="!canPlaceOrder"
          @click="placeOrder"
        >
          {{ placingOrder ? t('buyerXp.checkout.placingOrder') : t('buyerXp.checkout.placeOrder') }}
        </button>
      </footer>

      <p v-if="orderMessage" class="buyer-xp-toast buyer-xp-toast--ok mt-2 mb-0">{{ orderMessage }}</p>
      <div v-if="orderError" class="buyer-xp-toast buyer-xp-toast--err mt-2 mb-0 d-flex align-items-start justify-content-between gap-2">
        <span>{{ orderError }}</span>
        <button type="button" class="btn btn-sm btn-outline-danger" @click="placeOrder">
          {{ t('buyerXp.checkout.retryOrder') }}
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import SeatCountPicker from '@/components/buyer/SeatCountPicker.vue'
import KkooAccountButton from '@/components/auth/KkooAccountButton.vue'
import { addressesApi, ordersUserApi, cartApi, paymentsApi, logisticsPublicApi, logisticsBuyerApi } from '@/api'
import { promotionsApi } from '@/api/promotions'
import { rewardsUserApi } from '@/api/rewards'
import { listMyScratchCards } from '@/api/gamification'
import type { ScratchCard } from '@/types/gamification'
import type { PaymentMethodRow } from '@/api/payments'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from 'vue-i18n'
import { useWebCart, buildSellerConfigs } from '@/composables/useWebCart'
import { useInShopFulfillment } from '@/composables/useInShopFulfillment'
import { catalogPublicApi } from '@/api/catalog'
import { useAddToCart, type CartableProduct } from '@/composables/useAddToCart'
import { setPendingShareCode, takePendingShareCode } from '@/composables/usePendingShareCode'
import {
  clearAttributionSource,
  getAttributionSource,
  type AttributionSource,
} from '@/composables/useAttributionSource'
import { usePaymentMode } from '@/composables/usePaymentMode'
import { formatApiError } from '@/utils/formatApiError'
import type { AddressPayload } from '@/api/addresses'

type FulfillmentType = 'delivery' | 'pickup' | 'dine_in' | ''

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const { itemCount, loadCart, cartItems } = useWebCart()
const { addProduct: addProductToCart } = useAddToCart()
const { fulfillmentMode } = useInShopFulfillment()
const { isMockPayments, loadPaymentMode } = usePaymentMode()
const methodsMockFlag = ref<boolean | null>(null)
const isMockMode = computed(() => (methodsMockFlag.value != null ? methodsMockFlag.value : isMockPayments.value))
const pointsToCashRate = ref(10)

const loadingAddresses = ref(false)
const placingOrder = ref(false)
const paymentMethodsLoading = ref(false)
const orderMessage = ref('')
const orderError = ref('')
const addresses = ref<AddressPayload[]>([])
const selectedAddressId = ref<number | null>(null)
const deliveryLocationText = ref('')
const partySize = ref(2)
const paymentMethod = ref('')
const paymentMethods = ref<PaymentMethodRow[]>([])
const giftVoucherCode = ref('')
const voucherType = ref<'gift_voucher' | 'discount_code' | ''>('')
const voucherAppliedAmount = ref(0)
const voucherError = ref('')
const applyingVoucher = ref(false)
const useLoyaltyPoints = ref(false)
const loyaltyBalance = ref(0)
const maxLoyaltyPoints = ref(0)
const loyaltyLoading = ref(false)
const scratchCards = ref<ScratchCard[]>([])
const showExtras = ref(false)
const scheduledFor = ref('')
const deliveryType = ref<'normal' | 'express'>('normal')
const standardFee = ref(1500)
const expressFee = ref(3000)
const expressEligible = ref(true)

const isAuthenticated = computed(() => auth.isAuthenticated)

const hasPreorderItems = computed(() => cartItems.value.some((i) => i.isPreorder))
const attributionSource = computed<AttributionSource>(() =>
  getAttributionSource({ routePath: route.path }),
)
const checkoutChannel = computed<'marketplace' | 'microsite'>(() => {
  if (route.path.toLowerCase().includes('/store/')) return 'microsite'
  if (typeof window !== 'undefined') {
    const host = window.location.hostname.toLowerCase()
    if (
      host.endsWith('.kkooapp.co.tz') &&
      host !== 'www.kkooapp.co.tz' &&
      host !== 'api.kkooapp.co.tz' &&
      host !== 'biz.kkooapp.co.tz' &&
      host !== 'admin.kkooapp.co.tz' &&
      host !== 'app.kkooapp.co.tz'
    ) {
      return 'microsite'
    }
  }
  return 'marketplace'
})

const loyaltyPointsAvailable = computed(
  () => isAuthenticated.value && loyaltyBalance.value >= 100 && maxLoyaltyPoints.value >= 100,
)

function checkoutVertical(): string {
  const path = route.path.toLowerCase()
  if (path.includes('/eats') || path.includes('/restaurant')) return 'food'
  if (path.includes('/grocery')) return 'grocery'
  return 'marketplace'
}

async function loadLoyalty() {
  if (!isAuthenticated.value) return
  loyaltyLoading.value = true
  try {
    const { data } = await rewardsUserApi.getBalance()
    loyaltyBalance.value = Math.round(data?.available_balance ?? data?.total_balance ?? 0)
    await refreshLoyaltyQuote()
  } catch {
    loyaltyBalance.value = Math.round(auth.user?.loyalty_points_balance ?? 0)
  } finally {
    loyaltyLoading.value = false
  }
}

async function refreshLoyaltyQuote() {
  if (!isAuthenticated.value || loyaltyBalance.value < 100) {
    maxLoyaltyPoints.value = 0
    return
  }
  const subtotal = cartItems.value.reduce((sum, item) => {
    if (item.total_price != null) return sum + Number(item.total_price)
    const price = Number(item.product?.base_price ?? item.product?.price ?? 0)
    return sum + price * Number(item.quantity ?? 1)
  }, 0)
  if (subtotal <= 0) {
    maxLoyaltyPoints.value = 0
    return
  }
  try {
    const { data } = await rewardsUserApi.quoteRedemption({
      vertical: checkoutVertical(),
      subtotal,
      fees: 0,
    })
    const quoteObj = data as Record<string, unknown> | undefined
    if (quoteObj?.points_to_cash_rate != null && Number(quoteObj.points_to_cash_rate) > 0) {
      pointsToCashRate.value = Number(quoteObj.points_to_cash_rate)
    }
    if (data?.eligible) {
      maxLoyaltyPoints.value = Math.floor(Number(data.max_points_usable ?? 0))
    } else {
      maxLoyaltyPoints.value = 0
    }
  } catch {
    maxLoyaltyPoints.value = loyaltyBalance.value
  }
}

const fulfillmentType = computed<FulfillmentType>(() => {
  const raw = String(route.query.fulfillment || fulfillmentMode.value || '').toLowerCase()
  if (raw === 'delivery' || raw === 'pickup' || raw === 'dine_in') return raw
  return ''
})

const needsDeliveryLocation = computed(() => fulfillmentType.value === 'delivery')

const fulfillmentLabel = computed(() => {
  switch (fulfillmentType.value) {
    case 'delivery':
      return t('buyerXp.checkout.fulfillmentDelivery')
    case 'pickup':
      return t('buyerXp.checkout.fulfillmentPickup')
    case 'dine_in':
      return t('buyerXp.checkout.fulfillmentDineIn')
    default:
      return ''
  }
})

const addressOptions = computed(() =>
  addresses.value
    .filter((a) => a.id != null)
    .map((a) => ({
      value: a.id as number,
      text: [a.street, a.district, a.region].filter(Boolean).join(', ') || 'Address',
    })),
)

const addressSelectOptions = computed(() => [
  { value: null, text: needsDeliveryLocation.value ? 'Choose a saved address (optional)' : 'No saved address' },
  ...addressOptions.value,
])

const paymentSelectOptions = computed(() =>
  paymentMethods.value
    .filter((m) => m.is_enabled !== false)
    .map((m, i) => {
      const rawLabel = m.label || m.code
      const isSelcom =
        String(m.code || '').toLowerCase() === 'selcom' ||
        String(m.provider || '').toLowerCase() === 'selcom' ||
        rawLabel.toLowerCase().includes('selcom')
      const baseLabel = isSelcom ? 'Pay with Mobile or Card' : rawLabel
      const suffix = isMockMode.value
        ? 'Simulated test mode (no real charge)'
        : i === 0
          ? t('buyerXp.checkout.paymentRecommended')
          : ''
      return {
        value: m.code,
        text: suffix ? `${baseLabel} · ${suffix}` : baseLabel,
      }
    }),
)

const selectedPaymentMethod = computed(() =>
  paymentMethods.value.find((m) => m.code === paymentMethod.value),
)

const selectedDeliveryFee = computed(() =>
  deliveryType.value === 'express' && expressEligible.value ? expressFee.value : standardFee.value,
)

const hasHotFoodItems = computed(() => {
  if (checkoutVertical() === 'food') return true
  return cartItems.value.some((item) => {
    const title = String(item.product?.title ?? '').toLowerCase()
    const channel = String((item as Record<string, unknown>).channel ?? '').toLowerCase()
    return channel === 'food' || /pizza|chicken|burger|biryani|pilau|ugali|chapati|salad|pasta|grill/.test(title)
  })
})

const standardDeliveryLabel = computed(() =>
  hasHotFoodItems.value ? 'Standard delivery (same day)' : t('buyerXp.checkout.standardEv'),
)

const cartSubtotal = computed(() =>
  cartItems.value.reduce((sum, item) => {
    if (item.total_price != null) return sum + Number(item.total_price)
    const price = Number(item.product?.base_price ?? item.product?.price ?? 0)
    return sum + price * Number(item.quantity ?? 1)
  }, 0),
)

const effectiveDeliveryFee = computed(() =>
  needsDeliveryLocation.value && itemCount.value > 0 ? selectedDeliveryFee.value : 0,
)

const voucherDiscount = computed(() =>
  Math.max(0, Math.min(cartSubtotal.value, Number(voucherAppliedAmount.value) || 0)),
)

const pointsToRedeem = computed(() => {
  if (!useLoyaltyPoints.value || maxLoyaltyPoints.value <= 0) return 0
  return Math.min(maxLoyaltyPoints.value, loyaltyBalance.value)
})

const pointsDiscount = computed(() => {
  if (pointsToRedeem.value <= 0) return 0
  const remainingSubtotal = Math.max(0, cartSubtotal.value - voucherDiscount.value)
  const rawValue = pointsToRedeem.value * pointsToCashRate.value
  return Math.max(0, Math.min(remainingSubtotal, rawValue))
})

const computedGrandTotal = computed(() =>
  Math.max(0, cartSubtotal.value - voucherDiscount.value - pointsDiscount.value) + effectiveDeliveryFee.value,
)

const itemCountLabel = computed(() =>
  itemCount.value === 1 ? '1 item' : `${itemCount.value} items`,
)

const usableScratchCards = computed(() => {
  const now = Date.now()
  return scratchCards.value.filter((card) => {
    if (!card.is_scratched || card.is_used || !card.code) return false
    if (card.expires_at) {
      const exp = Date.parse(card.expires_at)
      if (!Number.isNaN(exp) && exp < now) return false
    }
    return (
      card.reward_type === 'fixed_discount' ||
      card.reward_type === 'discount_percent' ||
      card.reward_type === 'free_delivery' ||
      card.reward_type === 'wallet_credit'
    )
  })
})

function formatScratchCardReward(card: ScratchCard): string {
  const value = Number(card.reward_value) || 0
  if (card.reward_type === 'fixed_discount' || card.reward_type === 'wallet_credit') {
    return `${formatMoney(value)} OFF`
  }
  if (card.reward_type === 'discount_percent') {
    return `${value}% OFF`
  }
  if (card.reward_type === 'free_delivery') {
    return 'Free Delivery'
  }
  return 'Reward'
}

function scratchCardRuleSummary(card: ScratchCard): string {
  const parts: string[] = []
  if (card.max_discount_amount && card.max_discount_amount > 0) {
    parts.push(`Up to ${formatMoney(card.max_discount_amount)}`)
  }
  if (card.min_order_amount && card.min_order_amount > 0) {
    parts.push(`Min order ${formatMoney(card.min_order_amount)}`)
  }
  return parts.join(' · ')
}

function isScratchCardBelowMin(card: ScratchCard): boolean {
  return Boolean(card.min_order_amount && card.min_order_amount > 0 && cartSubtotal.value < card.min_order_amount)
}

async function loadScratchCards() {
  if (!isAuthenticated.value) {
    scratchCards.value = []
    return
  }
  try {
    const cards = await listMyScratchCards()
    scratchCards.value = Array.isArray(cards) ? cards : []
  } catch {
    scratchCards.value = []
  }
}

async function applyScratchCardVoucher(card: ScratchCard) {
  if (!card.code) return
  giftVoucherCode.value = card.code
  await applyVoucher()
}

function formatMoney(v: number) {
  return `TZS ${Math.round(Number(v) || 0).toLocaleString('en-US')}`
}

function clearVoucher() {
  giftVoucherCode.value = ''
  voucherType.value = ''
  voucherAppliedAmount.value = 0
  voucherError.value = ''
}

async function applyVoucher() {
  voucherError.value = ''
  voucherAppliedAmount.value = 0
  voucherType.value = ''
  const code = giftVoucherCode.value.trim()
  if (!code || !isAuthenticated.value) return
  applyingVoucher.value = true
  try {
    const orderAmount = cartItems.value.reduce((sum, i) => {
      if (i.total_price != null) return sum + Number(i.total_price)
      const unit = Number(i.product?.price ?? i.product?.base_price ?? 0)
      return sum + unit * Number(i.quantity ?? 1)
    }, 0)
    const { data } = await promotionsApi.apply(code, orderAmount)
    const amount = Number(data?.discount_amount ?? 0)
    if (data?.valid && amount > 0) {
      giftVoucherCode.value = String(data.code ?? code)
      voucherAppliedAmount.value = amount
      voucherType.value = data.type === 'gift_voucher' ? 'gift_voucher' : 'discount_code'
      showExtras.value = true
      return
    }
    voucherError.value = t('buyerXp.checkout.voucherInvalid')
  } catch (e: unknown) {
    voucherError.value = formatApiError(e, t('buyerXp.checkout.voucherInvalid'))
  } finally {
    applyingVoucher.value = false
  }
}

async function refreshDeliveryQuote() {
  if (!needsDeliveryLocation.value) return
  const addr = addresses.value.find((a) => a.id === selectedAddressId.value)
  try {
    const { data } = await logisticsPublicApi.deliveryQuote({
      lat: addr?.latitude,
      lng: addr?.longitude,
    })
    const std = Number(data?.standard_fee ?? data?.total_fee ?? 1500)
    standardFee.value = std
    expressFee.value = Number(data?.express_fee ?? Math.max(3000, Math.round((std * 1.5) / 100) * 100))
    expressEligible.value = data?.express_eligible !== false && data?.serviceable !== false
    if (deliveryType.value === 'express' && !expressEligible.value) {
      deliveryType.value = 'normal'
    }
  } catch {
    standardFee.value = 1500
    expressFee.value = 3000
    expressEligible.value = true
  }
}

const canPlaceOrder = computed(() => {
  if (!isAuthenticated.value || placingOrder.value || itemCount.value === 0) return false
  if (paymentSelectOptions.value.length === 0) return false
  if (needsDeliveryLocation.value) {
    return Boolean(selectedAddressId.value || deliveryLocationText.value.trim())
  }
  if (fulfillmentType.value === 'dine_in') {
    return partySize.value >= 1 && partySize.value <= 200
  }
  return true
})

const deliveryReady = computed(() => {
  if (needsDeliveryLocation.value) {
    return Boolean(selectedAddressId.value || deliveryLocationText.value.trim())
  }
  if (fulfillmentType.value === 'dine_in') {
    return partySize.value >= 1
  }
  return true
})

const checkoutSteps = computed(() => [
  { id: 'cart' as const, label: t('buyerXp.checkout.stepCart') },
  { id: 'delivery' as const, label: t('buyerXp.checkout.stepDelivery') },
  { id: 'pay' as const, label: t('buyerXp.checkout.stepPay') },
])

type StepId = 'cart' | 'delivery' | 'pay'

function stepStatus(id: StepId): 'done' | 'current' | 'todo' {
  const cartDone = itemCount.value > 0
  const deliveryDone = cartDone && isAuthenticated.value && deliveryReady.value
  const payDone = Boolean(orderMessage.value)

  if (id === 'cart') {
    return cartDone ? 'done' : 'current'
  }
  if (id === 'delivery') {
    if (deliveryDone) return 'done'
    if (cartDone) return 'current'
    return 'todo'
  }
  if (payDone) return 'done'
  if (deliveryDone || (cartDone && isAuthenticated.value && !needsDeliveryLocation.value)) return 'current'
  return 'todo'
}

async function loadAddresses() {
  loadingAddresses.value = true
  orderError.value = ''
  try {
    const { data } = await addressesApi.list()
    addresses.value = (data?.results as AddressPayload[]) ?? []
    const defaultAddr = addresses.value.find((a) => a.is_default) ?? addresses.value[0]
    selectedAddressId.value = defaultAddr?.id ?? null
  } catch (e: unknown) {
    orderError.value = formatApiError(e, 'Could not load addresses.')
  } finally {
    loadingAddresses.value = false
  }
}

async function loadPaymentMethods() {
  if (!isAuthenticated.value) return
  paymentMethodsLoading.value = true
  try {
    const { data } = await paymentsApi.listMethods({ country_code: 'TZ' })
    const rawResp = data as Record<string, unknown> | undefined
    if (typeof rawResp?.is_mock === 'boolean') {
      methodsMockFlag.value = rawResp.is_mock
    } else if (typeof rawResp?.payment_mode === 'string') {
      methodsMockFlag.value = rawResp.payment_mode.toUpperCase() === 'MOCK'
    }
    // Only methods the backend marks enabled — never invent a local list.
    // Checkout is mobile-money / online aggregator only (no cash, wallet, COD).
    paymentMethods.value = (data?.results ?? []).filter((m) => {
      if (m.is_enabled === false || !m.code) return false
      const code = String(m.code).toLowerCase()
      if (
        code === 'wallet' ||
        code === 'kkoo_wallet' ||
        code === 'deposit_balance' ||
        code === 'cash' ||
        code === 'cod' ||
        code === 'pay_on_delivery' ||
        code === 'cash_plus_points'
      ) {
        return false
      }
      return (
        m.kind === 'online' ||
        m.provider === 'selcom' ||
        code === 'selcom' ||
        code === 'mobile_money' ||
        code === 'mpesa'
      )
    })
    const preferred =
      paymentMethods.value.find((m) => m.code === 'selcom') ??
      paymentMethods.value.find((m) => m.provider === 'selcom' || m.kind === 'online') ??
      paymentMethods.value[0]
    if (preferred?.code) {
      paymentMethods.value = [
        preferred,
        ...paymentMethods.value.filter((m) => m.code !== preferred.code),
      ]
      paymentMethod.value = preferred.code
    } else {
      paymentMethod.value = ''
    }
  } catch {
    paymentMethods.value = []
    paymentMethod.value = ''
  } finally {
    paymentMethodsLoading.value = false
  }
}

async function placeOrder() {
  orderError.value = ''
  orderMessage.value = ''

  if (!canPlaceOrder.value) {
    if (needsDeliveryLocation.value) {
      orderError.value = 'Add a saved address or type a delivery location.'
    } else if (fulfillmentType.value === 'dine_in') {
      orderError.value = 'Enter a valid party size (1–200).'
    } else if (itemCount.value === 0) {
      orderError.value = 'Your cart is empty.'
    }
    return
  }

  placingOrder.value = true
  try {
    const payload: Parameters<typeof ordersUserApi.create>[0] = {
      payment_method: paymentMethod.value,
      idempotency_key: crypto.randomUUID(),
      channel: checkoutChannel.value,
      attribution_source: attributionSource.value,
    }
    if (scheduledFor.value.trim()) {
      payload.scheduled_for = scheduledFor.value.trim()
    }

    if (selectedAddressId.value) {
      payload.delivery_address_id = selectedAddressId.value
    } else if (deliveryLocationText.value.trim()) {
      payload.delivery_location_text = deliveryLocationText.value.trim()
    }

    if (fulfillmentType.value) {
      payload.fulfillment_type = fulfillmentType.value
    }
    if (fulfillmentType.value === 'dine_in') {
      payload.party_size = partySize.value
    }

    if (giftVoucherCode.value.trim()) {
      if (voucherType.value === 'discount_code') {
        payload.discount_code = giftVoucherCode.value.trim()
      } else {
        payload.gift_voucher_code = giftVoucherCode.value.trim()
      }
    }
    if (useLoyaltyPoints.value && maxLoyaltyPoints.value > 0) {
      payload.use_loyalty_points = maxLoyaltyPoints.value
    }
    const shareCode = takePendingShareCode()
    if (shareCode) {
      payload.share_code = shareCode
    }

    const deliveryFeeTotal = needsDeliveryLocation.value ? selectedDeliveryFee.value : 0
    const sellerConfigs = buildSellerConfigs(cartItems.value, {
      fulfillmentType: fulfillmentType.value || undefined,
      deliveryFeeTotal,
    })
    if (sellerConfigs.length) {
      payload.seller_configs = sellerConfigs
    }
    if (needsDeliveryLocation.value) {
      payload.delivery_type = deliveryType.value
      payload.delivery_fee = deliveryFeeTotal
    }

    const { data: order } = await ordersUserApi.create(payload)
    clearAttributionSource()
    const orderId =
      (order as { id?: number })?.id ??
      (order as { order_id?: number })?.order_id
    const orderRef =
      (order as { order_number?: string })?.order_number ??
      (order as { id?: number })?.id
    if (needsDeliveryLocation.value && orderRef != null) {
      try {
        await logisticsBuyerApi.requestDelivery(orderRef)
      } catch {
        // Payment webhook still opens the job to the EV fleet.
      }
    }

    const method = selectedPaymentMethod.value
    if (method?.kind === 'online' && method.is_enabled !== false) {
      const orderRef =
        (order as { id?: number })?.id ??
        (order as { order_number?: string })?.order_number
      if (orderRef != null) {
        try {
          let redirectUrl: string | undefined
          let cancelUrl: string | undefined
          if (orderId != null) {
            const successHref = router.resolve({
              name: 'buyer.order',
              params: { id: String(orderId) },
              query: { placed: '1', payment: 'success' },
            }).href
            const cancelHref = router.resolve({
              name: 'buyer.order',
              params: { id: String(orderId) },
              query: { placed: '1', payment: 'cancelled' },
            }).href
            redirectUrl = new URL(successHref, window.location.origin).toString()
            cancelUrl = new URL(cancelHref, window.location.origin).toString()
          }
          const { data: pay } = await paymentsApi.initiateSelcom(
            orderRef,
            redirectUrl,
            cancelUrl,
          )
          if (pay?.payment_gateway_url) {
            window.location.href = pay.payment_gateway_url
            return
          }
        } catch {
          orderMessage.value = t('buyerXp.checkout.orderPlaced') + ' Online payment could not start — pay on delivery if offered.'
          await cartApi.clear()
          await loadCart()
          if (orderId != null) {
            await router.push({ name: 'buyer.order', params: { id: String(orderId) }, query: { placed: '1' } })
          }
          return
        }
      }
    }

    clearVoucher()
    useLoyaltyPoints.value = false
    await cartApi.clear()
    await loadCart()
    deliveryLocationText.value = ''
    if (orderId != null) {
      await router.push({ name: 'buyer.order', params: { id: String(orderId) }, query: { placed: '1' } })
      return
    }
    orderMessage.value = t('buyerXp.checkout.orderPlaced')
  } catch (e: unknown) {
    const msg = formatApiError(e, t('buyerXp.checkout.couldNotPlace'))
    orderError.value = msg || t('buyerXp.checkout.checkConnection')
  } finally {
    placingOrder.value = false
  }
}

watch(selectedAddressId, (id) => {
  if (id != null) deliveryLocationText.value = ''
  void refreshDeliveryQuote()
})

watch(needsDeliveryLocation, (needs) => {
  if (needs) void refreshDeliveryQuote()
})

watch(cartItems, () => {
  void refreshLoyaltyQuote()
}, { deep: true })

watch(isAuthenticated, (authed) => {
  if (authed) {
    void loadLoyalty()
    void loadScratchCards()
  } else {
    scratchCards.value = []
  }
})

async function seedProductFromQuery() {
  const slug = String(route.query.product ?? '').trim()
  const ref = String(route.query.ref ?? '').trim()
  if (ref) setPendingShareCode(ref)
  if (!slug) return
  try {
    const { data } = await catalogPublicApi.getProductBySlug(slug)
    await addProductToCart(data as CartableProduct, 1)
  } catch (e) {
    orderError.value = formatApiError(e, t('buyerXp.product.notFound'))
  }
  const query = { ...route.query }
  delete query.product
  delete query.ref
  await router.replace({ path: route.path, query })
}

onMounted(() => {
  const promo = String(route.query.promo ?? '').trim()
  if (promo) {
    giftVoucherCode.value = promo
    showExtras.value = true
  }
  void seedProductFromQuery()
    .then(() => loadCart())
    .then(async () => {
      await refreshLoyaltyQuote()
      if (promo && isAuthenticated.value) await applyVoucher()
    })
  void loadAddresses()
  void loadPaymentMethods()
  void loadLoyalty()
  void loadScratchCards()
  void loadPaymentMode()
})
</script>

<style scoped>
.webcheckout-steps {
  margin: 0 0 1.1rem;
}

.webcheckout-steps__list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.webcheckout-steps__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  position: relative;
  text-align: center;
}

.webcheckout-steps__item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 0.4rem;
  left: calc(50% + 0.55rem);
  width: calc(100% - 1.1rem);
  height: 2px;
  background: rgba(92, 48, 143, 0.14);
}

.webcheckout-steps__item.is-done:not(:last-child)::after,
.webcheckout-steps__item.is-current:not(:last-child)::after {
  background: var(--kkoo-secondary, #f7a829);
}

.webcheckout-steps__dot {
  width: 0.85rem;
  height: 0.85rem;
  border-radius: 50%;
  background: rgba(92, 48, 143, 0.14);
  border: 2px solid transparent;
  z-index: 1;
}

.webcheckout-steps__item.is-done .webcheckout-steps__dot {
  background: var(--kkoo-secondary, #f7a829);
}

.webcheckout-steps__item.is-current .webcheckout-steps__dot {
  background: var(--kkoo-primary, #5c308f);
  box-shadow: 0 0 0 3px rgba(92, 48, 143, 0.16);
}

.webcheckout-steps__label {
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: var(--kkoo-text-muted, var(--buyer-muted, #4E455C));
}

.webcheckout-steps__item.is-done .webcheckout-steps__label,
.webcheckout-steps__item.is-current .webcheckout-steps__label {
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-card {
  padding: 0;
  overflow: hidden;
}

.webcheckout-block {
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  border-bottom: 1px solid var(--kkoo-border, rgba(92, 48, 143, 0.12));
}

.webcheckout-block--muted {
  background: var(--kkoo-surface-muted, rgba(92, 48, 143, 0.04));
}

.webcheckout-block__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.45rem;
}

.webcheckout-block__title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-block__meta {
  margin: 0 0 0.9rem;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--kkoo-text-muted, var(--buyer-muted, #4E455C));
}

.webcheckout-extras-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.5rem;
  padding: 0.25rem 0;
  border: 0;
  background: transparent;
  color: var(--kkoo-primary-text, #5C308F);
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
}

.webcheckout-extras {
  margin-top: 0.95rem;
}

.webcheckout-scratch-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  background: rgba(247, 168, 41, 0.22);
  color: var(--kkoo-accent-text, #945200);
  font-size: 0.75rem;
  font-weight: 700;
}

.webcheckout-scratch {
  padding: 0.95rem;
  border-radius: 0.85rem;
  background: var(--kkoo-surface-muted, rgba(92, 48, 143, 0.05));
  border: 1px solid var(--kkoo-border, rgba(92, 48, 143, 0.14));
}

.webcheckout-scratch__title {
  font-size: 0.875rem;
  font-weight: 800;
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-scratch__list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.webcheckout-scratch__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.9rem 1.1rem;
  border-radius: 0.75rem;
  background: var(--kkoo-surface, #FFFFFF);
  border: 1px solid var(--kkoo-border, rgba(92, 48, 143, 0.14));
}

.webcheckout-scratch__item.is-applied {
  border-color: #16794c;
  background: var(--kkoo-surface-muted, #F3EEF7);
}

.webcheckout-scratch__item.is-ineligible {
  opacity: 0.72;
}

.webcheckout-scratch__info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.webcheckout-scratch__reward {
  font-size: 0.9375rem;
  font-weight: 800;
  line-height: 1.3;
  color: var(--kkoo-primary-text, #5C308F);
}

.webcheckout-scratch__rules {
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.45;
  color: var(--kkoo-text-muted, var(--buyer-muted, #4E455C));
}

.webcheckout-scratch__code {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: clamp(1.15rem, 2.5vw, 1.5rem) clamp(1.25rem, 2.5vw, 1.75rem);
  background: var(--kkoo-surface-muted, #F3EEF7);
}

.webcheckout-footer__summary {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.webcheckout-footer__count {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--kkoo-text-muted, var(--buyer-muted, #4E455C));
}

.webcheckout-footer__total {
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-summary {
  background: var(--kkoo-surface, #FFFFFF);
}

.webcheckout-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin: 0;
}

.webcheckout-breakdown__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.9375rem;
  line-height: 1.45;
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-breakdown__row dt {
  margin: 0;
  font-weight: 600;
  color: var(--kkoo-text-muted, var(--buyer-muted, #4E455C));
}

.webcheckout-breakdown__row dd {
  margin: 0;
  font-weight: 700;
}

.webcheckout-breakdown__row--discount dd {
  color: #047857;
}

:global(html[data-bs-theme='dark']) .webcheckout-breakdown__row--discount dd,
:global(html.theme-dark) .webcheckout-breakdown__row--discount dd {
  color: #6ee7b7;
}

.webcheckout-breakdown__row--total {
  padding-top: 0.65rem;
  margin-top: 0.3rem;
  border-top: 1px solid var(--kkoo-border-strong, rgba(92, 48, 143, 0.18));
  font-size: 1.05rem;
}

.webcheckout-breakdown__row--total dt,
.webcheckout-breakdown__row--total dd {
  font-weight: 800;
  color: var(--kkoo-ink, var(--buyer-ink, #1A1423));
}

.webcheckout-footer__cta {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.85rem;
  padding: 0.65rem 1.5rem;
  border: 0;
  border-radius: 999px;
  background: var(--kkoo-primary, #5c308f);
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(92, 48, 143, 0.22);
  transition: background-color 0.15s ease, transform 0.15s ease, opacity 0.15s ease;
}

.webcheckout-footer__cta:hover:not(:disabled) {
  background: #4a2376;
  transform: translateY(-1px);
}

.webcheckout-footer__cta:disabled {
  background: #c9bed6;
  color: #5c4b70;
  box-shadow: none;
  cursor: not-allowed;
  opacity: 0.8;
}

@media (max-width: 575px) {
  .webcheckout-footer {
    flex-direction: column;
    align-items: stretch;
  }

  .webcheckout-footer__cta {
    margin-left: 0;
    width: 100%;
  }
}
</style>
