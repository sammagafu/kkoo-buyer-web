<template>
  <div class="buyer-xp buyer-xp--wide buyer-ride-detail-page">
    <header class="buyer-page-head">
      <div class="buyer-page-head__row">
        <button type="button" class="buyer-page-head__back" :aria-label="t('buyerXp.common.back')" @click="router.back()">
          <Icon icon="solar:arrow-left-linear" />
        </button>
        <div>
          <h1 class="buyer-page-head__title">{{ t('buyerXp.common.rideNumber', { number: ride?.id || id }) }}</h1>
          <p v-if="displayStatus" class="buyer-page-head__meta">
            <span :class="rideStatusPillClass(rideStatus)">{{ displayStatus }}</span>
            <span v-if="tripTypeLabel" class="buyer-ride-trip-card__type ms-2">{{ tripTypeLabel }}</span>
          </p>
        </div>
      </div>
    </header>

    <p v-if="loading && !ride" class="shop-products__status">{{ t('buyerXp.common.loading') }}</p>
    <p v-else-if="error" class="buyer-xp-toast buyer-xp-toast--err">{{ error }}</p>

    <template v-else-if="ride">
      <section v-if="justBooked" class="buyer-just-placed">
        <p class="buyer-just-placed__title">{{ t('buyerXp.ride.justBookedTitle') }}</p>
        <p class="buyer-just-placed__body">{{ t('buyerXp.ride.justBookedBody') }}</p>
        <BuyerPostSuccessTrust channel="move" :subject-id="id" />
      </section>

      <section class="buyer-ride-detail-hero">
        <p class="buyer-ride-detail-hero__label">{{ t('buyerXp.ride.fare') }}</p>
        <p class="buyer-ride-detail-hero__fare">{{ formatMoney(ride.fare ?? ride.fare_amount ?? ride.estimated_fare) }}</p>
        <p v-if="ride.created_at" class="buyer-ride-detail-hero__meta">{{ formatWhen(ride.created_at) }}</p>
      </section>

      <section class="buyer-detail-card">
        <BuyerSectionHeader :title="t('buyerXp.ride.tripSummary')" />
        <BuyerRideRouteSummary
          class="mt-2"
          :pickup-title="t('buyerXp.ride.pickupLabel')"
          :dropoff-title="t('buyerXp.ride.dropoffLabel')"
          :pickup-address="String(ride.pickup_address ?? '')"
          :dropoff-address="String(ride.dropoff_address ?? '')"
          :aria-label="t('buyerXp.ride.routeSummary')"
        />
        <div v-if="vehicleLabel" class="buyer-ride-detail-meta mt-3">
          <span class="buyer-ride-detail-meta__label">{{ t('buyerXp.ride.vehicleLabel') }}</span>
          <span class="buyer-ride-detail-meta__value">{{ vehicleLabel }}</span>
        </div>
        <div v-if="scheduledLabel" class="buyer-ride-detail-meta mt-3">
          <span class="buyer-ride-detail-meta__label">Scheduled pickup</span>
          <span class="buyer-ride-detail-meta__value">{{ scheduledLabel }}</span>
        </div>
        <div v-if="rideNotes" class="buyer-ride-detail-meta mt-3">
          <span class="buyer-ride-detail-meta__label">Notes</span>
          <span class="buyer-ride-detail-meta__value">{{ rideNotes }}</span>
        </div>
        <p v-if="relayLabel" class="buyer-ride-detail-meta mt-3">{{ relayLabel }}</p>
        <p v-if="dispatchStatus === 'scheduled'" class="buyer-ride-detail-meta mt-3">
          This trip is booked for later. Driver search starts closer to pickup.
        </p>
        <div v-if="hasMapsLinks" class="buyer-ride-maps">
          <button
            type="button"
            class="buyer-venue__chip buyer-venue__chip--primary"
            :aria-expanded="mapsDrawerOpen"
            @click="mapsDrawerOpen = !mapsDrawerOpen"
          >
            <Icon icon="solar:map-point-bold" aria-hidden="true" />
            {{ t('buyerXp.ride.openGoogleMaps') }}
          </button>
          <div v-if="mapsDrawerOpen" class="buyer-ride-maps__drawer" role="menu">
            <a
              v-if="routeMapsUrl"
              :href="routeMapsUrl"
              target="_blank"
              rel="noopener"
              class="buyer-ride-maps__link"
              role="menuitem"
            >
              {{ t('buyerXp.ride.openRouteInMaps') }}
            </a>
            <a
              v-if="pickupMapsUrl"
              :href="pickupMapsUrl"
              target="_blank"
              rel="noopener"
              class="buyer-ride-maps__link"
              role="menuitem"
            >
              {{ t('buyerXp.ride.openPickupInMaps') }}
            </a>
            <a
              v-if="dropoffMapsUrl"
              :href="dropoffMapsUrl"
              target="_blank"
              rel="noopener"
              class="buyer-ride-maps__link"
              role="menuitem"
            >
              {{ t('buyerXp.ride.openDropoffInMaps') }}
            </a>
          </div>
        </div>
      </section>

      <section v-if="tracking || isActiveTrip" class="buyer-detail-card buyer-ride-detail-tracking">
        <BuyerSectionHeader :title="t('buyerXp.ride.liveTracking')" />
        <LiveRouteMap
          v-if="liveRidePickup || liveRideDropoff || liveRideDriver"
          :pickup="liveRidePickup"
          :dropoff="liveRideDropoff"
          :rider="liveRideDriver"
          :rider-distance-km="typeof tracking?.rider_distance_km === 'number' ? tracking.rider_distance_km : null"
          :rider-distance-meters="typeof tracking?.rider_distance_meters === 'number' ? tracking.rider_distance_meters : null"
          :rider-eta-minutes="typeof tracking?.rider_eta_minutes === 'number' ? tracking.rider_eta_minutes : null"
          :rider-leg="typeof tracking?.rider_leg === 'string' ? tracking.rider_leg : null"
          pickup-label="Pickup"
          dropoff-label="Destination"
          class="mb-3"
        />
        <div class="buyer-ride-detail-tracking__grid">
          <div class="buyer-ride-detail-stat">
            <span class="buyer-ride-detail-stat__label">{{ t('buyerXp.common.status') }}</span>
            <span :class="rideStatusPillClass(rideStatus)">{{ displayStatus }}</span>
          </div>
          <div v-if="riderName" class="buyer-ride-detail-stat">
            <span class="buyer-ride-detail-stat__label">{{ t('buyerXp.ride.rider') }}</span>
            <span class="buyer-ride-detail-stat__value">{{ riderName }}</span>
          </div>
          <div v-if="liveRideDistanceLabel" class="buyer-ride-detail-stat">
            <span class="buyer-ride-detail-stat__label">Driver distance</span>
            <span class="buyer-ride-detail-stat__value">{{ liveRideDistanceLabel }}</span>
          </div>
          <div v-if="pickupEta" class="buyer-ride-detail-stat">
            <span class="buyer-ride-detail-stat__label">{{ t('buyerXp.ride.etaPickup') }}</span>
            <span class="buyer-ride-detail-stat__value">{{ pickupEta }}</span>
          </div>
        </div>
        <a
          v-if="mapUrl"
          :href="mapUrl"
          target="_blank"
          rel="noopener"
          class="buyer-venue__chip buyer-venue__chip--primary buyer-ride-detail-tracking__map"
        >
          <Icon icon="solar:map-point-bold" aria-hidden="true" />
          {{ t('buyerXp.ride.openMap') }}
        </a>
      </section>

      <div class="buyer-ride-detail-actions">
        <button
          v-if="canSendSos"
          type="button"
          class="buyer-venue__chip"
          :disabled="sendingSos"
          @click="sendSos"
        >
          {{ sendingSos ? 'Sending SOS…' : 'SOS' }}
        </button>
        <button
          v-if="canCancel"
          type="button"
          class="buyer-venue__chip buyer-ride-detail-actions__cancel"
          :disabled="cancelling"
          @click="cancel"
        >
          {{ cancelling ? t('buyerXp.ride.requesting') : t('buyerXp.ride.cancelRide') }}
        </button>
        <RouterLink :to="{ name: 'buyer.rides' }" class="buyer-venue__chip">
          {{ t('buyerXp.ride.historyTitle') }}
        </RouterLink>
      </div>

      <BuyerPostSuccessTrust v-if="!justBooked" channel="move" :subject-id="id" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { ridesApi } from '@/api/rides'
