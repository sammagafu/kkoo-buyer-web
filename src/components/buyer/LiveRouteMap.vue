<template>
  <div v-if="hasAnyPoint" class="live-route-map border rounded-4 overflow-hidden position-relative">
    <div ref="viewportRef" class="live-route-map__canvas">
      <img
        v-for="t in visibleTiles"
        :key="t.key"
        :src="t.url"
        alt=""
        class="live-route-map__tile"
        :style="{ left: `${t.left}px`, top: `${t.top}px` }"
        draggable="false"
      />

      <!-- Real road-following SVG route (only rendered when road geometry is loaded) -->
      <svg
        v-if="basePathD || riderLegPathD"
        class="live-route-map__svg"
        :viewBox="`0 0 ${viewportW} ${viewportH}`"
        preserveAspectRatio="none"
      >
        <template v-if="basePathD">
          <path :d="basePathD" fill="none" stroke="#ffffff" :stroke-width="riderLegPathD ? 6 : 8" stroke-linecap="round" stroke-linejoin="round" />
          <path
            :d="basePathD"
            fill="none"
            :stroke="riderLegPathD ? 'rgba(92, 48, 143, 0.45)' : '#5c308f'"
            :stroke-width="riderLegPathD ? 3.5 : 4.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </template>
        <template v-if="riderLegPathD">
          <path :d="riderLegPathD" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
          <path :d="riderLegPathD" fill="none" stroke="#f7a829" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        </template>
      </svg>

      <!-- Pickup marker -->
      <div
        v-if="pickupPx"
        class="live-route-map__pin live-route-map__pin--pickup"
        :style="{ left: `${pickupPx.x}px`, top: `${pickupPx.y}px` }"
        :title="pickupLabel || 'Pickup'"
      >
        <span>P</span>
      </div>

      <!-- Drop-off / Buyer marker -->
      <div
        v-if="dropoffPx"
        class="live-route-map__pin live-route-map__pin--dropoff"
        :style="{ left: `${dropoffPx.x}px`, top: `${dropoffPx.y}px` }"
        :title="dropoffLabel || 'You'"
      >
        <span>Y</span>
      </div>

      <!-- Live rider marker -->
      <div
        v-if="riderPx"
        class="live-route-map__pin live-route-map__pin--rider"
        :style="{ left: `${riderPx.x}px`, top: `${riderPx.y}px` }"
        title="Rider live location"
      >
        <span>●</span>
      </div>
    </div>

    <!-- Live distance & ETA HUD pill -->
    <div v-if="statusPill" class="live-route-map__hud">
      <span class="live-route-map__hud-dot"></span>
      <span>{{ statusPill }}</span>
    </div>

    <!-- Zoom controls -->
    <div class="live-route-map__zoom">
      <button type="button" class="btn btn-light btn-sm border" aria-label="Zoom in" @click="adjustZoom(1)">+</button>
      <button type="button" class="btn btn-light btn-sm border" aria-label="Zoom out" @click="adjustZoom(-1)">−</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import api from '@/api/client'

type LatLng = { lat: number; lng: number }

const props = withDefaults(
  defineProps<{
    pickup?: LatLng | null
    dropoff?: LatLng | null
    rider?: LatLng | null
    riderDistanceKm?: number | null
    riderDistanceMeters?: number | null
    riderEtaMinutes?: number | null
    riderLeg?: string | null
    pickupLabel?: string
    dropoffLabel?: string
    height?: number
  }>(),
  {
    pickup: null,
    dropoff: null,
    rider: null,
    riderDistanceKm: null,
    riderDistanceMeters: null,
    riderEtaMinutes: null,
    riderLeg: null,
    pickupLabel: 'Pickup',
    dropoffLabel: 'Your location',
    height: 260,
  },
)

const TILE_SIZE = 256
const viewportRef = ref<HTMLElement | null>(null)
const viewportW = ref(640)
const viewportH = ref(props.height)
const zoom = ref(14)
const center = ref<LatLng>({ lat: -6.8161, lng: 39.2804 })

const baseRouteCoords = ref<Array<[number, number]>>([])
const riderLegCoords = ref<Array<[number, number]>>([])
const routeDistMeters = ref<number | null>(null)
const routeEtaMin = ref<number | null>(null)

function validPt(p: LatLng | null | undefined): p is LatLng {
  return !!p && Number.isFinite(p.lat) && Number.isFinite(p.lng) && (p.lat !== 0 || p.lng !== 0)
}

