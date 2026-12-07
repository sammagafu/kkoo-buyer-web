<template>
  <MarketingLayout>
    <!-- Editorial Hero + Live Dar es Salaam Delivery Model Overview -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero-shell">
          <div class="lh-ed-hero-grid">
            <div class="lh-ed-hero-copy">
              <p class="lh-ed-kicker">
                <Icon icon="solar:map-point-bold" width="16" height="16" aria-hidden="true" />
                <span>Coverage &amp; Expansion · Tanzania &amp; East Africa</span>
              </p>
              <h1 class="lh-ed-h1">
                Built dense in Dar es Salaam first — expanding city by city.
              </h1>
              <p class="lh-ed-lead">
                Fast Express delivery by owned EV e-bikes &amp; local riders, affordable scheduled EV
                tricycle waves (10:00, 14:00, 17:30 EAT), and Bodaboda/Bajaj/Car rides across Dar es Salaam.
              </p>
              <div class="lh-ed-actions">
                <LhButton as="a" href="#dar-zones" variant="primary" size="lg" with-well>
                  Check Your Neighborhood
                </LhButton>
                <LhButton as="a" href="#city-waitlist" variant="secondary" size="lg">
                  Request Your City
                </LhButton>
              </div>
              <div class="lh-ed-assurance">
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:bolt-bold" width="16" height="16" aria-hidden="true" />
                  EV Bike Express (&lt;45 min)
                </span>
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:clock-circle-bold" width="16" height="16" aria-hidden="true" />
                  3 Daily EV Tricycle Waves
                </span>
              </div>
            </div>

            <!-- Live Dar es Salaam Delivery Model Card -->
            <div class="lh-ed-preview coverage-overview" aria-label="Dar es Salaam delivery and ride model">
              <div class="coverage-overview__head">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">Dar es Salaam Live Now</span>
                <span class="coverage-overview__sync">
                  <span class="coverage-overview__dot" aria-hidden="true" />
                  {{ apiSynced ? 'Live network synced' : `${zones.length} launch zones active` }}
                </span>
              </div>

              <div class="coverage-overview__list">
                <div class="coverage-overview__row">
                  <span class="coverage-overview__icon" aria-hidden="true">
                    <Icon icon="solar:bolt-circle-bold" width="22" height="22" />
                  </span>
                  <div>
                    <strong>EV Bike Express (&lt;45 min)</strong>
                    <p>Owned electric e-bikes &amp; partner riders for urgent marketplace, food &amp; parcel drops.</p>
                  </div>
                </div>
                <div class="coverage-overview__row">
                  <span class="coverage-overview__icon" aria-hidden="true">
                    <Icon icon="solar:box-bold" width="22" height="22" />
                  </span>
                  <div>
                    <strong>EV Tricycle Waves · 10:00 / 14:00 / 17:30 EAT</strong>
                    <p>Lower-cost scheduled routes ideal for weekly groceries, wholesale boxes &amp; bulky orders.</p>
                  </div>
                </div>
                <div class="coverage-overview__row">
                  <span class="coverage-overview__icon" aria-hidden="true">
                    <Icon icon="solar:scooter-bold" width="22" height="22" />
                  </span>
                  <div>
                    <strong>Passenger Rides · Bodaboda, Bajaj &amp; Car</strong>
                    <p>Everyday point-to-point Dar es Salaam trips with 10% off when paying online via Selcom.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Dar es Salaam Zone & Wave Explorer -->
    <section id="dar-zones" class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Dar es Salaam Live Zone Explorer</p>
          <h2 class="lh-ed-h2">Check if your neighborhood is covered right now.</h2>
          <p class="lh-ed-sub">
            Search your ward or filter by delivery speed, scheduled EV tricycle waves, and passenger rides.
          </p>
        </header>

        <div class="coverage-toolbar">
          <div class="coverage-search">
            <Icon icon="solar:magnifer-linear" width="18" height="18" class="coverage-search__icon" aria-hidden="true" />
            <input
              v-model.trim="searchQuery"
              type="search"
              class="coverage-search__input"
              placeholder="Search neighborhood (e.g. Sinza, Mikocheni, Kariakoo, Masaki...)"
              aria-label="Search Dar es Salaam neighborhood"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="coverage-search__clear"
              aria-label="Clear neighborhood search"
              @click="searchQuery = ''"
            >
              <Icon icon="solar:close-circle-bold" width="18" height="18" />
            </button>
          </div>

          <div class="lh-ed-chips" role="tablist" aria-label="Filter Dar es Salaam zones">
            <button
              v-for="pill in filterPills"
              :key="pill.id"
              type="button"
              role="tab"
              class="lh-ed-chip"
              :class="{ 'is-active': activeFilter === pill.id }"
              :aria-selected="activeFilter === pill.id"
              @click="activeFilter = pill.id"
            >
              {{ pill.label }}
            </button>
          </div>
        </div>

        <div v-if="filteredZones.length > 0" class="coverage-zones-grid">
          <article
            v-for="zone in filteredZones"
            :key="zone.name"
            class="lh-ed-surface-card lh-ed-surface-card--interactive coverage-zone-card"
          >
            <div class="coverage-zone-card__head">
              <div>
                <h3>{{ zone.name }}</h3>
                <span class="coverage-zone-card__district">{{ zone.district }}</span>
              </div>
              <span class="lh-ed-badge lh-ed-badge--live">Live</span>
            </div>

            <p class="coverage-zone-card__hub">{{ zone.hubNote }}</p>

            <div class="coverage-zone-card__tags">
              <span v-if="zone.express" class="coverage-zone-tag coverage-zone-tag--express">
                <Icon icon="solar:bolt-bold" width="13" height="13" aria-hidden="true" />
                Express {{ zone.expressEta }}
              </span>
              <span v-if="zone.waves" class="coverage-zone-tag coverage-zone-tag--waves">
                <Icon icon="solar:clock-circle-bold" width="13" height="13" aria-hidden="true" />
                Waves 10:00 · 14:00 · 17:30
              </span>
              <span v-if="zone.rides" class="coverage-zone-tag coverage-zone-tag--rides">
                <Icon icon="solar:scooter-bold" width="13" height="13" aria-hidden="true" />
                Passenger Rides
              </span>
            </div>
          </article>
        </div>

        <div v-else class="lh-ed-surface-card coverage-empty">
          <Icon icon="solar:map-point-search-bold-duotone" width="36" height="36" aria-hidden="true" />
          <h3>Don't see "{{ searchQuery }}" yet?</h3>
          <p>
            We add new Dar es Salaam micro-zones every week based on real neighborhood demand.
            Drop your area below and we'll notify you first when EV delivery &amp; rides switch on.
          </p>
          <LhButton variant="primary" @click="prefillCity(searchQuery)">
            Request "{{ searchQuery }}" on Waitlist
          </LhButton>
        </div>
      </div>
    </section>

    <!-- Honest Tanzania & East Africa Expansion Roadmap -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Expansion Roadmap</p>
          <h2 class="lh-ed-h2">Honest rollout across Tanzania &amp; East Africa.</h2>
          <p class="lh-ed-sub">
            We launch only when local riders, verified shops, and reliable Selcom payouts are ready on the ground.
          </p>
        </header>

        <div class="coverage-roadmap-grid">
          <article
            v-for="city in roadmapCities"
            :key="city.name"
            class="lh-ed-surface-card lh-ed-surface-card--interactive coverage-city-card"
          >
            <div class="coverage-city-card__top">
              <div>
                <span class="coverage-city-card__country">{{ city.country }}</span>
                <h3>{{ city.name }}</h3>
              </div>
              <span class="lh-ed-badge" :class="badgeClassForStatus(city.status)">
                {{ statusLabelFor(city.status) }}
              </span>
            </div>

            <p class="coverage-city-card__services">{{ city.services }}</p>

            <div class="coverage-city-card__foot">
              <RouterLink
                v-if="city.status === 'live'"
                :to="{ name: 'buyer.marketplace' }"
                class="coverage-city-card__action"
              >
                Shop &amp; order in {{ city.name }}
                <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
              </RouterLink>
              <button
                v-else
                type="button"
                class="coverage-city-card__action coverage-city-card__action--btn"
                @click="prefillCity(city.name)"
              >
                Join {{ city.name }} waitlist
                <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Working "Bring KkooApp to My Neighborhood / City" Waitlist Form (Dark Purple Band) -->
    <section id="city-waitlist" class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band coverage-waitlist">
          <div class="coverage-waitlist__grid">
            <div class="coverage-waitlist__copy">
              <p class="lh-ed-kicker lh-ed-kicker--on-dark">Bring KkooApp to Your Area</p>
              <h2 class="lh-ed-h2">Request your neighborhood or city next.</h2>
              <p class="lh-ed-sub">
                Tell us where you live or run a shop. Every request is logged directly with our
                operations team and helps prioritize our next EV fleet and merchant launch.
              </p>

              <div class="coverage-waitlist__quick">
                <span class="coverage-waitlist__quick-label">Popular requests:</span>
                <div class="coverage-waitlist__quick-chips">
                  <button
                    v-for="quickCity in quickCityOptions"
                    :key="quickCity"
                    type="button"
                    class="coverage-waitlist__quick-chip"
                    :class="{ 'is-selected': form.city === quickCity }"
                    @click="form.city = quickCity"
                  >
                    {{ quickCity }}
                  </button>
                </div>
              </div>
            </div>

            <div class="coverage-waitlist__card">
              <div v-if="submittedRef" class="coverage-waitlist__success" role="status">
                <span class="coverage-waitlist__success-icon" aria-hidden="true">
                  <Icon icon="solar:check-circle-bold" width="32" height="32" />
                </span>
                <h3>You're on the KkooApp launch list!</h3>
                <p>
                  We logged your request for <strong>{{ submittedCity }}</strong>. Our rollout team
                  will reach out as soon as service opens in your area.
                </p>
                <div class="coverage-waitlist__ref">
                  <span>Confirmation Reference</span>
                  <strong>{{ submittedRef }}</strong>
                </div>
                <LhButton variant="on-dark" @click="resetWaitlistForm">
                  Request Another Neighborhood
                </LhButton>
              </div>

              <form v-else class="coverage-form" novalidate @submit.prevent="submitWaitlist">
                <div class="coverage-form__row">
                  <label class="coverage-field">
                    <span>Your Name *</span>
                    <input
                      v-model.trim="form.name"
                      type="text"
                      required
                      placeholder="e.g. Amina Hassan"
                      class="coverage-input"
                    />
                  </label>
                  <label class="coverage-field">
                    <span>City or Neighborhood *</span>
                    <input
                      v-model.trim="form.city"
                      type="text"
                      required
                      placeholder="e.g. Arusha, Mbezi Beach, Mwanza"
                      class="coverage-input"
                    />
                  </label>
                </div>

                <div class="coverage-form__row">
                  <label class="coverage-field">
                    <span>Phone / WhatsApp *</span>
                    <input
                      v-model.trim="form.phone"
                      type="tel"
                      placeholder="+255 7XX XXX XXX"
                      class="coverage-input"
                    />
                  </label>
                  <label class="coverage-field">
                    <span>Email (optional)</span>
                    <input
                      v-model.trim="form.email"
                      type="email"
                      placeholder="you@example.com"
                      class="coverage-input"
                    />
                  </label>
                </div>

                <label class="coverage-field">
                  <span>What would you like first?</span>
                  <select v-model="form.interest" class="coverage-input">
                    <option value="Shop & EV Delivery">Shop &amp; EV Delivery</option>
                    <option value="Restaurants & Groceries">Restaurants &amp; Groceries</option>
                    <option value="Passenger Rides (Bodaboda, Bajaj, Car)">
                      Passenger Rides (Bodaboda, Bajaj, Car)
                    </option>
                    <option value="Sell as a Merchant (Free Storefront & Point of Sale)">
                      Sell as a Merchant (Free Storefront &amp; Point of Sale)
                    </option>
                    <option value="Drive / Join the Rider Fleet">Drive / Join the Rider Fleet</option>
                  </select>
                </label>

                <label class="coverage-field">
                  <span>Area Notes (optional)</span>
                  <textarea
                    v-model.trim="form.notes"
                    rows="2"
                    placeholder="Landmark, street, or shop name so we map demand accurately"
                    class="coverage-input coverage-input--textarea"
                  />
                </label>

                <p v-if="formError" class="coverage-form__error" role="alert">
                  <Icon icon="solar:danger-circle-bold" width="16" height="16" aria-hidden="true" />
                  <span>{{ formError }}</span>
                </p>

                <LhButton
                  type="submit"
                  variant="on-dark"
                  size="lg"
                  with-well
                  :disabled="submitting"
                  class="coverage-form__submit"
                >
                  {{ submitting ? 'Submitting Request...' : 'Bring KkooApp to My Area' }}
                </LhButton>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { RouterLink } from 'vue-router'
