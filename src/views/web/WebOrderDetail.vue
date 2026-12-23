<template>
  <div class="buyer-xp buyer-xp--wide buyer-order-detail-page">
    <header class="buyer-page-head">
      <div class="buyer-page-head__row">
        <button type="button" class="buyer-page-head__back" :aria-label="t('buyerXp.common.back')" @click="router.back()">
          <Icon icon="solar:arrow-left-linear" />
        </button>
        <div class="buyer-page-head__copy">
          <h1 class="buyer-page-head__title">{{ t('buyerXp.common.orderNumber', { number: order?.order_number || id }) }}</h1>
          <p v-if="order?.status" class="buyer-page-head__meta">
            <span :class="orderStatusPillClass(order.status)">{{ formatOrderStatus(order.status) }}</span>
            <span v-if="order.payment_status" class="buyer-order-card__meta ms-2">{{ formatPaymentStatusLabel(order.payment_status) }}</span>
          </p>
        </div>
      </div>
    </header>

    <p v-if="loading && !order" class="shop-products__status">{{ t('buyerXp.common.loading') }}</p>
    <p v-else-if="error" class="buyer-xp-toast buyer-xp-toast--err">{{ error }}</p>

    <template v-else-if="order">
      <section v-if="justPlaced" class="buyer-just-placed">
        <p class="buyer-just-placed__title">{{ t('buyerXp.orders.justPlacedTitle') }}</p>
        <p class="buyer-just-placed__body">{{ t('buyerXp.orders.justPlacedBody') }}</p>
        <BuyerPostSuccessTrust channel="buy" :subject-id="id" />
      </section>

      <section class="buyer-order-receipt-ticket" aria-label="Order receipt">
        <p class="buyer-order-receipt-ticket__total">{{ formatMoney(order.final_total ?? order.total_amount) }}</p>
        <p v-if="order.created_at" class="buyer-order-receipt-ticket__meta">{{ formatDate(order.created_at) }}</p>
        <div class="buyer-order-receipt-ticket__rows">
          <div class="buyer-order-receipt-ticket__row">
            <span class="buyer-order-receipt-ticket__row-label">{{ t('buyerXp.common.orderNumberLabel') }}</span>
            <span class="buyer-order-receipt-ticket__row-value">{{ order.order_number || id }}</span>
          </div>
          <div v-if="order.payment_method" class="buyer-order-receipt-ticket__row">
            <span class="buyer-order-receipt-ticket__row-label">{{ t('buyerXp.common.payment') }}</span>
            <span class="buyer-order-receipt-ticket__row-value">{{ formatPaymentMethodLabel(order.payment_method) }}</span>
          </div>
          <div v-if="pointsEarned > 0" class="buyer-order-receipt-ticket__row">
            <span class="buyer-order-receipt-ticket__row-label">{{ t('buyerXp.orders.pointsEarned') }}</span>
            <span class="buyer-order-receipt-ticket__row-value">+{{ pointsEarned }} {{ t('buyerXp.orders.pointsUnit') }}</span>
          </div>
        </div>
      </section>

      <section class="buyer-detail-card">
        <BuyerSectionHeader :title="t('buyerXp.orders.summary')" />
        <div class="buyer-order-detail-rows">
          <div class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.common.placed') }}</span>
            <span class="buyer-order-detail-row__value">{{ formatDate(order.created_at) }}</span>
          </div>
          <div v-if="order.payment_method" class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.common.payment') }}</span>
            <span class="buyer-order-detail-row__value">{{ formatPaymentMethodLabel(order.payment_method) }}</span>
          </div>
          <div v-if="order.fulfillment_type" class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.fulfillment') }}</span>
            <span class="buyer-order-detail-row__value">{{ formatFulfillmentLabel(order.fulfillment_type) }}</span>
          </div>
          <div v-if="order.delivery_fee != null" class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.deliveryFee') }}</span>
            <span class="buyer-order-detail-row__value">{{ formatMoney(order.delivery_fee) }}</span>
          </div>
          <div v-if="order.discount_amount" class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.discount') }}</span>
            <span class="buyer-order-detail-row__value">-{{ formatMoney(order.discount_amount) }}</span>
          </div>
          <div
            v-if="pointsEarned > 0"
            class="buyer-order-detail-row buyer-order-detail-row--points"
          >
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.pointsEarned') }}</span>
            <span class="buyer-order-detail-row__value buyer-order-detail-row__value--points">
              +{{ pointsEarned }} {{ t('buyerXp.orders.pointsUnit') }}
            </span>
          </div>
          <div
            v-else-if="awaitingPoints"
            class="buyer-order-detail-row"
          >
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.pointsEarned') }}</span>
            <span class="buyer-order-detail-row__value">{{ t('buyerXp.orders.pointsPending') }}</span>
          </div>
          <div v-if="order.delivery_zone" class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.zone') }}</span>
            <span class="buyer-order-detail-row__value">{{ order.delivery_zone }}</span>
          </div>
          <div v-if="order.delivery_location_text" class="buyer-order-detail-row buyer-order-detail-row--stack">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.deliveryAddress') }}</span>
            <span class="buyer-order-detail-row__value">{{ order.delivery_location_text }}</span>
          </div>
        </div>
      </section>

      <section v-if="subOrders.length" class="buyer-detail-card">
        <BuyerSectionHeader :title="t('buyerXp.orders.storeProgress')" />
        <article v-for="(so, i) in subOrders" :key="i" class="buyer-order-subcard">
          <div class="buyer-order-detail-row">
            <strong class="buyer-order-detail-row__value">{{ subOrderLabel(so) }}</strong>
            <span
              v-if="normalizeStoreStatus(so.status) === 'cancelled'"
              class="buyer-status-pill buyer-status-pill--danger"
            >
              {{ t('buyerXp.orders.progressCancelled') }}
            </span>
            <span v-else :class="orderStatusPillClass(so.status)">{{ formatOrderStatus(so.status) }}</span>
          </div>
          <BuyerOrderProgress
            v-if="normalizeStoreStatus(so.status) !== 'cancelled'"
            class="buyer-order-subcard__progress"
            :steps="stepsForSubOrder(so)"
            :aria-label="subOrderLabel(so)"
          />
          <div v-if="so.seller_notes" class="buyer-order-detail-row buyer-order-detail-row--stack">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.storeNote') }}</span>
            <span class="buyer-order-detail-row__value">{{ so.seller_notes }}</span>
          </div>
          <div v-if="so.estimated_ready_at" class="buyer-order-detail-row">
            <span class="buyer-order-detail-row__label">{{ t('buyerXp.orders.estimatedReady') }}</span>
            <span class="buyer-order-detail-row__value">{{ formatDate(so.estimated_ready_at) }}</span>
          </div>
        </article>
      </section>

      <section v-else-if="order" class="buyer-detail-card">
        <BuyerSectionHeader :title="t('buyerXp.orders.storeProgress')" />
        <BuyerOrderProgress :steps="parentProgressSteps" :aria-label="t('buyerXp.orders.storeProgress')" />
      </section>

      <section v-if="isCollectFulfillment && !isTerminal" class="buyer-detail-card">
        <BuyerSectionHeader :title="t('buyerXp.orders.pickupMapsTitle')" />
        <p class="buyer-page-head__meta">{{ t('buyerXp.orders.pickupMapsHint') }}</p>
        <div class="buyer-btn-row" style="margin-top: 0.75rem">
          <a
            v-if="pickupMapsHref"
            :href="pickupMapsHref"
            target="_blank"
            rel="noopener"
            class="buyer-venue__chip buyer-venue__chip--primary"
          >
            <Icon icon="solar:map-arrow-right-bold" aria-hidden="true" />
            {{ t('buyerXp.orders.navigateMaps') }}
          </a>
          <button
            v-if="pickupMapsHref"
            type="button"
            class="buyer-venue__chip"
            @click="sharePickupMaps"
          >
            <Icon icon="solar:share-bold" aria-hidden="true" />
            {{ t('buyerXp.orders.shareMaps') }}
          </button>
        </div>
        <template v-if="isPickupFulfillment">
          <p v-if="riderShareMessage" class="buyer-xp-toast" :class="{ 'buyer-xp-toast--err': riderShareError }">
            {{ riderShareMessage }}
          </p>
          <RidePlaceField
            v-if="!hasDropoffPin"
            id="pickup-dropoff"
            :title="t('buyerXp.orders.pickupNeedDropoff')"
            :placeholder="t('buyerXp.orders.dropoffPlaceholder')"
            v-model:label="dropoff.label"
            v-model:lat="dropoff.lat"
            v-model:lng="dropoff.lng"
            v-model:map-place-id="dropoff.mapPlaceId"
            marker="dropoff"
            dense
          />
          <button
            type="button"
            class="buyer-venue__chip buyer-venue__chip--lg"
            style="margin-top: 0.75rem"
            :disabled="sharingRider"
            @click="sendNearbyFoodRider"
          >
            <Icon icon="solar:delivery-bold" aria-hidden="true" />
            {{ sharingRider ? t('buyerXp.common.submitting') : t('buyerXp.orders.sendFoodRider') }}
          </button>
        </template>
      </section>

      <section v-if="tracking" class="buyer-detail-card buyer-order-detail-tracking">
        <BuyerSectionHeader :title="t('buyerXp.orders.tracking')" />
        <LiveRouteMap
          v-if="liveOrderPickup || liveOrderDropoff || liveOrderRider"
          :pickup="liveOrderPickup"
          :dropoff="liveOrderDropoff"
          :rider="liveOrderRider"
          :rider-distance-km="typeof tracking.rider_distance_km === 'number' ? tracking.rider_distance_km : null"
          :rider-distance-meters="typeof tracking.rider_distance_meters === 'number' ? tracking.rider_distance_meters : null"
          :rider-eta-minutes="typeof tracking.rider_eta_minutes === 'number' ? tracking.rider_eta_minutes : null"
          :rider-leg="typeof tracking.rider_leg === 'string' ? tracking.rider_leg : null"
          :pickup-label="pickupName || 'Pickup'"
          dropoff-label="Your delivery location"
          class="mb-3"
        />
        <div class="buyer-order-detail-tracking__grid">
          <div class="buyer-order-detail-stat">
            <span class="buyer-order-detail-stat__label">{{ t('buyerXp.common.status') }}</span>
            <span class="buyer-order-detail-stat__value">{{ formatOrderStatus(tracking.status) }}</span>
          </div>
          <div v-if="liveRiderDistanceLabel" class="buyer-order-detail-stat">
            <span class="buyer-order-detail-stat__label">Rider distance</span>
            <span class="buyer-order-detail-stat__value">{{ liveRiderDistanceLabel }}</span>
          </div>
        </div>
        <a
          v-if="tracking.gps_track_link"
          :href="String(tracking.gps_track_link)"
          target="_blank"
          rel="noopener"
          class="buyer-venue__chip buyer-venue__chip--primary buyer-order-detail-tracking__map"
        >
          <Icon icon="solar:map-point-bold" aria-hidden="true" />
          {{ t('buyerXp.orders.liveMap') }}
        </a>
      </section>

      <section v-if="proof" class="buyer-detail-card">
        <BuyerSectionHeader title="Delivery proof" />
        <p v-if="proof.recipient_name" class="mt-2">Received by {{ proof.recipient_name }}</p>
        <p v-if="proof.notes" class="text-muted">{{ proof.notes }}</p>
        <img v-if="proof.photo_url" :src="String(proof.photo_url)" alt="Delivery proof" style="max-width: 100%; border-radius: 12px; margin-top: 8px" />
      </section>

      <section v-if="items.length" class="buyer-detail-card">
        <BuyerSectionHeader :title="t('buyerXp.orders.items')" />
        <div class="buyer-order-item-cards">
          <div v-for="(item, i) in items" :key="i" class="buyer-order-item-card">
            <div class="buyer-order-item-card__thumb" aria-hidden="true">
              <Icon icon="solar:bag-check-bold" />
            </div>
            <div class="buyer-order-item-card__info">
              <p class="buyer-order-item-card__title">{{ resolveItemName(item) }}</p>
              <span class="buyer-order-item-card__qty">x{{ item.quantity ?? 1 }}</span>
            </div>
            <p class="buyer-order-item-card__price">{{ formatMoney(item.total_price ?? item.line_total ?? item.unit_price) }}</p>
          </div>
        </div>
      </section>

      <section v-if="canRate" class="buyer-detail-card buyer-rating-card">
        <BuyerSectionHeader title="Rate this order" subtitle="Share your feedback on the delivery rider and items." />

        <p v-if="ratingFeedback" class="buyer-xp-toast mb-2" :class="ratingFeedbackErr ? 'buyer-xp-toast--err' : 'buyer-xp-toast--ok'">
          {{ ratingFeedback }}
        </p>

        <!-- Rider Rating -->
        <div v-if="riderAssignmentId" class="buyer-rating-block">
          <div class="buyer-rating-block__head">
            <strong>Delivery rider<span v-if="riderDisplayName"> · {{ riderDisplayName }}</span></strong>
            <span v-if="riderAlreadyRated" class="buyer-status-pill buyer-status-pill--success">
              Rated ★ {{ tracking?.buyer_rating ?? riderRatingDraft }}/5
            </span>
          </div>
          <p v-if="riderAlreadyRated && tracking?.buyer_review" class="buyer-page-head__meta">
            "{{ tracking.buyer_review }}"
          </p>
          <div v-else class="buyer-rating-form">
            <div class="buyer-rating-stars" role="radiogroup" aria-label="Rate rider">
              <button
                v-for="star in 5"
                :key="'rider-' + star"
                type="button"
                class="buyer-star-btn"
                :class="{ 'buyer-star-btn--on': star <= riderRatingDraft }"
                :aria-label="`${star} stars`"
                @click="riderRatingDraft = star"
              >
                ★
              </button>
            </div>
            <input
              v-model="riderCommentDraft"
              type="text"
              class="buyer-rating-input"
              placeholder="Optional note about the delivery (e.g. fast, polite)…"
            />
            <button
              type="button"
              class="buyer-venue__chip buyer-venue__chip--primary"
              :disabled="submittingRiderRating || riderRatingDraft < 1"
              @click="submitRiderRating"
            >
              {{ submittingRiderRating ? 'Submitting…' : 'Submit rider rating' }}
            </button>
          </div>
        </div>

        <!-- Product / Order Item Ratings -->
        <div v-for="entry in ratableItems" :key="entry.productId" class="buyer-rating-block">
          <div class="buyer-rating-block__head">
            <strong>{{ entry.name }}</strong>
            <span v-if="submittedProductRatings[entry.productId]" class="buyer-status-pill buyer-status-pill--success">
              Rated ★ {{ submittedProductRatings[entry.productId].rating }}/5
            </span>
          </div>
          <p
            v-if="submittedProductRatings[entry.productId]?.comment"
            class="buyer-page-head__meta"
          >
            "{{ submittedProductRatings[entry.productId].comment }}"
          </p>
          <div v-else class="buyer-rating-form">
            <div class="buyer-rating-stars" role="radiogroup" :aria-label="`Rate ${entry.name}`">
              <button
                v-for="star in 5"
                :key="`item-${entry.productId}-${star}`"
                type="button"
                class="buyer-star-btn"
                :class="{ 'buyer-star-btn--on': star <= (itemRatingDrafts[entry.productId] ?? 5) }"
                :aria-label="`${star} stars`"
                @click="itemRatingDrafts[entry.productId] = star"
              >
                ★
              </button>
            </div>
            <input
              v-model="itemCommentDrafts[entry.productId]"
              type="text"
              class="buyer-rating-input"
              placeholder="Optional comment about item quality…"
            />
            <button
              type="button"
              class="buyer-venue__chip buyer-venue__chip--primary"
              :disabled="submittingProductId === entry.productId"
              @click="submitItemRating(entry.productId)"
            >
              {{ submittingProductId === entry.productId ? 'Submitting…' : 'Submit item rating' }}
            </button>
          </div>
        </div>
      </section>

      <div class="buyer-hub-list">
        <BuyerHubCard
          v-if="canReturn"
          :title="t('buyerXp.orders.requestReturn')"
          :subtitle="t('buyerXp.orders.requestReturnSub')"
          icon="solar:restart-bold"
          tone="teal"
          :to="{ name: 'buyer.returns', query: { order_id: id } }"
        />
        <BuyerHubCard
          v-if="!justPlaced"
          :title="t('buyerXp.orders.openDispute')"
          :subtitle="t('buyerXp.orders.openDisputeSub')"
          icon="solar:shield-warning-bold"
          tone="pink"
          :to="{ name: 'buyer.disputes', query: { order_id: id } }"
        />
      </div>

      <div class="buyer-order-detail-actions">
        <button
          v-if="canCancel"
          type="button"
          class="buyer-venue__chip buyer-order-detail-actions__cancel"
          :disabled="cancelling"
          @click="cancelOrder"
        >
          {{ cancelling ? t('buyerXp.orders.cancelling') : t('buyerXp.orders.cancelOrder') }}
        </button>
        <RouterLink :to="{ name: 'buyer.orders' }" class="buyer-venue__chip">
          {{ t('buyerXp.orders.title') }}
        </RouterLink>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { ordersUserApi, logisticsBuyerApi } from '@/api'
