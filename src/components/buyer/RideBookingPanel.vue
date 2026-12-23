<template>
  <div class="buyer-ride buyer-ride--map">
    <div class="buyer-ride-stage" aria-hidden="false">
      <GoogleMap
        v-if="mapsApiKey"
        ref="mapRef"
        class="buyer-ride-map"
        :api-key="mapsApiKey"
        :center="mapCenter"
        :zoom="mapZoom"
        :clickable-icons="false"
      >
        <Marker v-if="pickupMarker" :options="pickupMarker" />
        <Marker v-if="dropoffMarker" :options="dropoffMarker" />
      </GoogleMap>
      <LiveRouteMap
        v-else
        class="buyer-ride-map"
        :pickup="pickup.lat != null && pickup.lng != null ? { lat: pickup.lat, lng: pickup.lng } : { lat: -6.8161, lng: 39.2804 }"
        :dropoff="dropoff.lat != null && dropoff.lng != null ? { lat: dropoff.lat, lng: dropoff.lng } : null"
        :height="360"
      />
    </div>

    <div class="buyer-ride-panel" :class="{ 'buyer-ride-panel--ready': hasRoute }">
      <header class="buyer-ride-panel__head">
        <div class="buyer-ride-panel__brand">
          <span class="buyer-ride-panel__logo" aria-hidden="true">{{
            isParcel ? t('buyerXp.parcel.brand') : t('buyerXp.ride.brand')
          }}</span>
          <span class="buyer-ride-panel__mode">{{ isParcel ? t('buyerXp.parcel.overline') : t('buyerXp.ride.overline') }}</span>
        </div>
        <RouterLink
          :to="{ name: 'buyer.rides' }"
          class="buyer-ride-panel__trips"
          @click="onHistoryNav"
        >
          {{ historyLabel }}
        </RouterLink>
      </header>

      <section class="buyer-ride-panel__body" :aria-label="isParcel ? t('buyerXp.parcel.title') : t('buyerXp.ride.findTrip')">
        <h1 class="buyer-ride-panel__title">{{ isParcel ? t('buyerXp.parcel.title') : t('buyerXp.ride.findTrip') }}</h1>

        <div class="buyer-ride-route">
          <div class="buyer-ride-route__rail" aria-hidden="true">
            <span class="buyer-ride-route__mark buyer-ride-route__mark--pickup" />
            <span class="buyer-ride-route__stem" />
            <span class="buyer-ride-route__mark buyer-ride-route__mark--dropoff" />
          </div>
          <div class="buyer-ride-route__fields">
            <RidePlaceField
              id="pickup"
              v-model:label="pickup.label"
              v-model:lat="pickup.lat"
              v-model:lng="pickup.lng"
              v-model:map-place-id="pickup.mapPlaceId"
              :title="pickupTitle"
              :placeholder="pickupPlaceholder"
              marker="pickup"
              dense
            />
            <RidePlaceField
              id="dropoff"
              v-model:label="dropoff.label"
              v-model:lat="dropoff.lat"
              v-model:lng="dropoff.lng"
              v-model:map-place-id="dropoff.mapPlaceId"
              :title="dropoffTitle"
              :placeholder="dropoffPlaceholder"
              marker="dropoff"
              dense
            />
          </div>
          <button
            type="button"
            class="buyer-ride-swap"
            :aria-label="swapLabel"
            :disabled="!canSwap"
            @click="swapRoute"
          >
            <Icon icon="solar:transfer-vertical-bold" />
          </button>
        </div>

        <div class="buyer-ride-tier-head">
          <span class="buyer-ride-tier-head__label">
            {{ isParcel ? 'Choose delivery vehicle' : 'Choose your ride' }}
          </span>
          <span v-if="hasRoute && routeDistanceKm != null" class="buyer-ride-tier-head__meta">
            {{ routeDistanceKm.toFixed(1) }} km
            <template v-if="surgeMultiplier > 1.05">
              · {{ surgeMultiplier.toFixed(1) }}x busy
            </template>
          </span>
        </div>

        <div class="buyer-ride-tiers" role="radiogroup" :aria-label="isParcel ? 'Choose delivery vehicle' : 'Choose your ride'">
          <button
            v-for="tier in vehicleTiers"
            :key="tier.id"
            type="button"
            role="radio"
            :aria-checked="vehicleType === tier.id"
            class="buyer-ride-tier"
            :class="{ 'buyer-ride-tier--active': vehicleType === tier.id }"
            @click="selectVehicle(tier.id)"
          >
            <span class="buyer-ride-tier__icon-wrap" aria-hidden="true">
              <Icon :icon="tier.icon" class="buyer-ride-tier__icon" />
            </span>
            <span class="buyer-ride-tier__info">
              <span class="buyer-ride-tier__top">
                <strong class="buyer-ride-tier__name">{{ tier.name }}</strong>
                <span class="buyer-ride-tier__badge">{{ tier.eta }} · {{ tier.capacity }}</span>
              </span>
              <span class="buyer-ride-tier__desc">{{ isParcel ? tier.parcelDesc : tier.desc }}</span>
            </span>
            <span class="buyer-ride-tier__price">
              <template v-if="hasRoute && quoting">
                <span class="buyer-ride-tier__loading">…</span>
              </template>
              <template v-else-if="hasRoute && hasTierOnlineDiscount(tier.id)">
                <span class="buyer-ride-tier__price-strike">{{ formatPrice(vehicleQuotes[tier.id]!.cashFee) }}</span>
                <strong class="buyer-ride-tier__price-discounted">{{ formatPrice(vehicleQuotes[tier.id]!.onlineTotalFee) }}</strong>
              </template>
              <template v-else-if="hasRoute && vehicleQuotes[tier.id] != null">
                <strong>{{ formatPrice(vehicleQuotes[tier.id]!.cashFee) }}</strong>
              </template>
              <template v-else>
                <span class="buyer-ride-tier__placeholder">Set route</span>
              </template>
            </span>
          </button>
        </div>

        <div class="buyer-ride-chips" role="group" aria-label="Payment method">
          <button
            type="button"
            class="buyer-ride-chip"
            :class="{ 'buyer-ride-chip--active': paymentMethod === 'cash' }"
            @click="paymentMethod = 'cash'"
          >
            <Icon icon="solar:banknote-2-bold" aria-hidden="true" />
            Cash
          </button>
          <button
            type="button"
            class="buyer-ride-chip"
            :class="{ 'buyer-ride-chip--active': paymentMethod === 'selcom' }"
            @click="paymentMethod = 'selcom'"
          >
            <Icon icon="solar:smartphone-2-bold" aria-hidden="true" />
            <span>Pay with Mobile or Card</span>
            <span v-if="selcomBadgeLabel" class="buyer-ride-chip__badge">{{ selcomBadgeLabel }}</span>
          </button>
        </div>

        <div class="buyer-ride-notes-wrap">
          <label class="buyer-ride-notes-label" for="ride-notes">{{ isParcel ? descriptionLabel : 'Pickup notes' }}</label>
          <textarea
            id="ride-notes"
            v-model="notes"
            class="buyer-ride-notes"
            rows="2"
            :placeholder="isParcel ? descriptionPlaceholder : 'Gate, landmark, or call on arrival'"
          />
        </div>
        <div class="buyer-ride-notes-wrap">
          <label class="buyer-ride-notes-label" for="ride-when">When</label>
          <div class="buyer-ride-pay">
            <button type="button" class="buyer-ride-chip" :class="{ 'buyer-ride-chip--active': scheduleMode === 'now' }" @click="scheduleMode = 'now'">Now</button>
            <button type="button" class="buyer-ride-chip" :class="{ 'buyer-ride-chip--active': scheduleMode === 'later' }" @click="scheduleMode = 'later'">{{ isParcel ? 'Deliver later' : 'Later' }}</button>
          </div>
          <input
            v-if="scheduleMode === 'later'"
            id="ride-when"
            v-model="scheduledLocal"
            class="buyer-ride-notes"
            type="datetime-local"
          />
        </div>

        <div v-if="hasRoute && quoting" class="buyer-ride-fare">
          <span class="buyer-ride-fare__label">{{ t('buyerXp.ride.quoteLoading') }}</span>
        </div>
        <div v-else-if="hasRoute && estimatedFare != null" class="buyer-ride-fare">
          <div class="buyer-ride-fare__meta">
            <span class="buyer-ride-fare__label">
              {{ selectedTier.name }} · {{ fareLabel }}
            </span>
            <span v-if="activeOnlineDiscount > 0" class="buyer-ride-fare__savings">
              Save {{ formatPrice(activeOnlineDiscount) }}
            </span>
          </div>
          <div class="buyer-ride-fare__pricing">
            <span v-if="activeOnlineDiscount > 0 && cashFare != null" class="buyer-ride-fare__strike">
              {{ formatPrice(cashFare) }}
            </span>
            <strong
              class="buyer-ride-fare__amount"
              :class="{ 'buyer-ride-fare__amount--discounted': activeOnlineDiscount > 0 }"
            >
              {{ formatPrice(estimatedFare) }}
            </strong>
          </div>
        </div>

        <p v-if="hasRoute && !auth.isAuthenticated" class="buyer-ride-msg buyer-ride-msg--hint">
          {{ isParcel ? t('buyerXp.parcel.signInPrompt') : t('buyerXp.ride.signInPrompt') }}
        </p>
        <p v-if="stepError" class="buyer-ride-msg buyer-ride-msg--err">{{ stepError }}</p>
        <p v-if="bookingError" class="buyer-ride-msg buyer-ride-msg--err">{{ bookingError }}</p>

        <button
          type="button"
          class="buyer-ride-cta"
          :disabled="!hasRoute || submitting"
          @click="onStartTrip"
        >
          <Icon :icon="primaryIcon" aria-hidden="true" />
          {{ primaryLabel }}
        </button>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { GoogleMap, Marker } from 'vue3-google-map'
