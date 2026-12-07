<template>
  <MarketingLayout>
    <!-- 1. Open Typographic Editorial Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero lh-ed-hero--typo">
          <div class="lh-ed-hero__copy">
            <p class="lh-kicker">Coverage &amp; Expansion · Tanzania &amp; East Africa</p>
            <h1 class="lh-ed-h1">
              Built dense in Dar es Salaam first — expanding city by city.
            </h1>
            <p class="lh-ed-lead">
              Express delivery by owned electric e-bikes and local riders, affordable scheduled EV
              tricycle waves at 10:00, 14:00, and 17:30 EAT, and Bodaboda, Bajaj, and Car rides
              across Dar es Salaam.
            </p>
            <div class="lh-ed-actions">
              <LhButton as="a" href="#dar-zones" variant="primary" size="lg" with-well>
                Check Your Neighborhood
              </LhButton>
              <LhButton as="a" href="#city-waitlist" variant="ghost" size="lg">
                Request Your City
              </LhButton>
            </div>
            <p class="lh-ed-meta-line">
              <span>EV Bike Express (&lt;45 min)</span>
              <span aria-hidden="true">·</span>
              <span>3 Daily EV Tricycle Waves</span>
              <span aria-hidden="true">·</span>
              <span>{{ apiSynced ? 'Live network synced' : `${zones.length} Dar es Salaam zones active` }}</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Open Dar es Salaam Zones Directory (Borderless Hairline Grid) -->
    <section id="dar-zones" class="lh-ed-section lh-ed-section--ruled">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Dar es Salaam Live Zones</p>
          <h2 class="lh-ed-h2">Check if your neighborhood is covered right now.</h2>
          <p class="lh-ed-sub">
            Search your ward or filter by EV Express speed, scheduled EV tricycle waves, and
            passenger rides.
          </p>
        </header>

        <div class="cov-toolbar">
          <div class="cov-search">
            <Icon icon="solar:magnifer-linear" width="18" height="18" class="cov-search__icon" aria-hidden="true" />
            <input
              v-model.trim="searchQuery"
              type="search"
              class="lh-ed-input cov-search__input"
              placeholder="Search neighborhood (e.g. Sinza, Mikocheni, Kariakoo, Masaki...)"
              aria-label="Search Dar es Salaam neighborhood"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="cov-search__clear"
              aria-label="Clear neighborhood search"
              @click="searchQuery = ''"
            >
              <Icon icon="solar:close-circle-bold" width="18" height="18" />
            </button>
          </div>

          <div class="lh-ed-underline-tabs" role="tablist" aria-label="Filter Dar es Salaam zones">
            <button
              v-for="pill in filterPills"
              :key="pill.id"
              type="button"
              role="tab"
              class="lh-ed-underline-tab"
              :class="{ 'is-active': activeFilter === pill.id }"
              :aria-selected="activeFilter === pill.id"
              @click="activeFilter = pill.id"
            >
              {{ pill.label }}
            </button>
          </div>
        </div>

        <ul v-if="filteredZones.length > 0" class="cov-zones-list" role="list">
          <li v-for="zone in filteredZones" :key="zone.name" class="cov-zone-row">
            <div class="cov-zone-row__main">
              <div class="cov-zone-row__title">
                <h3>{{ zone.name }}</h3>
                <span class="cov-live-dot" aria-hidden="true" />
                <span class="cov-zone-row__district">{{ zone.district }}</span>
              </div>
              <p class="cov-zone-row__hub">{{ zone.hubNote }}</p>
            </div>
            <p class="cov-zone-row__services">
              <span v-if="zone.express">Express {{ zone.expressEta }}</span>
              <span v-if="zone.express && (zone.waves || zone.rides)" aria-hidden="true"> · </span>
              <span v-if="zone.waves">Waves 10:00 / 14:00 / 17:30</span>
              <span v-if="zone.waves && zone.rides" aria-hidden="true"> · </span>
              <span v-if="zone.rides">Rides</span>
            </p>
          </li>
        </ul>

        <div v-else class="cov-empty">
          <h3>Don't see "{{ searchQuery }}" yet?</h3>
          <p>
            We add new Dar es Salaam micro-zones every week based on real neighborhood demand.
            Drop your area below and we will notify you first when EV delivery and rides switch on.
          </p>
          <LhButton variant="primary" @click="prefillCity(searchQuery)">
            Request "{{ searchQuery }}" on Waitlist
          </LhButton>
        </div>
      </div>
    </section>

    <!-- 3. Honest Tanzania & East Africa Expansion Table (Hairline Rows) -->
    <section class="lh-ed-section lh-ed-section--ruled">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Expansion Roadmap</p>
          <h2 class="lh-ed-h2">Honest rollout across Tanzania &amp; East Africa.</h2>
          <p class="lh-ed-sub">
            We launch only when local riders, verified shops, and reliable Selcom payouts are ready on the ground.
          </p>
        </header>

        <ul class="cov-roadmap-list" role="list">
          <li v-for="city in roadmapCities" :key="city.name" class="cov-roadmap-row">
            <div class="cov-roadmap-row__city">
              <span class="cov-roadmap-row__country">{{ city.country }}</span>
              <h3>{{ city.name }}</h3>
            </div>

            <p class="cov-roadmap-row__services">{{ city.services }}</p>

            <div class="cov-roadmap-row__meta">
              <span class="cov-status" :data-status="city.status">
                {{ statusLabelFor(city.status) }}
              </span>
              <RouterLink
                v-if="city.status === 'live'"
                :to="{ name: 'buyer.marketplace' }"
                class="lh-ed-text-link"
              >
                Explore Dar
                <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
              </RouterLink>
              <button
                v-else
                type="button"
                class="cov-waitlist-trigger"
                @click="prefillCity(city.name)"
              >
                Join waitlist
                <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
              </button>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. ONE Dark Purple Closing Band: Request Your Area / City -->
    <section id="city-waitlist" class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band cov-waitlist">
          <div class="cov-waitlist__grid">
            <div class="cov-waitlist__copy">
              <p class="lh-ed-kicker lh-ed-kicker--on-dark">Bring KkooApp to Your Area</p>
              <h2 class="lh-ed-h2">Request your neighborhood or city next.</h2>
              <p class="lh-ed-sub">
                Tell us where you live or run a shop. Every request goes straight to our Dar es
                Salaam operations desk and shapes our next EV fleet and merchant launch.
              </p>

              <p class="cov-quick-line">
                <span>Popular requests:</span>
                <button
                  v-for="quickCity in quickCityOptions"
                  :key="quickCity"
                  type="button"
                  class="cov-quick-btn"
                  :class="{ 'is-selected': form.city === quickCity }"
                  @click="form.city = quickCity"
                >
                  {{ quickCity }}
                </button>
              </p>
            </div>

            <div class="cov-waitlist__form-wrap">
              <div v-if="submittedRef" class="cov-success" role="status">
                <p class="lh-ed-badge--gold-on-dark">Request Logged · {{ submittedRef }}</p>
                <h3>You are on the KkooApp launch list.</h3>
                <p>
                  We logged your request for <strong>{{ submittedCity }}</strong>. Our rollout team
                  will reach out as soon as service opens in your area.
                </p>
                <LhButton variant="on-dark" @click="resetWaitlistForm">
                  Request Another Area
                </LhButton>
              </div>

              <form v-else class="cov-form" novalidate @submit.prevent="submitWaitlist">
                <div class="cov-form__row">
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Your Name *</span>
                    <input
                      v-model.trim="form.name"
                      type="text"
                      required
                      placeholder="e.g. Amina Hassan"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>City or Neighborhood *</span>
                    <input
                      v-model.trim="form.city"
                      type="text"
                      required
                      placeholder="e.g. Arusha, Mbezi Beach, Mwanza"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                </div>

                <div class="cov-form__row">
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Phone / WhatsApp *</span>
                    <input
                      v-model.trim="form.phone"
                      type="tel"
                      placeholder="+255 7XX XXX XXX"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Email (optional)</span>
                    <input
                      v-model.trim="form.email"
                      type="email"
                      placeholder="you@example.com"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                </div>

                <label class="lh-ed-field lh-ed-field--on-dark">
                  <span>What would you like first?</span>
                  <select v-model="form.interest" class="lh-ed-input lh-ed-input--on-dark">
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

                <label class="lh-ed-field lh-ed-field--on-dark">
                  <span>Area Notes (optional)</span>
                  <textarea
                    v-model.trim="form.notes"
                    rows="2"
                    placeholder="Landmark, street, or shop name"
                    class="lh-ed-input lh-ed-input--on-dark lh-ed-input--textarea"
                  />
                </label>

                <p v-if="formError" class="cov-form__error" role="alert">{{ formError }}</p>

                <LhButton
                  type="submit"
                  variant="on-dark"
                  size="lg"
                  with-arrow
                  :disabled="submitting"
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
    district: 'Kinondoni',
    hubNote: 'Dense retail shops, late-night grills, and fast EV express pickup.',
    express: true,
    expressEta: '25–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Mikocheni',
    district: 'Kinondoni',
    hubNote: 'Supermarkets, home offices, and full 3× daily EV tricycle waves.',
    express: true,
    expressEta: '25–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Kariakoo',
    district: 'Ilala',
    hubNote: 'Wholesale & retail hub — express bike dispatch plus bulk EV tricycle runs.',
    express: true,
    expressEta: '20–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Masaki',
    district: 'Kinondoni',
    hubNote: 'Peninsula dining, groceries, boutique retail, and cashless rides.',
    express: true,
    expressEta: '25–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Kinondoni',
    district: 'Kinondoni',
    hubNote: 'Central dispatch corridor connecting shops, food spots, and commuter rides.',
    express: true,
    expressEta: '20–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Ilala',
    district: 'Ilala',
    hubNote: 'CBD, Posta, and Upanga quick-commerce, parcels, and office lunch runs.',
    express: true,
    expressEta: '25–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Mwenge',
    district: 'Kinondoni',
    hubNote: 'Marketplace pickup points, electronics shops, and university deliveries.',
    express: true,
    expressEta: '30–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Ubungo',
    district: 'Ubungo',
    hubNote: 'Major transit gateway with express drops, parcel forwarding, and rides.',
    express: true,
    expressEta: '30–45 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Temeke',
    district: 'Temeke',
    hubNote: 'Scheduled 10:00, 14:00, and 17:30 EV tricycle waves plus passenger rides.',
    express: true,
    expressEta: '35–45 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Kijitonyama',
    district: 'Kinondoni',
    hubNote: 'Fast residential groceries, restaurants, and tech-hub parcel runs.',
    express: true,
    expressEta: '25–35 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Oysterbay',
    district: 'Kinondoni',
    hubNote: 'Quick EV bike deliveries, specialty grocers, and cashless rides.',
    express: true,
    expressEta: '25–40 min',
    waves: true,
    rides: true,
  },
  {
    name: 'Tegeta',
    district: 'Kinondoni North',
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
    services: 'Shop · Food · Groceries · EV Express · Scheduled Waves · Rides',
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
  { id: 'waves', label: 'EV Waves (10:00 · 14:00 · 17:30)' },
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

function statusLabelFor(status: RoadmapCity['status']) {
  if (status === 'live') return 'Live Now'
  if (status === 'soon') return 'Coming Next'
  return 'Roadmap'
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
          district: `${String(area.name || 'Dar es Salaam')}`,
          hubNote: 'Covered by KkooApp Dar es Salaam express and scheduled delivery dispatch.',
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
  document.getElementById('city-waitlist')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
.cov-toolbar {
  display: grid;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.cov-search {
  position: relative;
  max-width: 32rem;
}

.cov-search__icon {
  position: absolute;
  left: 0.9rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--lh-text-muted, #4E455C);
  pointer-events: none;
}

.cov-search__input {
  padding-left: 2.55rem;
  padding-right: 2.55rem;
}

.cov-search__clear {
  position: absolute;
  right: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  border: 0;
  background: transparent;
  color: var(--lh-text-muted, #4E455C);
  cursor: pointer;
  padding: 0.25rem;
  display: inline-flex;
}

.cov-zones-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  border-top: 1px solid var(--lh-border-strong, rgba(31, 20, 46, 0.2));
}

@media (min-width: 860px) {
  .cov-zones-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.cov-zone-row {
  padding: 1.35rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

@media (min-width: 860px) {
  .cov-zone-row:nth-child(odd) {
    padding-right: clamp(1.5rem, 3.5vw, 2.75rem);
    border-right: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  }

  .cov-zone-row:nth-child(even) {
    padding-left: clamp(1.5rem, 3.5vw, 2.75rem);
  }
}

.cov-zone-row__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.cov-zone-row__title h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--lh-text, #1A1423);
}

.cov-live-dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: #16a34a;
  flex-shrink: 0;
}

.cov-zone-row__district {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--lh-text-muted, #4E455C);
}

.cov-zone-row__hub {
  margin: 0.2rem 0 0;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.55;
  color: var(--lh-text-muted, #4E455C);
}

.cov-zone-row__services {
  margin: 0.15rem 0 0;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
}

.cov-empty {
  padding-block: 2rem;
  border-top: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  max-width: 42rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.cov-empty h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--lh-text, #1A1423);
}

.cov-empty p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--lh-text-muted, #4E455C);
}

.cov-roadmap-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--lh-border-strong, rgba(31, 20, 46, 0.2));
}

.cov-roadmap-row {
  display: grid;
  gap: 0.65rem 1.5rem;
  padding: 1.35rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  align-items: baseline;
}

@media (min-width: 860px) {
  .cov-roadmap-row {
    grid-template-columns: minmax(11rem, 0.8fr) minmax(0, 1.5fr) auto;
  }
}

.cov-roadmap-row__country {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lh-text-muted, #4E455C);
}

.cov-roadmap-row__city h3 {
  margin: 0.15rem 0 0;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--lh-text, #1A1423);
}

.cov-roadmap-row__services {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.55;
  color: var(--lh-text-muted, #4E455C);
}

.cov-roadmap-row__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.25rem;
}

.cov-status {
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--lh-text-muted, #4E455C);
}

.cov-status[data-status='live'] {
  color: #15803d;
}

.cov-status[data-status='soon'] {
  color: var(--kkoo-accent-text, #945200);
}

.cov-waitlist-trigger {
  border: 0;
  background: transparent;
  padding: 0 0 0.08rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  border-bottom: 1.5px solid color-mix(in srgb, var(--lh-accent, #F7A829) 75%, transparent);
  cursor: pointer;
}

.cov-waitlist__grid {
  display: grid;
  gap: clamp(1.75rem, 4vw, 3rem);
  align-items: start;
}

@media (min-width: 920px) {
  .cov-waitlist__grid {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  }
}

.cov-quick-line {
  margin: 1.5rem 0 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.85rem;
  font-size: 0.875rem;
  color: rgba(255, 250, 246, 0.72);
}

.cov-quick-btn {
  border: 0;
  border-bottom: 1px solid rgba(255, 250, 246, 0.3);
  background: transparent;
  padding: 0.1rem 0;
  color: #fffaf6;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease;
}

.cov-quick-btn:hover,
.cov-quick-btn.is-selected {
  color: #F9B84A;
  border-bottom-color: #F9B84A;
}

.cov-form {
  display: grid;
  gap: 1rem;
}

.cov-form__row {
  display: grid;
  gap: 1rem;
}

@media (min-width: 600px) {
  .cov-form__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.cov-form__error {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: #fca5a5;
}

.cov-success {
  display: grid;
  gap: 0.75rem;
  justify-items: start;
  padding-top: 0.5rem;
}

.cov-success h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: #fffaf6;
}

.cov-success p {
  margin: 0;
  font-size: 0.975rem;
  line-height: 1.6;
  color: rgba(255, 250, 246, 0.85);
}

:global(html[data-bs-theme='dark']) .cov-status[data-status='live'] {
  color: #4ade80;
}

:global(html[data-bs-theme='dark']) .cov-waitlist-trigger {
  color: #F9B84A;
}
</style>