import client from '@/api/client'
import { formatHumanDateTime } from '@/utils/humanDate'
import { reviewsApi } from '@/api/reviews'
import { formatApiError } from '@/utils/formatApiError'
import { formatOrderStatus, googleMapsNavigateUrl, googleMapsSearchUrl, orderStatusPillClass } from '@/utils/buyerFormat'
import { normalizeStoreStatus, storeProgressStates, type StoreProgressKey } from '@/utils/orderProgress'
import BuyerSectionHeader from '@/components/buyer/experience/BuyerSectionHeader.vue'
import LiveRouteMap from '@/components/buyer/LiveRouteMap.vue'
import BuyerHubCard from '@/components/buyer/experience/BuyerHubCard.vue'
import BuyerPostSuccessTrust from '@/components/buyer/experience/BuyerPostSuccessTrust.vue'
import BuyerOrderProgress from '@/components/buyer/BuyerOrderProgress.vue'
import RidePlaceField from '@/components/buyer/RidePlaceField.vue'

const props = defineProps<{ id: string }>()
const route = useRoute()
const router = useRouter()
const { t } = useI18n()

type OrderRow = Record<string, unknown>
type SubOrderRow = Record<string, unknown>

const justPlaced = computed(() => String(route.query.placed ?? '') === '1')