import { ridesApi } from '@/api/rides'
import RidePlaceField from '@/components/buyer/RidePlaceField.vue'
import LiveRouteMap from '@/components/buyer/LiveRouteMap.vue'
import { useAuthStore } from '@/stores/auth'
import { isAuthSessionError } from '@/utils/authRedirect'

const props = withDefaults(
  defineProps<{
    mode?: 'ride' | 'parcel'
  }>(),
  { mode: 'ride' },
)

const DSM = { lat: -6.7924, lng: 39.2083 }
const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string) || ''

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const auth = useAuthStore()

type PlacePin = { label: string; lat: number | null; lng: number | null; mapPlaceId: number | null }

type VehicleId = 'boda' | 'bajaj' | 'car'

type VehicleTier = {
  id: VehicleId
  name: string
  icon: string
  eta: string
  capacity: string
  desc: string
  parcelDesc: string
}

const vehicleTiers: VehicleTier[] = [
  {
    id: 'boda',
    name: 'Bodaboda',
    icon: 'solar:scooter-bold',
    eta: '~3 min',
    capacity: '1 seat',
    desc: 'Fastest through traffic',
    parcelDesc: 'Documents & small parcels',
  },
  {
    id: 'bajaj',
    name: 'Bajaj',
    icon: 'solar:routing-2-bold',
    eta: '~4 min',
    capacity: '3 seats',
    desc: 'Affordable 3-wheeler ride',
    parcelDesc: 'Medium boxes & bags',
  },
  {
    id: 'car',
    name: 'Car',
    icon: 'solar:wheel-bold',
    eta: '~6 min',
    capacity: '4 seats',
    desc: 'Comfortable sedan with AC',
    parcelDesc: 'Large packages & fragile items',
  },
]