import client from '@/api/client'
import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'

interface DarZone {
  name: string
  district: string
  hubNote: string
  express: boolean
  expressEta: string
  waves: boolean
  rides: boolean
}

interface RoadmapCity {
  name: string
  country: string
  status: 'live' | 'soon' | 'roadmap'
  services: string
}

const curatedDarZones: DarZone[] = [
  {
    name: 'Sinza',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Dense retail shops, late-night grills, and fast EV express pickup.',
    express: true,
    expressEta: '25–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Mikocheni',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Supermarkets, home offices, and full 3x daily EV tricycle waves.',
    express: true,
    expressEta: '25–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Kariakoo',
    district: 'Ilala · Dar es Salaam',
    hubNote: 'Wholesale & retail hub — express bike dispatch plus bulk EV tricycle runs.',
    express: true,
    expressEta: '20–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Masaki',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Peninsula dining, groceries, boutique retail, and cashless rides.',
    express: true,
    expressEta: '25–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Kinondoni',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Central dispatch corridor connecting shops, food spots, and commuter rides.',
    express: true,
    expressEta: '20–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Ilala',
    district: 'Ilala · Dar es Salaam',
    hubNote: 'CBD, Posta, and Upanga quick-commerce, parcels, and office lunch runs.',
    express: true,
    expressEta: '25–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Mwenge',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Marketplace pickup points, electronics shops, and university deliveries.',
    express: true,
    expressEta: '30–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Ubungo',
    district: 'Ubungo · Dar es Salaam',
    hubNote: 'Major transit gateway with express drops, parcel forwarding, and rides.',
    express: true,
    expressEta: '30–45 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Temeke',
    district: 'Temeke · Dar es Salaam',
    hubNote: 'Scheduled 10:00, 14:00, and 17:30 EV tricycle waves + passenger rides.',
    express: true,
    expressEta: '35–45 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Kijitonyama',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Fast residential groceries, restaurants, and tech-hub parcel runs.',
    express: true,
    expressEta: '25–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Oysterbay',
    district: 'Kinondoni · Dar es Salaam',
    hubNote: 'Quick EV bike deliveries, specialty grocers, and cashless rides.',
    express: true,
    expressEta: '25–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Tegeta',
    district: 'Kinondoni North · Dar es Salaam',
    hubNote: 'Scheduled EV tricycle waves (10:00, 14:00, 17:30 EAT) and passenger rides.',
    express: false,
    expressEta: 'Wave route',
    waves: true,
    rides: true,
  },
]