import { formatApiError } from '@/utils/formatApiError'
import { formatRideStatus, rideStatusPillClass } from '@/utils/buyerFormat'
import BuyerSectionHeader from '@/components/buyer/experience/BuyerSectionHeader.vue'
import LiveRouteMap from '@/components/buyer/LiveRouteMap.vue'
import BuyerRideRouteSummary from '@/components/buyer/experience/BuyerRideRouteSummary.vue'
import BuyerPostSuccessTrust from '@/components/buyer/experience/BuyerPostSuccessTrust.vue'

const props = defineProps<{ id: string }>()
const route = useRoute()
const router = useRouter()
const { t } = useI18n()

type RideRow = Record<string, unknown>
type TrackingRow = Record<string, unknown>

const ride = ref<RideRow | null>(null)
const tracking = ref<TrackingRow | null>(null)
const loading = ref(false)
const error = ref('')
const cancelling = ref(false)
const sendingSos = ref(false)

const canSendSos = computed(() => {
  const status = String(tracking.value?.assignment_status ?? rideStatus.value).toLowerCase().replace(/-/g, '_')
  return ['assigned', 'accepted', 'en_route', 'arriving', 'driver_arrived', 'picked_up', 'in_progress'].includes(status)
})
let pollTimer: ReturnType<typeof setInterval> | undefined