type VehicleQuoteEntry = {
  cashFee: number
  onlineTotalFee: number
  onlineDiscountAmount: number
  onlineDiscountPercent: number
  onlineDiscountMaxTzs: number
}

const pickup = reactive<PlacePin>({ label: '', lat: null, lng: null, mapPlaceId: null })
const dropoff = reactive<PlacePin>({ label: '', lat: null, lng: null, mapPlaceId: null })
const vehicleType = ref<VehicleId>(props.mode === 'parcel' ? 'boda' : 'bajaj')
const paymentMethod = ref<'cash' | 'selcom'>('cash')
const vehicleQuotes = reactive<Record<VehicleId, VehicleQuoteEntry | null>>({
  boda: null,
  bajaj: null,
  car: null,
})
const onlineDiscountPercent = ref<number>(0)
const onlineDiscountMaxTzs = ref<number>(0)
const routeDistanceKm = ref<number | null>(null)
const surgeMultiplier = ref<number>(1)
const notes = ref('')
const scheduleMode = ref<'now' | 'later'>('now')
const scheduledLocal = ref('')
const submitting = ref(false)
const quoting = ref(false)
const bookingError = ref('')
const stepError = ref('')
const isSelcomPayment = computed(() => paymentMethod.value === 'selcom')
const selectedQuote = computed<VehicleQuoteEntry | null>(() => vehicleQuotes[vehicleType.value])
const cashFare = computed<number | null>(() => selectedQuote.value?.cashFee ?? null)
const activeOnlineDiscount = computed<number>(() => {
  const q = selectedQuote.value
  if (!isSelcomPayment.value || !q || q.onlineTotalFee >= q.cashFee) return 0
  return q.onlineDiscountAmount > 0 ? q.onlineDiscountAmount : Math.max(0, q.cashFee - q.onlineTotalFee)
})
const estimatedFare = computed<number | null>(() => {
  const q = selectedQuote.value
  if (!q) return null
  if (isSelcomPayment.value && q.onlineTotalFee < q.cashFee) return q.onlineTotalFee
  return q.cashFee
})
const selcomBadgePercent = computed<number>(() => {
  const sel = selectedQuote.value
  if (sel && sel.onlineDiscountPercent > 0) return sel.onlineDiscountPercent
  if (onlineDiscountPercent.value > 0) return onlineDiscountPercent.value
  const anyTier = vehicleQuotes.boda ?? vehicleQuotes.bajaj ?? vehicleQuotes.car
  if (anyTier && anyTier.onlineDiscountPercent > 0) return anyTier.onlineDiscountPercent
  return 0
})
const selcomBadgeLabel = computed<string>(() => {
  const pct = selcomBadgePercent.value
  if (pct <= 0) return ''
  const formatted = Number.isInteger(pct) ? String(pct) : pct.toFixed(1).replace(/\.0$/, '')
  return `Save ${formatted}%`
})
const selectedTier = computed<VehicleTier>(
  () => vehicleTiers.find((v) => v.id === vehicleType.value) ?? vehicleTiers[0],
)
const mapRef = ref<{ map?: { fitBounds: (b: unknown, p?: number) => void; panTo: (c: { lat: number; lng: number }) => void; setZoom: (z: number) => void } } | null>(null)
const mapZoom = ref(13)