const hasAnyPoint = computed(() => validPt(props.pickup) || validPt(props.dropoff) || validPt(props.rider))

function latLngToWorldPx(lat: number, lng: number, z: number) {
  const scale = TILE_SIZE * Math.pow(2, z)
  const x = ((lng + 180) / 360) * scale
  const sinLat = Math.sin((lat * Math.PI) / 180)
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale
  return { x, y }
}

const centerWorld = computed(() => latLngToWorldPx(center.value.lat, center.value.lng, zoom.value))

function toScreenPx(lat: number, lng: number) {
  const w = latLngToWorldPx(lat, lng, zoom.value)
  return {
    x: viewportW.value / 2 + (w.x - centerWorld.value.x),
    y: viewportH.value / 2 + (w.y - centerWorld.value.y),
  }
}

const pickupPx = computed(() => (validPt(props.pickup) ? toScreenPx(props.pickup.lat, props.pickup.lng) : null))
const dropoffPx = computed(() => (validPt(props.dropoff) ? toScreenPx(props.dropoff.lat, props.dropoff.lng) : null))
const riderPx = computed(() => (validPt(props.rider) ? toScreenPx(props.rider.lat, props.rider.lng) : null))

function coordsToSvgPath(coords: Array<[number, number]>): string {
  if (coords.length < 2) return ''
  return coords
    .map(([lat, lng], i) => {
      const p = toScreenPx(lat, lng)
      return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ')
}

const basePathD = computed(() => coordsToSvgPath(baseRouteCoords.value))
const riderLegPathD = computed(() => coordsToSvgPath(riderLegCoords.value))

const visibleTiles = computed(() => {
  const z = zoom.value
  const maxTile = Math.pow(2, z)
  const topLeftX = centerWorld.value.x - viewportW.value / 2
  const topLeftY = centerWorld.value.y - viewportH.value / 2
  const startCol = Math.floor(topLeftX / TILE_SIZE)
  const endCol = Math.floor((topLeftX + viewportW.value) / TILE_SIZE)
  const startRow = Math.floor(topLeftY / TILE_SIZE)
  const endRow = Math.floor((topLeftY + viewportH.value) / TILE_SIZE)
  const out: Array<{ key: string; url: string; left: number; top: number }> = []
  for (let col = startCol; col <= endCol; col++) {
    for (let row = startRow; row <= endRow; row++) {
      if (row < 0 || row >= maxTile) continue
      const wrappedCol = ((col % maxTile) + maxTile) % maxTile
      out.push({
        key: `${z}-${wrappedCol}-${row}`,
        url: `https://tile.openstreetmap.org/${z}/${wrappedCol}/${row}.png`,
        left: col * TILE_SIZE - topLeftX,
        top: row * TILE_SIZE - topLeftY,
      })
    }
  }
  return out
})

const statusPill = computed(() => {
  const meters =
    props.riderDistanceMeters != null && props.riderDistanceMeters > 0
      ? props.riderDistanceMeters
      : props.riderDistanceKm != null && props.riderDistanceKm > 0
        ? props.riderDistanceKm * 1000
        : routeDistMeters.value
  const eta = props.riderEtaMinutes ?? routeEtaMin.value
  if (meters == null || meters <= 0) {
    return validPt(props.rider) ? 'Live rider tracking active' : ''
  }
  const distText = meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`
  const etaText = eta != null && eta > 0 ? ` · ~${eta} min` : ''
  if (validPt(props.rider)) {
    const dest = props.riderLeg === 'to_pickup' ? 'from pickup' : 'from you'
    return `Rider is ${distText} ${dest}${etaText}`
  }
  return `Road route: ${distText}${etaText}`
})

function fitBounds() {
  const pts: LatLng[] = []
  for (const [lat, lng] of baseRouteCoords.value) pts.push({ lat, lng })
  for (const [lat, lng] of riderLegCoords.value) pts.push({ lat, lng })
  if (validPt(props.pickup)) pts.push(props.pickup)
  if (validPt(props.dropoff)) pts.push(props.dropoff)
  if (validPt(props.rider)) pts.push(props.rider)
  if (!pts.length) return
  let minLat = Infinity
  let maxLat = -Infinity
  let minLng = Infinity
  let maxLng = -Infinity
  for (const p of pts) {
    if (p.lat < minLat) minLat = p.lat
    if (p.lat > maxLat) maxLat = p.lat
    if (p.lng < minLng) minLng = p.lng
    if (p.lng > maxLng) maxLng = p.lng
  }
  center.value = { lat: (minLat + maxLat) / 2, lng: (minLng + maxLng) / 2 }
  if (pts.length === 1) {
    zoom.value = 15
    return
  }
  const padW = Math.max(120, viewportW.value - 90)
  const padH = Math.max(80, viewportH.value - 90)
  for (let z = 16; z >= 10; z--) {
    const a = latLngToWorldPx(maxLat, minLng, z)
    const b = latLngToWorldPx(minLat, maxLng, z)
    if (Math.abs(b.x - a.x) <= padW && Math.abs(b.y - a.y) <= padH) {
      zoom.value = z
      return
    }
  }
  zoom.value = 11
}

async function fetchRoadSegment(from: LatLng, to: LatLng) {
  try {
    const { data } = await api.get('/logistics/route/', {
      params: { from_lat: from.lat, from_lng: from.lng, to_lat: to.lat, to_lng: to.lng },
    })
    if (data?.road_routed && Array.isArray(data.coordinates) && data.coordinates.length >= 2) {
      return {
        coords: data.coordinates as Array<[number, number]>,
        distanceMeters: Number(data.distance_meters) || null,
        etaMinutes: Number(data.duration_minutes) || null,
      }
    }
  } catch {
    // keep empty (never draw fake straight line)
  }
  return null
}

async function refreshRoutes() {
  const hasP = validPt(props.pickup)
  const hasD = validPt(props.dropoff)
  const hasR = validPt(props.rider)

  const tasks: Promise<void>[] = []
  if (hasP && hasD) {
    tasks.push(
      fetchRoadSegment(props.pickup!, props.dropoff!).then((res) => {
        baseRouteCoords.value = res?.coords ?? []
        if (!hasR && res) {
          routeDistMeters.value = res.distanceMeters
          routeEtaMin.value = res.etaMinutes
        }
      }),
    )
  } else {
    baseRouteCoords.value = []
  }

  const activeTarget = props.riderLeg === 'to_pickup' && hasP ? props.pickup : (hasD ? props.dropoff : props.pickup)
  if (hasR && validPt(activeTarget)) {
    tasks.push(
      fetchRoadSegment(props.rider!, activeTarget).then((res) => {
        riderLegCoords.value = res?.coords ?? []
        if (res) {
          routeDistMeters.value = res.distanceMeters
          routeEtaMin.value = res.etaMinutes
        }
      }),
    )
  } else {
    riderLegCoords.value = []
  }

  await Promise.all(tasks)
  fitBounds()
}

function adjustZoom(delta: number) {
  zoom.value = Math.max(10, Math.min(18, zoom.value + delta))
}

function measureViewport() {
  if (!viewportRef.value) return
  viewportW.value = viewportRef.value.clientWidth || 640
  viewportH.value = viewportRef.value.clientHeight || props.height
}

watch(
  () => [props.pickup?.lat, props.pickup?.lng, props.dropoff?.lat, props.dropoff?.lng, props.rider?.lat, props.rider?.lng, props.riderLeg],
  () => {
    void refreshRoutes()
  },
  { immediate: true },
)

onMounted(() => {
  measureViewport()
  fitBounds()
  window.addEventListener('resize', measureViewport)
})

onUnmounted(() => {
  window.removeEventListener('resize', measureViewport)
})
</script>

<style scoped>
.live-route-map {
  background: #e9eef3;
}
.live-route-map__canvas {
  position: relative;
  width: 100%;
  height: v-bind('`${height}px`');
  overflow: hidden;
  user-select: none;
}
.live-route-map__tile {
  position: absolute;
  width: 256px;
  height: 256px;
  pointer-events: none;
}
.live-route-map__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.live-route-map__pin {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 800;
  color: #fff;
  border: 2.5px solid #fff;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
  z-index: 3;
}
.live-route-map__pin--pickup {
  background: #5c308f;
}
.live-route-map__pin--dropoff {
  background: #10b981;
}
.live-route-map__pin--rider {
  background: #f7a829;
  color: #1e132b;
  width: 30px;
  height: 30px;
  z-index: 4;
}
.live-route-map__hud {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 50px;
  width: fit-content;
  max-width: calc(100% - 60px);
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  color: #1f172b;
  font-size: 0.82rem;
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
}
.live-route-map__hud-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  flex-shrink: 0;
}
.live-route-map__zoom {
  position: absolute;
  right: 10px;
  top: 10px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