const justBooked = computed(() => String(route.query.booked ?? '') === '1')

const rideStatus = computed(() => tracking.value?.status ?? ride.value?.status ?? '')

const dispatchStatus = computed(() =>
  String(tracking.value?.dispatch_status ?? ride.value?.dispatch_status ?? '').toLowerCase(),
)

const displayStatus = computed(() =>
  dispatchStatus.value === 'scheduled' ? 'Booked for later' : formatRideStatus(rideStatus.value),
)

const scheduledLabel = computed(() => {
  const later = String(ride.value?.schedule_type ?? tracking.value?.schedule_type ?? '') === 'later'
  const raw = ride.value?.scheduled_pickup_at ?? tracking.value?.scheduled_pickup_at
  if (!later || !raw) return ''
  return formatWhen(raw)
})

const rideNotes = computed(() => String(ride.value?.notes ?? tracking.value?.notes ?? '').trim())

const relayLabel = computed(() => {
  const status = String(ride.value?.relay_status ?? tracking.value?.relay_status ?? '').toLowerCase()
  if (status === 'waiting') return 'This parcel waits for collection, then a car takes it to the dispatch center.'
  if (status === 'trunk') return 'A car is collecting this parcel for the dispatch center.'
  if (status === 'last_mile') return 'A boda is taking this parcel from the dispatch center to the drop-off.'
  return ''
})

const tripTypeLabel = computed(() => {
  const type = String(ride.value?.trip_type ?? 'passenger').toLowerCase()
  if (type === 'parcel') return t('buyerXp.ride.tripTypeParcel')
  return t('buyerXp.ride.tripTypeRide')
})

const vehicleLabel = computed(() => {
  const v = String(ride.value?.vehicle_type ?? '').toLowerCase()
  if (v === 'boda') return t('buyerXp.ride.boda')
  if (v === 'bajaj') return t('buyerXp.ride.bajaj')
  if (v === 'car') return t('buyerXp.ride.car')
  return String(ride.value?.vehicle_type ?? '').trim()
})

const riderName = computed(() => {
  const rider = tracking.value?.rider as Record<string, unknown> | undefined
  return String(rider?.full_name ?? tracking.value?.rider_name ?? '').trim()
})

const pickupEta = computed(() => {
  const liveMin = tracking.value?.rider_eta_minutes
  if (typeof liveMin === 'number' && liveMin > 0) return `~${liveMin} min`
  const sec = tracking.value?.estimated_pickup_eta_seconds
  if (typeof sec === 'number' && sec > 0) return `${Math.round(sec / 60)} min`
  return ''
})

const liveRidePickup = computed(() => {
  const tp = tracking.value?.pickup as { lat?: number; lng?: number } | undefined
  if (tp && typeof tp.lat === 'number' && typeof tp.lng === 'number' && (tp.lat !== 0 || tp.lng !== 0)) {
    return { lat: tp.lat, lng: tp.lng }
  }
  return rideCoord(ride.value, 'pickup_lat', 'pickup_lng')
})

const liveRideDropoff = computed(() => {
  const td = tracking.value?.dropoff as { lat?: number; lng?: number } | undefined
  if (td && typeof td.lat === 'number' && typeof td.lng === 'number' && (td.lat !== 0 || td.lng !== 0)) {
    return { lat: td.lat, lng: td.lng }
  }
  return rideCoord(ride.value, 'dropoff_lat', 'dropoff_lng')
})

const liveRideDriver = computed(() => {
  const r = tracking.value?.rider_location as { lat?: number; lng?: number } | undefined
  if (r && typeof r.lat === 'number' && typeof r.lng === 'number' && (r.lat !== 0 || r.lng !== 0)) {
    return { lat: r.lat, lng: r.lng }
  }
  return null
})