const dropoff = reactive<{ label: string; lat: number | null; lng: number | null; mapPlaceId: number | null }>({
  label: '',
  lat: null,
  lng: null,
  mapPlaceId: null,
})
const sharingRider = ref(false)
const riderShareMessage = ref('')
const riderShareError = ref(false)

function asCoord(value: unknown): number | null {
  const n = Number(value)
  return Number.isFinite(n) && n !== 0 ? n : null
}

const fulfillmentType = computed(() => {
  const fromOrder = String(order.value?.fulfillment_type ?? '').toLowerCase()
  if (fromOrder) return fromOrder
  const so = subOrders.value[0]
  return String(so?.fulfillment_type ?? '').toLowerCase()
})

const isPickupFulfillment = computed(() => fulfillmentType.value === 'pickup')
const isCollectFulfillment = computed(() => ['pickup', 'dine_in'].includes(fulfillmentType.value))

const isTerminal = computed(() => {
  const s = normalizeStoreStatus(order.value?.status)
  return ['delivered', 'cancelled', 'completed'].includes(s)
})

const pickupLat = computed(() => {
  return (
    asCoord(tracking.value?.pickup_lat) ??
    asCoord(order.value?.seller_latitude) ??
    asCoord((order.value?.seller as Record<string, unknown> | undefined)?.business_latitude)
  )
})