function hasTierOnlineDiscount(id: VehicleId): boolean {
  const q = vehicleQuotes[id]
  return Boolean(isSelcomPayment.value && q && q.onlineTotalFee < q.cashFee)
}

function selectVehicle(id: VehicleId) {
  vehicleType.value = id
}

const isParcel = computed(() => props.mode === 'parcel')

const pickupTitle = computed(() => (isParcel.value ? t('buyerXp.parcel.pickup') : t('buyerXp.ride.pickup')))
const dropoffTitle = computed(() => (isParcel.value ? t('buyerXp.parcel.dropoff') : t('buyerXp.ride.dropoff')))
const pickupPlaceholder = computed(() =>
  isParcel.value ? t('buyerXp.parcel.pickupPlaceholder') : t('buyerXp.ride.pickupPlaceholder'),
)
const dropoffPlaceholder = computed(() =>
  isParcel.value ? t('buyerXp.parcel.dropoffPlaceholder') : t('buyerXp.ride.dropoffPlaceholder'),
)
const swapLabel = computed(() => (isParcel.value ? t('buyerXp.parcel.swap') : t('buyerXp.ride.swap')))
const descriptionLabel = computed(() => t('buyerXp.parcel.description'))
const descriptionPlaceholder = computed(() => t('buyerXp.parcel.descriptionPlaceholder'))
const fareLabel = computed(() =>
  isParcel.value ? t('buyerXp.parcel.estimatedFare') : t('buyerXp.ride.estimatedFare'),
)
const submitLabel = computed(() =>
  isParcel.value ? t('buyerXp.parcel.sendParcel') : t('buyerXp.ride.startTrip'),
)
const submittingLabel = computed(() =>
  isParcel.value ? t('buyerXp.parcel.sending') : t('buyerXp.ride.startingTrip'),
)
const historyLabel = computed(() => t('buyerXp.ride.historyTitle'))