const defaultRoadmap: RoadmapCity[] = [
  {
    name: 'Dar es Salaam',
    country: 'Tanzania',
    status: 'live',
    services: 'Shop · Food · Groceries · Express EV · Scheduled Waves · Rides',
  },
  {
    name: 'Arusha',
    country: 'Tanzania',
    status: 'soon',
    services: 'Marketplace · Restaurants · Merchant Point of Sale · Parcel Delivery',
  },
  {
    name: 'Mwanza',
    country: 'Tanzania',
    status: 'soon',
    services: 'Marketplace · Groceries · Merchant Storefronts · Local Couriers',
  },
  {
    name: 'Dodoma',
    country: 'Tanzania',
    status: 'soon',
    services: 'Marketplace · Food Delivery · Parcel Dispatch · Passenger Rides',
  },
  {
    name: 'Nairobi',
    country: 'Kenya',
    status: 'roadmap',
    services: 'Cross-border Merchants · Marketplace · Scheduled Delivery Network',
  },
  {
    name: 'Kampala',
    country: 'Uganda',
    status: 'roadmap',
    services: 'Cross-border Merchants · Marketplace · Scheduled Delivery Network',
  },
]

const zones = ref<DarZone[]>([...curatedDarZones])
const roadmapCities = ref<RoadmapCity[]>([...defaultRoadmap])
const apiSynced = ref(false)