const pickupLng = computed(() => {
  return (
    asCoord(tracking.value?.pickup_lng) ??
    asCoord(order.value?.seller_longitude) ??
    asCoord((order.value?.seller as Record<string, unknown> | undefined)?.business_longitude)
  )
})

const pickupName = computed(() => {
  const name = order.value?.seller_business_name
  if (typeof name === 'string' && name.trim()) return name
  const seller = order.value?.seller as Record<string, unknown> | undefined
  const fromSeller = seller?.business_name
  if (typeof fromSeller === 'string' && fromSeller.trim()) return fromSeller
  return subOrderLabel(subOrders.value[0] ?? {})
})

const pickupAddress = computed(() => {
  const addr = order.value?.seller_business_address
  if (typeof addr === 'string' && addr.trim()) return addr
  const seller = order.value?.seller as Record<string, unknown> | undefined
  const fromSeller = seller?.business_address
  if (typeof fromSeller === 'string' && fromSeller.trim()) return fromSeller
  return String(tracking.value?.pickup_address ?? '')
})

const pickupMapsHref = computed(() => {
  const maps = tracking.value?.google_maps_url || tracking.value?.maps_url
  if (typeof maps === 'string' && maps.trim()) return maps
  if (pickupLat.value != null && pickupLng.value != null) {
    return googleMapsNavigateUrl(pickupLat.value, pickupLng.value, pickupName.value)
  }
  if (pickupAddress.value) return googleMapsSearchUrl(pickupAddress.value)
  return ''
})