const hasRoute = computed(
  () =>
    Boolean(pickup.label.trim()) &&
    Boolean(dropoff.label.trim()) &&
    pickup.lat != null &&
    pickup.lng != null &&
    dropoff.lat != null &&
    dropoff.lng != null,
)

const canSwap = computed(
  () => Boolean(pickup.label.trim() || dropoff.label.trim() || pickup.lat != null || dropoff.lat != null),
)

const canBook = computed(
  () => hasRoute.value && estimatedFare.value != null && estimatedFare.value > 0,
)

const primaryLabel = computed(() => {
  if (submitting.value) return submittingLabel.value
  if (!auth.isAuthenticated) {
    return isParcel.value ? t('buyerXp.parcel.signInToSend') : t('buyerXp.ride.signInToBook')
  }
  if (hasRoute.value && estimatedFare.value != null && estimatedFare.value > 0) {
    if (activeOnlineDiscount.value > 0) {
      return `Confirm ${selectedTier.value.name} · ${formatPrice(estimatedFare.value)} · Save ${formatPrice(activeOnlineDiscount.value)}`
    }
    return `Confirm ${selectedTier.value.name} · ${formatPrice(estimatedFare.value)}`
  }
  return submitLabel.value
})

const primaryIcon = computed(() => (isParcel.value ? 'solar:box-bold' : selectedTier.value.icon))

const mapCenter = computed(() => {
  if (pickup.lat != null && pickup.lng != null && dropoff.lat == null) {
    return { lat: pickup.lat, lng: pickup.lng }
  }
  if (dropoff.lat != null && dropoff.lng != null && pickup.lat == null) {
    return { lat: dropoff.lat, lng: dropoff.lng }
  }
  if (pickup.lat != null && pickup.lng != null && dropoff.lat != null && dropoff.lng != null) {
    return {
      lat: (pickup.lat + dropoff.lat) / 2,
      lng: (pickup.lng + dropoff.lng) / 2,
    }
  }
  return DSM
})

const pickupMarker = computed(() => {
  if (pickup.lat == null || pickup.lng == null) return null
  return {
    position: { lat: pickup.lat, lng: pickup.lng },
    title: pickup.label || 'Pickup',
  }
})

const dropoffMarker = computed(() => {
  if (dropoff.lat == null || dropoff.lng == null) return null
  return {
    position: { lat: dropoff.lat, lng: dropoff.lng },
    title: dropoff.label || 'Dropoff',
  }
})