const filterPills = [
  { id: 'all', label: 'All Zones' },
  { id: 'express', label: 'EV Express (<45 min)' },
  { id: 'waves', label: 'EV Tricycle Waves (10:00 / 14:00 / 17:30)' },
  { id: 'rides', label: 'Passenger Rides' },
] as const

type FilterId = (typeof filterPills)[number]['id']
const activeFilter = ref<FilterId>('all')
const searchQuery = ref('')

const filteredZones = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return zones.value.filter((z) => {
    if (activeFilter.value === 'express' && !z.express) return false
    if (activeFilter.value === 'waves' && !z.waves) return false
    if (activeFilter.value === 'rides' && !z.rides) return false
    if (!q) return true
    return (
      z.name.toLowerCase().includes(q) ||
      z.district.toLowerCase().includes(q) ||
      z.hubNote.toLowerCase().includes(q)
    )
  })
})

function badgeClassForStatus(status: RoadmapCity['status']) {
  if (status === 'live') return 'lh-ed-badge--live'
  if (status === 'soon') return 'lh-ed-badge--soon'
  return 'lh-ed-badge--roadmap'
}

function statusLabelFor(status: RoadmapCity['status']) {
  if (status === 'live') return 'Live Now'
  if (status === 'soon') return 'Coming Next · Join Waitlist'
  return 'East Africa Roadmap'
}