const hasDropoffPin = computed(() => dropoff.lat != null && dropoff.lng != null)

const liveOrderPickup = computed(() => {
  if (pickupLat.value != null && pickupLng.value != null) {
    return { lat: pickupLat.value, lng: pickupLng.value }
  }
  const p = tracking.value?.pickup as { lat?: number; lng?: number } | undefined
  if (p && typeof p.lat === 'number' && typeof p.lng === 'number' && (p.lat !== 0 || p.lng !== 0)) {
    return { lat: p.lat, lng: p.lng }
  }
  return null
})

const liveOrderDropoff = computed(() => {
  const dLat = asCoord(tracking.value?.dropoff_lat) ?? asCoord((tracking.value?.dropoff as Record<string, unknown> | undefined)?.lat) ?? asCoord(order.value?.delivery_lat) ?? dropoff.lat
  const dLng = asCoord(tracking.value?.dropoff_lng) ?? asCoord((tracking.value?.dropoff as Record<string, unknown> | undefined)?.lng) ?? asCoord(order.value?.delivery_lng) ?? dropoff.lng
  if (dLat != null && dLng != null && (dLat !== 0 || dLng !== 0)) {
    return { lat: dLat, lng: dLng }
  }
  return null
})

const liveOrderRider = computed(() => {
  const r = tracking.value?.rider_location as { lat?: number; lng?: number } | undefined
  if (r && typeof r.lat === 'number' && typeof r.lng === 'number' && (r.lat !== 0 || r.lng !== 0)) {
    return { lat: r.lat, lng: r.lng }
  }
  return null
})