function fallbackPinStyle(pin: PlacePin) {
  const lat = pin.lat ?? DSM.lat
  const lng = pin.lng ?? DSM.lng
  const latSpan = 0.08
  const lngSpan = 0.08
  const top = ((DSM.lat + latSpan / 2 - lat) / latSpan) * 100
  const left = ((lng - (DSM.lng - lngSpan / 2)) / lngSpan) * 100
  return {
    top: `${Math.min(92, Math.max(8, top))}%`,
    left: `${Math.min(92, Math.max(8, left))}%`,
  }
}

function fitMapToRoute() {
  const map = mapRef.value?.map
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const g = (window as any).google
  if (!map || !g?.maps) return
  if (pickup.lat != null && pickup.lng != null && dropoff.lat != null && dropoff.lng != null) {
    const bounds = new g.maps.LatLngBounds()
    bounds.extend({ lat: pickup.lat, lng: pickup.lng })
    bounds.extend({ lat: dropoff.lat, lng: dropoff.lng })
    map.fitBounds(bounds, 72)
    return
  }
  if (pickup.lat != null && pickup.lng != null) {
    map.panTo({ lat: pickup.lat, lng: pickup.lng })
    map.setZoom(14)
  } else if (dropoff.lat != null && dropoff.lng != null) {
    map.panTo({ lat: dropoff.lat, lng: dropoff.lng })
    map.setZoom(14)
  }
}

function onHistoryNav(event: MouseEvent) {
  if (auth.isAuthenticated) return
  event.preventDefault()
  void router.push({
    name: 'auth.sign-in',
    query: { redirectedFrom: router.resolve({ name: 'buyer.rides' }).fullPath },
  })
}

function formatPrice(val: number) {
  return new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(val)
}

function clearQuotes() {
  vehicleQuotes.boda = null
  vehicleQuotes.bajaj = null
  vehicleQuotes.car = null
  onlineDiscountPercent.value = 0
  onlineDiscountMaxTzs.value = 0
  routeDistanceKm.value = null
  surgeMultiplier.value = 1
}

function swapRoute() {
  const p = { ...pickup }
  pickup.label = dropoff.label
  pickup.lat = dropoff.lat
  pickup.lng = dropoff.lng
  pickup.mapPlaceId = dropoff.mapPlaceId
  dropoff.label = p.label
  dropoff.lat = p.lat
  dropoff.lng = p.lng
  dropoff.mapPlaceId = p.mapPlaceId
  clearQuotes()
}

type QuoteOptionRow = {
  vehicle_type?: string
  total_fee?: number
  online_discount_percent?: number
  online_discount_max_tzs?: number
  online_discount_amount?: number
  online_total_fee?: number
}
type QuoteResponseShape = {
  total_fee?: number
  distance_km?: number
  surge_multiplier?: number
  online_discount_percent?: number
  online_discount_max_tzs?: number
  online_discount_amount?: number
  online_total_fee?: number
  vehicle_options?: QuoteOptionRow[]
}

function parsePositiveNumber(val: unknown): number {
  return typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : 0
}

function parseVehicleQuote(
  row: QuoteOptionRow,
  top?: QuoteResponseShape,
): VehicleQuoteEntry | null {
  if (typeof row.total_fee !== 'number' || !Number.isFinite(row.total_fee)) return null
  const cashFee = Math.round(row.total_fee)
  const pct = parsePositiveNumber(row.online_discount_percent) || parsePositiveNumber(top?.online_discount_percent)
  const maxTzs = Math.round(
    parsePositiveNumber(row.online_discount_max_tzs) || parsePositiveNumber(top?.online_discount_max_tzs),
  )

  let onlineTotalFee = cashFee
  let onlineDiscountAmount = 0

  if (typeof row.online_total_fee === 'number' && Number.isFinite(row.online_total_fee)) {
    onlineTotalFee = Math.max(0, Math.round(row.online_total_fee))
    const rawDiscount = parsePositiveNumber(row.online_discount_amount)
    onlineDiscountAmount = rawDiscount > 0 ? Math.round(rawDiscount) : Math.max(0, cashFee - onlineTotalFee)
  } else if (parsePositiveNumber(row.online_discount_amount) > 0) {
    onlineDiscountAmount = Math.min(cashFee, Math.round(row.online_discount_amount!))
    onlineTotalFee = Math.max(0, cashFee - onlineDiscountAmount)
  }

  if (onlineTotalFee >= cashFee) {
    onlineTotalFee = cashFee
    onlineDiscountAmount = 0
  }

  return {
    cashFee,
    onlineTotalFee,
    onlineDiscountAmount,
    onlineDiscountPercent: pct,
    onlineDiscountMaxTzs: maxTzs,
  }
}