function extractAreaList(payload: unknown): Array<Record<string, unknown>> {
  if (Array.isArray(payload)) return payload as Array<Record<string, unknown>>
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>
    if (Array.isArray(obj.results)) return obj.results as Array<Record<string, unknown>>
    if (Array.isArray(obj.areas)) return obj.areas as Array<Record<string, unknown>>
  }
  return []
}

onMounted(async () => {
  const [areasResult, marketsResult] = await Promise.allSettled([
    client.get('/logistics/areas/'),
    client.get('/logistics/markets/'),
  ])

  const existingZoneNames = new Set(zones.value.map((z) => z.name.toLowerCase()))
  let syncedAny = false

  if (areasResult.status === 'fulfilled') {
    const apiAreas = extractAreaList(areasResult.value.data)
    if (apiAreas.length > 0) syncedAny = true
    for (const area of apiAreas) {
      const keywords = Array.isArray(area.zone_keywords) ? area.zone_keywords : []
      for (const kw of keywords) {
        const clean = String(kw || '').trim()
        if (!clean || clean.length < 3 || existingZoneNames.has(clean.toLowerCase())) continue
        existingZoneNames.add(clean.toLowerCase())
        zones.value.push({
          name: clean,
          district: `${String(area.name || 'Dar es Salaam')} · Active Zone`,
          hubNote: 'Covered by KkooApp Dar es Salaam express & scheduled delivery dispatch.',
          express: true,
          expressEta: '30–45 min',
          waves: true,
          rides: true,
        })
      }
    }
  }

  if (marketsResult.status === 'fulfilled' && marketsResult.value.data) {
    const data = marketsResult.value.data as {
      countries?: Array<{
        name?: string
        cities?: Array<{ name?: string; is_active?: boolean }>
      }>
    }
    if (Array.isArray(data.countries) && data.countries.length > 0) {
      syncedAny = true
      const byCityName = new Map(roadmapCities.value.map((c) => [c.name.toLowerCase(), c]))
      for (const country of data.countries) {
        for (const city of country.cities ?? []) {
          const cityName = String(city.name || '').trim()
          if (!cityName) continue
          const existing = byCityName.get(cityName.toLowerCase())
          if (existing) {
            if (city.is_active) existing.status = 'live'
          } else {
            roadmapCities.value.push({
              name: cityName,
              country: String(country.name || 'East Africa'),
              status: city.is_active ? 'live' : 'soon',
              services: city.is_active
                ? 'Shop · Food · Groceries · Delivery · Rides'
                : 'Marketplace · Delivery · Merchant Tools',
            })
          }
        }
      }
    }
  }

  apiSynced.value = syncedAny
})