const liveRiderDistanceLabel = computed(() => {
  const m = typeof tracking.value?.rider_distance_meters === 'number'
    ? tracking.value.rider_distance_meters
    : typeof tracking.value?.rider_distance_km === 'number'
      ? tracking.value.rider_distance_km * 1000
      : null
  if (m == null || m <= 0) return ''
  const dist = m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`
  const eta = typeof tracking.value?.rider_eta_minutes === 'number' && tracking.value.rider_eta_minutes > 0
    ? ` (~${tracking.value.rider_eta_minutes} min)`
    : ''
  const dest = tracking.value?.rider_leg === 'to_pickup' ? 'from pickup' : 'from you'
  return `${dist} ${dest}${eta}`
})

async function sharePickupMaps() {
  const href = pickupMapsHref.value
  if (!href) {
    riderShareMessage.value = t('buyerXp.orders.mapsUnavailable')
    riderShareError.value = true
    return
  }
  const text = [pickupName.value, pickupAddress.value, href].filter(Boolean).join('\n')
  try {
    if (navigator.share) {
      await navigator.share({ title: pickupName.value, text, url: href })
      return
    }
  } catch {
    /* fall through to clipboard */
  }
  try {
    await navigator.clipboard.writeText(text)
    riderShareMessage.value = t('buyerXp.common.copied')
    riderShareError.value = false
  } catch {
    window.open(href, '_blank', 'noopener')
  }
}

async function sendNearbyFoodRider() {
  const orderRef = order.value?.order_number || order.value?.id || props.id
  if (!orderRef) return
  let lat = dropoff.lat ?? asCoord(order.value?.delivery_lat) ?? asCoord(tracking.value?.dropoff_lat)
  let lng = dropoff.lng ?? asCoord(order.value?.delivery_lng) ?? asCoord(tracking.value?.dropoff_lng)
  let label = dropoff.label.trim() || String(order.value?.delivery_location_text ?? tracking.value?.dropoff_address ?? '')
  if (lat == null || lng == null) {
    riderShareMessage.value = t('buyerXp.orders.pickupNeedDropoff')
    riderShareError.value = true
    return
  }
  sharingRider.value = true
  riderShareMessage.value = ''
  riderShareError.value = false
  try {
    await logisticsBuyerApi.requestDelivery(String(orderRef), {
      share_with_riders: true,
      convert_to_delivery: true,
      delivery_lat: lat,
      delivery_lng: lng,
      delivery_location_text: label,
    })
    riderShareMessage.value = t('buyerXp.orders.riderSearching')
    await load(true)
  } catch (e) {
    riderShareMessage.value = formatApiError(e, t('buyerXp.orders.sendFoodRiderFailed'))
    riderShareError.value = true
  } finally {
    sharingRider.value = false
  }
}

const order = ref<OrderRow | null>(null)
const subOrders = ref<SubOrderRow[]>([])
const tracking = ref<Record<string, unknown> | null>(null)
const proof = ref<Record<string, unknown> | null>(null)
const loading = ref(false)
const error = ref('')
const cancelling = ref(false)
let pollTimer: ReturnType<typeof setInterval> | null = null

const progressLabels = computed(() => {
  const keys: StoreProgressKey[] = ['pending', 'confirmed', 'preparing', 'ready', 'shipped', 'delivered']
  const map = {} as Record<StoreProgressKey, string>
  const labelKey: Record<StoreProgressKey, string> = {
    pending: 'buyerXp.orders.progressPlaced',
    confirmed: 'buyerXp.orders.progressAccepted',
    preparing: 'buyerXp.orders.progressPreparing',
    ready: 'buyerXp.orders.progressReady',
    shipped: 'buyerXp.orders.progressOut',
    delivered: 'buyerXp.orders.progressDelivered',
  }
  for (const k of keys) map[k] = t(labelKey[k])
  return map
})

const parentProgressSteps = computed(() =>
  storeProgressStates(order.value?.status, progressLabels.value),
)

function stepsForSubOrder(so: SubOrderRow) {
  return storeProgressStates(so.status, progressLabels.value)
}

const items = computed(() => {
  const raw = order.value?.items ?? order.value?.order_items
  return Array.isArray(raw) ? (raw as Record<string, unknown>[]) : []
})

const canCancel = computed(() => {
  const s = String(order.value?.status ?? '').toLowerCase()
  return ['pending', 'confirmed', 'processing'].includes(s)
})

const canReturn = computed(() => {
  const s = String(order.value?.status ?? '').toLowerCase()
  return ['delivered', 'completed', 'shipped'].includes(s)
})

const canRate = computed(() => {
  const s = String(order.value?.status ?? '').toLowerCase()
  return ['delivered', 'completed'].includes(s)
})

const riderAssignmentId = computed(() => {
  const idNum = Number(tracking.value?.assignment_id ?? 0)
  return Number.isFinite(idNum) && idNum > 0 ? idNum : 0
})

const riderDisplayName = computed(() => {
  const r = tracking.value?.rider as Record<string, unknown> | null | undefined
  if (!r) return ''
  return String(r.full_name ?? r.name ?? '').trim()
})

const riderAlreadyRated = computed(() => Boolean(tracking.value?.review_submitted || tracking.value?.buyer_rating))
const riderRatingDraft = ref(5)
const riderCommentDraft = ref('')
const submittingRiderRating = ref(false)
const ratingFeedback = ref('')
const ratingFeedbackErr = ref(false)

const submittedProductRatings = reactive<Record<number, { rating: number; comment?: string }>>({})
const itemRatingDrafts = reactive<Record<number, number>>({})
const itemCommentDrafts = reactive<Record<number, string>>({})
const submittingProductId = ref<number | null>(null)

function resolveItemProductId(item: Record<string, unknown>): number {
  const direct = Number(item.product_id ?? 0)
  if (Number.isFinite(direct) && direct > 0) return direct
  const prod = item.product as Record<string, unknown> | undefined
  const prodId = Number(prod?.id ?? 0)
  if (Number.isFinite(prodId) && prodId > 0) return prodId
  if (typeof item.sku_snapshot === 'string' && item.sku_snapshot.trim()) {
    try {
      const parsed = JSON.parse(item.sku_snapshot)
      const obj = Array.isArray(parsed) ? parsed[0] : parsed
      const snapId = Number(obj?.product_id ?? obj?.product?.id ?? 0)
      if (Number.isFinite(snapId) && snapId > 0) return snapId
    } catch {
      // ignore
    }
  }
  return 0
}

const ratableItems = computed(() => {
  const seen = new Set<number>()
  const out: Array<{ productId: number; name: string }> = []
  for (const it of items.value) {
    const pid = resolveItemProductId(it)
    if (pid > 0 && !seen.has(pid)) {
      seen.add(pid)
      out.push({ productId: pid, name: resolveItemName(it) })
    }
  }
  return out
})

async function loadMyReviews(orderId: number) {
  try {
    const { data } = await reviewsApi.listByOrder(orderId)
    for (const r of data?.results ?? []) {
      const pid = Number(r.product_id ?? 0)
      if (pid > 0) {
        submittedProductRatings[pid] = { rating: Number(r.rating ?? 5), comment: r.comment }
      }
    }
  } catch {
    // non-fatal
  }
}

async function submitRiderRating() {
  if (!riderAssignmentId.value || riderRatingDraft.value < 1) return
  submittingRiderRating.value = true
  ratingFeedback.value = ''
  ratingFeedbackErr.value = false
  try {
    await logisticsBuyerApi.reviewAssignment(riderAssignmentId.value, {
      rating: riderRatingDraft.value,
      comment: riderCommentDraft.value.trim() || undefined,
    })
    if (tracking.value) {
      tracking.value = {
        ...tracking.value,
        review_submitted: true,
        buyer_rating: riderRatingDraft.value,
        buyer_review: riderCommentDraft.value.trim(),
      }
    }
    ratingFeedback.value = 'Thank you! Your rider rating has been saved.'
  } catch (e) {
    ratingFeedback.value = formatApiError(e, 'Could not submit rider rating')
    ratingFeedbackErr.value = true
  } finally {
    submittingRiderRating.value = false
  }
}

async function submitItemRating(productId: number) {
  const orderId = Number(order.value?.id ?? props.id)
  if (!orderId || !productId) return
  const rating = itemRatingDrafts[productId] ?? 5
  const comment = (itemCommentDrafts[productId] ?? '').trim()
  submittingProductId.value = productId
  ratingFeedback.value = ''
  ratingFeedbackErr.value = false
  try {
    await reviewsApi.submit(orderId, {
      product_id: productId,
      rating,
      comment: comment || undefined,
    })
    submittedProductRatings[productId] = { rating, comment }
    ratingFeedback.value = 'Thank you! Your item rating has been saved.'
  } catch (e) {
    ratingFeedback.value = formatApiError(e, 'Could not submit item rating')
    ratingFeedbackErr.value = true
  } finally {
    submittingProductId.value = null
  }
}

const pointsEarned = computed(() => {
  const n = Number(order.value?.loyalty_points_earned ?? order.value?.points_earned ?? 0)
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0
})

const awaitingPoints = computed(() => {
  if (pointsEarned.value > 0) return false
  const pay = String(order.value?.payment_status ?? '').toLowerCase()
  const mode = String(order.value?.flexible_payment_mode ?? '').toLowerCase()
  if (pay === 'paid') return false
  return mode === 'pay_on_delivery' || mode === 'cash_plus_points' || pay === 'pending' || pay === 'partial'
})

function formatDate(v: unknown) {
  return formatHumanDateTime(v as string | null | undefined)
}

function formatMoney(v: unknown) {
  const n = Number(v)
  if (!Number.isFinite(n)) return '—'
  return `TZS ${Math.round(n).toLocaleString('en-US')}`
}

function resolveItemName(item: Record<string, unknown>): string {
  const direct = item.product_title ?? item.product_name ?? item.title ?? item.name
  if (typeof direct === 'string' && direct.trim()) return direct.trim()
  const prod = item.product as Record<string, unknown> | undefined
  if (prod) {
    const pName = prod.title ?? prod.name
    if (typeof pName === 'string' && pName.trim()) return pName.trim()
  }
  if (typeof item.sku_snapshot === 'string' && item.sku_snapshot.trim()) {
    try {
      const parsed = JSON.parse(item.sku_snapshot)
      const obj = Array.isArray(parsed) ? parsed[0] : parsed
      const snapName = obj?.product?.title ?? obj?.product_title ?? obj?.title ?? obj?.name
      if (typeof snapName === 'string' && snapName.trim()) return snapName.trim()
    } catch {
      // ignore
    }
  }
  return t('buyerXp.common.itemFallback')
}

function formatPaymentMethodLabel(raw: unknown): string {
  const code = String(raw ?? '').trim().toLowerCase()
  const map: Record<string, string> = {
    selcom: 'Pay with Mobile or Card',
    mobile_money: 'Mobile Money',
    mpesa: 'M-Pesa',
    mixx: 'Mixx by Yas',
    tigo_pesa: 'Mixx by Yas',
    airtel_money: 'Airtel Money',
    card: 'Card',
    cash: 'Cash',
    wallet: 'KkooApp Wallet',
    pay_on_delivery: 'Pay on Delivery',
  }
  if (map[code]) return map[code]
  return code ? code.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '—'
}

function formatPaymentStatusLabel(raw: unknown): string {
  const code = String(raw ?? '').trim().toLowerCase()
  const map: Record<string, string> = {
    paid: 'Paid',
    pending: 'Payment pending',
    partial: 'Partially paid',
    failed: 'Payment failed',
    refunded: 'Refunded',
    cancelled: 'Cancelled',
  }
  return map[code] ?? (code ? code.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '')
}

function formatFulfillmentLabel(raw: unknown): string {
  const code = String(raw ?? '').trim().toLowerCase()
  const map: Record<string, string> = {
    delivery: 'Delivery',
    pickup: 'Pickup',
    dine_in: 'Dine-in',
  }
  return map[code] ?? (code ? code.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '—')
}

function itemLabel(item: Record<string, unknown>) {
  const qty = item.quantity ?? 1
  const name = resolveItemName(item)
  return `${qty}× ${name}`
}

function subOrderLabel(so: SubOrderRow) {
  const rawName = typeof so.business_name === 'string' ? so.business_name.trim() : ''
  if (rawName) {
    if (/medicine|pharmacy/i.test(rawName)) return 'Archived Store'
    return rawName
  }
  const channel = so.channel ? String(so.channel) : 'Store'
  if (/pharmacy/i.test(channel)) return 'Archived Store'
  const sid = so.seller_id != null ? `#${so.seller_id}` : ''
  return `${channel}${sid ? ` ${sid}` : ''}`
}

function shouldPoll(): boolean {
  const parent = normalizeStoreStatus(order.value?.status)
  if (['delivered', 'cancelled', 'completed'].includes(parent)) return false
  if (subOrders.value.length) {
    return subOrders.value.some((so) => {
      const s = normalizeStoreStatus(so.status)
      return s !== 'delivered' && s !== 'cancelled'
    })
  }
  return true
}

async function load(silent = false) {
  if (!silent) {
    loading.value = true
    error.value = ''
  }
  const orderId = Number(props.id || route.params.id)
  try {
    const { data } = await ordersUserApi.get(orderId)
    const row = (data ?? {}) as OrderRow
    order.value = row
    if (dropoff.lat == null) {
      dropoff.lat = asCoord(row.delivery_lat)
      dropoff.lng = asCoord(row.delivery_lng)
      dropoff.label = String(row.delivery_location_text ?? '')
    }
    try {
      const subRes = await ordersUserApi.listSubOrders(orderId)
      const list = subRes.data?.sub_orders
      subOrders.value = Array.isArray(list) ? (list as SubOrderRow[]) : []
    } catch {
      if (!silent) subOrders.value = []
    }
    try {
      const tr = await logisticsBuyerApi.getTracking(orderId)
      tracking.value = (tr.data ?? {}) as Record<string, unknown>
    } catch {
      if (!silent) tracking.value = null
    }
    try {
      const proofRes = await client.get(`/orders/${orderId}/proof/`)
      proof.value = (proofRes.data ?? null) as Record<string, unknown> | null
    } catch {
      if (!silent) proof.value = null
    }
    if (['delivered', 'completed'].includes(String(row.status ?? '').toLowerCase())) {
      await loadMyReviews(orderId)
    }
  } catch (e) {
    if (!silent) error.value = formatApiError(e, t('buyerXp.orders.couldNotLoad'))
  } finally {
    if (!silent) loading.value = false
  }
}

function startPolling() {
  stopPolling()
  pollTimer = setInterval(() => {
    if (shouldPoll()) void load(true)
    else stopPolling()
  }, 12000)
}

function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer)
    pollTimer = null
  }
}