async function refreshQuote() {
  if (!hasRoute.value) {
    clearQuotes()
    return false
  }
  quoting.value = true
  try {
    const { data } = await ridesApi.getQuote({
      pickup_lat: pickup.lat!,
      pickup_lng: pickup.lng!,
      dropoff_lat: dropoff.lat!,
      dropoff_lng: dropoff.lng!,
      vehicle_type: vehicleType.value,
    })
    const q = (data ?? {}) as QuoteResponseShape
    routeDistanceKm.value = typeof q.distance_km === 'number' ? q.distance_km : null
    surgeMultiplier.value = typeof q.surge_multiplier === 'number' ? q.surge_multiplier : 1
    onlineDiscountPercent.value = parsePositiveNumber(q.online_discount_percent)
    onlineDiscountMaxTzs.value = Math.round(parsePositiveNumber(q.online_discount_max_tzs))

    const opts = Array.isArray(q.vehicle_options) ? q.vehicle_options : []
    let populated = false
    for (const row of opts) {
      const vt = String(row.vehicle_type ?? '').toLowerCase()
      if (vt === 'boda' || vt === 'bajaj' || vt === 'car') {
        const entry = parseVehicleQuote(row, q)
        if (entry) {
          vehicleQuotes[vt] = entry
          if (onlineDiscountPercent.value === 0 && entry.onlineDiscountPercent > 0) {
            onlineDiscountPercent.value = entry.onlineDiscountPercent
          }
          if (onlineDiscountMaxTzs.value === 0 && entry.onlineDiscountMaxTzs > 0) {
            onlineDiscountMaxTzs.value = entry.onlineDiscountMaxTzs
          }
          populated = true
        }
      }
    }

    // Fallback if older backend omits vehicle_options: fetch each tier in parallel.
    if (!populated) {
      const tiers: VehicleId[] = ['boda', 'bajaj', 'car']
      const results = await Promise.allSettled(
        tiers.map((vt) =>
          ridesApi.getQuote({
            pickup_lat: pickup.lat!,
            pickup_lng: pickup.lng!,
            dropoff_lat: dropoff.lat!,
            dropoff_lng: dropoff.lng!,
            vehicle_type: vt,
          }),
        ),
      )
      results.forEach((res, idx) => {
        if (res.status === 'fulfilled') {
          const tierData = (res.value.data ?? {}) as QuoteResponseShape
          const entry = parseVehicleQuote(tierData, tierData)
          if (entry) {
            vehicleQuotes[tiers[idx]] = entry
            if (onlineDiscountPercent.value === 0 && entry.onlineDiscountPercent > 0) {
              onlineDiscountPercent.value = entry.onlineDiscountPercent
            }
            if (onlineDiscountMaxTzs.value === 0 && entry.onlineDiscountMaxTzs > 0) {
              onlineDiscountMaxTzs.value = entry.onlineDiscountMaxTzs
            }
          }
        }
      })
    } else if (vehicleQuotes[vehicleType.value] == null && typeof q.total_fee === 'number') {
      const entry = parseVehicleQuote(q, q)
      if (entry) vehicleQuotes[vehicleType.value] = entry
    }

    return estimatedFare.value != null && estimatedFare.value > 0
  } catch {
    clearQuotes()
    return false
  } finally {
    quoting.value = false
  }
}

function onStartTrip() {
  void submit()
}