// Waitlist form
const quickCityOptions = ['Arusha', 'Mwanza', 'Dodoma', 'Mbezi Beach', 'Kigamboni', 'Nairobi', 'Kampala']

const form = reactive({
  name: '',
  city: '',
  phone: '',
  email: '',
  interest: 'Shop & EV Delivery',
  notes: '',
})

const submitting = ref(false)
const formError = ref('')
const submittedRef = ref('')
const submittedCity = ref('')

function prefillCity(cityName: string) {
  form.city = cityName
  submittedRef.value = ''
  formError.value = ''
  const target = document.getElementById('city-waitlist')
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function resetWaitlistForm() {
  submittedRef.value = ''
  submittedCity.value = ''
  form.city = ''
  form.notes = ''
  formError.value = ''
}

async function submitWaitlist() {
  formError.value = ''
  if (!form.name) {
    formError.value = 'Please enter your name so our team knows who to reach.'
    return
  }
  if (!form.city) {
    formError.value = 'Please enter the city or Dar es Salaam neighborhood you want us to add.'
    return
  }
  if (!form.phone && !form.email) {
    formError.value = 'Please provide a phone number (WhatsApp) or email address so we can notify you.'
    return
  }

  submitting.value = true
  try {
    const descriptionLines = [
      `Requested Location: ${form.city}`,
      `Primary Interest: ${form.interest}`,
      form.notes ? `Notes: ${form.notes}` : '',
    ].filter(Boolean)

    const res = await client.post<{
      id?: number
      case_number?: string
      reference?: string
      message?: string
    }>('/support/cases/', {
      name: form.name,
      phone: form.phone,
      email: form.email,
      category: 'city_waitlist',
      subject: `Coverage Request: ${form.city}`,
      description: descriptionLines.join('\n'),
      channel: 'web',
    })

    const refCode =
      res.data?.case_number ||
      res.data?.reference ||
      (res.data?.id ? `CS-${res.data.id}` : 'CS-RECEIVED')

    submittedCity.value = form.city
    submittedRef.value = refCode
  } catch (err: unknown) {
    const responseErr = (err as { response?: { data?: { error?: string } } })?.response?.data?.error
    formError.value =
      responseErr ||
      'We could not submit right now. Please check your connection or message us on WhatsApp at +255 788 419 991.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
/* Hero overview card */
.coverage-overview {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
}

.coverage-overview__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.coverage-overview__sync {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.76rem;
  font-weight: 600;
  color: #6ee7b7;
}

.coverage-overview__dot {
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.24);
}

.coverage-overview__list {
  display: grid;
  gap: 0.75rem;
}

.coverage-overview__row {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.8rem;
  align-items: start;
  padding: 0.85rem;
  border-radius: 0.95rem;
  background: rgba(16, 10, 24, 0.52);
  border: 1px solid rgba(255, 250, 246, 0.12);
}

.coverage-overview__icon {
  display: grid;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 0.75rem;
  background: rgba(247, 168, 41, 0.16);
  color: #ffd166;
  flex-shrink: 0;
}

.coverage-overview__row strong {
  display: block;
  font-size: 0.9rem;
  font-weight: 700;
  color: #fffaf6;
  margin-bottom: 0.2rem;
}

.coverage-overview__row p {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.48;
  color: rgba(255, 250, 246, 0.76);
}

/* Zone search & filter toolbar */
.coverage-toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.coverage-search {
  position: relative;
  display: flex;
  align-items: center;
  max-width: 36rem;
}

.coverage-search__icon {
  position: absolute;
  left: 0.95rem;
  color: var(--lh-text-muted, #3d3d3d);
  pointer-events: none;
}

.coverage-search__input {
  width: 100%;
  min-height: 3rem;
  padding: 0.65rem 2.6rem 0.65rem 2.7rem;
  border-radius: 0.9rem;
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  background: var(--lh-surface, #ffffff);
  color: var(--lh-text, #1a1a1a);
  font-size: 0.94rem;
}

.coverage-search__input::placeholder {
  color: var(--lh-text-muted, #3d3d3d);
  opacity: 0.8;
}

.coverage-search__input:focus {
  outline: 2px solid var(--lh-primary, #5c308f);
  outline-offset: 2px;
}

.coverage-search__clear {
  position: absolute;
  right: 0.75rem;
  border: 0;
  background: transparent;
  color: var(--lh-text-muted, #3d3d3d);
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 0.2rem;
}

/* Zones Grid */
.coverage-zones-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 680px) {
  .coverage-zones-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1020px) {
  .coverage-zones-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.coverage-zone-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
}

.coverage-zone-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.coverage-zone-card__head h3 {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 1.12rem;
  font-weight: 800;
  color: var(--lh-text, #1a1a1a);
}

.coverage-zone-card__district {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--lh-text-muted, #3d3d3d);
}

.coverage-zone-card__hub {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.52;
  color: var(--lh-text-muted, #3d3d3d);
  flex: 1;
}

.coverage-zone-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.coverage-zone-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.24rem 0.58rem;
  border-radius: 999px;
  font-size: 0.73rem;
  font-weight: 700;
}

.coverage-zone-tag--express {
  background: rgba(92, 48, 143, 0.1);
  color: #4b237a;
}

.coverage-zone-tag--waves {
  background: rgba(247, 168, 41, 0.18);
  color: #92400e;
}

.coverage-zone-tag--rides {
  background: rgba(16, 185, 129, 0.14);
  color: #067647;
}

html[data-bs-theme='dark'] .coverage-zone-tag--express {
  background: rgba(201, 160, 232, 0.16);
  color: #e2c8f7;
}

html[data-bs-theme='dark'] .coverage-zone-tag--waves {
  background: rgba(247, 168, 41, 0.2);
  color: #fcd34d;
}

html[data-bs-theme='dark'] .coverage-zone-tag--rides {
  background: rgba(16, 185, 129, 0.18);
  color: #6ee7b7;
}

.coverage-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  padding: 2.25rem 1.5rem;
}

.coverage-empty svg {
  color: var(--lh-primary, #5c308f);
}

html[data-bs-theme='dark'] .coverage-empty svg {
  color: #f8b44b;
}

.coverage-empty h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 800;
}

.coverage-empty p {
  margin: 0 0 0.5rem;
  max-width: 44ch;
  color: var(--lh-text-muted, #3d3d3d);
}

/* Roadmap grid */
.coverage-roadmap-grid {
  display: grid;
  gap: 1.1rem;
}

@media (min-width: 720px) {
  .coverage-roadmap-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1020px) {
  .coverage-roadmap-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.coverage-city-card {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.coverage-city-card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.65rem;
}

.coverage-city-card__country {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
}

.coverage-city-card__top h3 {
  margin: 0.15rem 0 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--lh-text, #1a1a1a);
}

.coverage-city-card__services {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--lh-text-muted, #3d3d3d);
  flex: 1;
}

.coverage-city-card__foot {
  padding-top: 0.75rem;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.coverage-city-card__action {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--lh-primary, #5c308f);
  text-decoration: none;
}

.coverage-city-card__action--btn {
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
}

.coverage-city-card__action:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

html[data-bs-theme='dark'] .coverage-city-card__action {
  color: #f8b44b;
}

/* Waitlist form inside dark purple band */
.coverage-waitlist__grid {
  display: grid;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 920px) {
  .coverage-waitlist__grid {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    gap: 2.75rem;
  }
}

.coverage-waitlist__quick {
  margin-top: 1.5rem;
  display: grid;
  gap: 0.6rem;
}

.coverage-waitlist__quick-label {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 250, 246, 0.74);
}

.coverage-waitlist__quick-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.coverage-waitlist__quick-chip {
  padding: 0.36rem 0.75rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 250, 246, 0.24);
  background: rgba(255, 250, 246, 0.08);
  color: #fffaf6;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms ease, color 150ms ease, border-color 150ms ease;
}

.coverage-waitlist__quick-chip:hover {
  border-color: #f7a829;
}

.coverage-waitlist__quick-chip.is-selected {
  background: #f7a829;
  border-color: #f7a829;
  color: #1f1b24;
  font-weight: 700;
}

.coverage-waitlist__card {
  padding: clamp(1.25rem, 2.8vw, 1.85rem);
  border-radius: 1.25rem;
  background: rgba(16, 10, 24, 0.56);
  border: 1px solid rgba(255, 250, 246, 0.16);
}

.coverage-form {
  display: grid;
  gap: 1rem;
}

.coverage-form__row {
  display: grid;
  gap: 1rem;
}

@media (min-width: 580px) {
  .coverage-form__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.coverage-field {
  display: grid;
  gap: 0.4rem;
}

.coverage-field > span {
  font-size: 0.82rem;
  font-weight: 600;
  color: rgba(255, 250, 246, 0.9);
}

.coverage-input {
  width: 100%;
  min-height: 2.75rem;
  padding: 0.62rem 0.85rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 250, 246, 0.22);
  background: rgba(255, 250, 246, 0.08);
  color: #fffaf6;
  font-size: 0.92rem;
}

.coverage-input option {
  background: #221333;
  color: #fffaf6;
}

.coverage-input::placeholder {
  color: rgba(255, 250, 246, 0.52);
}

.coverage-input:focus {
  outline: 2px solid #f7a829;
  outline-offset: 2px;
  border-color: #f7a829;
}

.coverage-input--textarea {
  min-height: 4.5rem;
  resize: vertical;
}

.coverage-form__error {
  margin: 0;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  background: rgba(239, 68, 68, 0.18);
  border: 1px solid rgba(252, 165, 165, 0.35);
  color: #fecaca;
  font-size: 0.84rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.coverage-form__submit {
  width: 100%;
  justify-content: space-between;
}

.coverage-waitlist__success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
}

.coverage-waitlist__success-icon {
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 1rem;
  background: rgba(16, 185, 129, 0.22);
  color: #6ee7b7;
}

.coverage-waitlist__success h3 {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 800;
  color: #fffaf6;
}

.coverage-waitlist__success p {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.6;
  color: rgba(255, 250, 246, 0.82);
}

.coverage-waitlist__ref {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 0.9rem;
  background: rgba(247, 168, 41, 0.16);
  border: 1px solid rgba(247, 168, 41, 0.35);
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.coverage-waitlist__ref span {
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(255, 250, 246, 0.85);
}

.coverage-waitlist__ref strong {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 1.08rem;
  font-weight: 800;
  color: #ffd166;
  letter-spacing: 0.03em;
}
</style>