async function cancelOrder() {
  if (!order.value?.id) return
  cancelling.value = true
  try {
    await ordersUserApi.cancel(Number(order.value.id))
    await load()
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.orders.couldNotCancel'))
  } finally {
    cancelling.value = false
  }
}

onMounted(async () => {
  await load()
  if (shouldPoll()) startPolling()
})
onUnmounted(stopPolling)
</script>

<style scoped>
.buyer-order-item-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.buyer-order-item-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--buyer-border, #e5e7eb);
  border-radius: 16px;
  background: var(--buyer-card-bg, #fff);
}
.buyer-order-item-card__thumb {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 12px;
  background: var(--buyer-muted-bg, #f3f3f3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: var(--buyer-text-muted, #9ca3af);
}
.buyer-order-item-card__info {
  flex: 1;
  min-width: 0;
}
.buyer-order-item-card__title {
  font-weight: 600;
  font-size: 15px;
  margin: 0;
}
.buyer-order-item-card__qty {
  display: inline-block;
  margin-top: 4px;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--buyer-primary-light, rgba(37, 99, 235, 0.1));
  color: var(--buyer-primary, #2563eb);
}
.buyer-order-item-card__price {
  font-weight: 700;
  font-size: 15px;
  margin: 0;
  white-space: nowrap;
  align-self: center;
}
.buyer-rating-block {
  padding: 12px 0;
  border-top: 1px solid var(--buyer-border, #e5e7eb);
}
.buyer-rating-block:first-of-type {
  border-top: 0;
  padding-top: 4px;
}
.buyer-rating-block__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.buyer-rating-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}
.buyer-rating-stars {
  display: flex;
  gap: 4px;
}
.buyer-star-btn {
  border: 0;
  background: transparent;
  font-size: 26px;
  line-height: 1;
  color: #cbd5e1;
  cursor: pointer;
  padding: 2px;
}
.buyer-star-btn--on {
  color: #f59e0b;
}
.buyer-rating-input {
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid var(--buyer-border, #d1d5db);
  font-size: 14px;
}
</style>