async function submit() {
  stepError.value = ''
  bookingError.value = ''
  if (!hasRoute.value) {
    stepError.value = t('buyerXp.ride.routeRequired')
    return
  }

  if (scheduleMode.value === 'later') {
    const when = scheduledLocal.value ? new Date(scheduledLocal.value) : null
    if (!when || Number.isNaN(when.getTime()) || when.getTime() < Date.now() + 10 * 60 * 1000) {
      stepError.value = 'Choose a pickup time at least 10 minutes from now.'
      return
    }
  }

  if (!auth.isAuthenticated) {
    await router.push({ name: 'auth.sign-in', query: { redirectedFrom: route.fullPath } })
    return
  }

  if (estimatedFare.value == null || estimatedFare.value <= 0) {
    const ok = await refreshQuote()
    if (!ok || estimatedFare.value == null) {
      stepError.value = t('buyerXp.ride.quoteUnavailable')
      return
    }
  }

  if (!canBook.value || estimatedFare.value == null) return

  submitting.value = true
  try {
    const { data } = await ridesApi.requestRide({
      pickup_address: pickup.label.trim(),
      dropoff_address: dropoff.label.trim(),
      pickup_lat: pickup.lat!,
      pickup_lng: pickup.lng!,
      dropoff_lat: dropoff.lat!,
      dropoff_lng: dropoff.lng!,
      pickup_map_place_id: pickup.mapPlaceId ?? undefined,
      dropoff_map_place_id: dropoff.mapPlaceId ?? undefined,
      fare: estimatedFare.value,
      vehicle_type: vehicleType.value,
      payment_method: paymentMethod.value,
      trip_type: isParcel.value ? 'parcel' : 'passenger',
      notes: notes.value.trim() || undefined,
      schedule_type: scheduleMode.value,
      scheduled_pickup_at: scheduleMode.value === 'later' && scheduledLocal.value
        ? new Date(scheduledLocal.value).toISOString()
        : undefined,
    })
    const booked = data as { id?: number; payment_gateway_url?: string }
    if (booked.payment_gateway_url && paymentMethod.value === 'selcom') {
      window.location.href = booked.payment_gateway_url
      return
    }
    if (booked.id) {
      await router.push({ name: 'buyer.ride.detail', params: { id: String(booked.id) }, query: { booked: '1' } })
    }
  } catch (e: unknown) {
    if (isAuthSessionError(e)) return
    const err = e as { response?: { data?: { detail?: string; error?: string } } }
    bookingError.value =
      err.response?.data?.detail ??
      err.response?.data?.error ??
      (isParcel.value ? t('buyerXp.parcel.couldNotSend') : t('buyerXp.ride.couldNotBook'))
  } finally {
    submitting.value = false
  }
}

watch(
  () => [pickup.lat, pickup.lng, dropoff.lat, dropoff.lng] as const,
  () => {
    clearQuotes()
    fitMapToRoute()
    if (hasRoute.value) void refreshQuote()
  },
)

watch(mapRef, (el) => {
  if (el?.map) fitMapToRoute()
})

onMounted(async () => {
  const p = String(route.query.pickup ?? '').trim()
  const d = String(route.query.dropoff ?? '').trim()
  if (p) pickup.label = p
  if (d) dropoff.label = d
  try {
    const { data } = await ridesApi.listRides()
    const rows = Array.isArray(data) ? data : (data as { results?: unknown[] })?.results ?? []
    const closed = new Set(['delivered', 'completed', 'cancelled', 'canceled', 'failed'])
    const active = (rows as Array<Record<string, unknown>>).find((r) => {
      const s = String(r.status ?? '').toLowerCase().replace(/-/g, '_')
      return !closed.has(s)
    })
    if (active?.id != null) {
      stepError.value = t('buyerXp.ride.activeRideBlock')
      await router.replace({ name: 'buyer.ride.detail', params: { id: String(active.id) } })
    }
  } catch {
    /* ignore — booking still available if list fails */
  }
})
</script>