const liveRideDistanceLabel = computed(() => {
  const m = typeof tracking.value?.rider_distance_meters === 'number'
    ? tracking.value.rider_distance_meters
    : typeof tracking.value?.rider_distance_km === 'number'
      ? tracking.value.rider_distance_km * 1000
      : null
  if (m == null || m <= 0) return ''
  const dist = m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`
  const dest = tracking.value?.rider_leg === 'to_pickup' ? 'from pickup' : 'to destination'
  return `${dist} ${dest}`
})

const mapsDrawerOpen = ref(false)

function mapsSearchUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
}

function rideCoord(row: RideRow | null, latKey: string, lngKey: string) {
  if (!row) return null
  const lat = Number(row[latKey])
  const lng = Number(row[lngKey])
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { lat, lng }
}

const pickupMapsUrl = computed(() => {
  const c = rideCoord(ride.value, 'pickup_lat', 'pickup_lng')
  return c ? mapsSearchUrl(c.lat, c.lng) : ''
})

const dropoffMapsUrl = computed(() => {
  const c = rideCoord(ride.value, 'dropoff_lat', 'dropoff_lng')
  return c ? mapsSearchUrl(c.lat, c.lng) : ''
})

const routeMapsUrl = computed(() => {
  const pickup = rideCoord(ride.value, 'pickup_lat', 'pickup_lng')
  const drop = rideCoord(ride.value, 'dropoff_lat', 'dropoff_lng')
  if (pickup && drop) {
    return `https://www.google.com/maps/dir/?api=1&origin=${pickup.lat},${pickup.lng}&destination=${drop.lat},${drop.lng}&travelmode=driving`
  }
  return dropoffMapsUrl.value || pickupMapsUrl.value
})

const hasMapsLinks = computed(
  () => Boolean(routeMapsUrl.value || pickupMapsUrl.value || dropoffMapsUrl.value),
)

const mapUrl = computed(() => {
  const link = tracking.value?.gps_track_link ?? tracking.value?.map_url
  if (link) return String(link)
  const loc = tracking.value?.rider_location as Record<string, unknown> | undefined
  const lat = Number(loc?.lat ?? loc?.latitude)
  const lng = Number(loc?.lng ?? loc?.longitude)
  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    return mapsSearchUrl(lat, lng)
  }
  return routeMapsUrl.value
})

const isActiveTrip = computed(() => {
  const s = String(rideStatus.value).toLowerCase()
  return !['delivered', 'completed', 'cancelled', 'canceled', 'failed'].includes(s)
})

const canCancel = computed(() => {
  const s = String(rideStatus.value).toLowerCase().replace(/-/g, '_')
  const as = String(tracking.value?.assignment_status ?? '').toLowerCase().replace(/-/g, '_')
  if (as === 'picked_up' || as === 'delivered') return false
  if (['picked_up', 'in_progress', 'delivered', 'completed'].includes(s)) return false
  return [
    'pending',
    'searching',
    'scheduled',
    'assigned',
    'accepted',
    'requested',
    'offered',
    'en_route',
    'arriving',
    'driver_arrived',
  ].includes(s)
})

function formatMoney(v: unknown) {
  const n = Number(v)
  if (!Number.isFinite(n)) return '—'
  return new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(n)
}

function formatWhen(value: unknown) {
  const date = new Date(String(value))
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

async function loadTracking(rid: string | number) {
  try {
    const tr = await ridesApi.getRideTracking(rid)
    tracking.value = tr.data as TrackingRow
  } catch {
    tracking.value = null
  }
}

function configurePoll() {
  if (pollTimer) clearInterval(pollTimer)
  const s = String(rideStatus.value).toLowerCase()
  const closed = ['delivered', 'completed', 'cancelled', 'canceled', 'failed']
  if (closed.includes(s)) return
  pollTimer = setInterval(async () => {
    const rid = ride.value?.id ?? props.id
    if (!rid) return
    await loadTracking(rid as string | number)
    const st = String(tracking.value?.status ?? '').toLowerCase()
    if (closed.includes(st) && pollTimer) clearInterval(pollTimer)
  }, 12000)
}

async function load() {
  const rid = props.id || String(route.params.id ?? '')
  loading.value = true
  try {
    const { data } = await ridesApi.getRide(rid)
    ride.value = data as RideRow
    await loadTracking(rid)
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.ride.notFound'))
  } finally {
    loading.value = false
    configurePoll()
  }
}

async function sendSos() {
  if (!window.confirm('Send an SOS to Kkoo support for this trip?')) return
  sendingSos.value = true
  try {
    await ridesApi.sendSos(props.id)
    window.alert('SOS sent. Support has been alerted.')
    if (window.confirm('Call 112 now?')) {
      window.location.href = 'tel:112'
    }
  } catch (e: unknown) {
    window.alert(formatApiError(e, 'Could not send SOS'))
  } finally {
    sendingSos.value = false
  }
}

async function cancel() {
  const rid = ride.value?.id ?? props.id
  if (!rid) return
  cancelling.value = true
  try {
    await ridesApi.cancelRide(rid as number | string, { cancel_reason: 'Cancelled by passenger' })
    await load()
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.ride.couldNotCancel'))
  } finally {
    cancelling.value = false
  }
}

onMounted(load)
onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})
</script>
