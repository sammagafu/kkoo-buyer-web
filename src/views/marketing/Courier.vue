<template>
  <MarketingLayout>
    <!-- 1. Clean Utility Strip + Open Editorial Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-utility-bar">
          <span>Sending a package instead?</span>
          <RouterLink to="/parcel" class="lh-ed-text-link">
            Send a parcel
            <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
          </RouterLink>
          <span aria-hidden="true">·</span>
          <RouterLink to="/send" class="lh-ed-text-link">
            Shop for me
            <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
          </RouterLink>
        </div>

        <div class="lh-ed-hero lh-ed-hero--split">
          <div class="lh-ed-hero__copy">
            <p class="lh-kicker">KkooApp Riders · Dar es Salaam</p>
            <h1 class="lh-ed-h1">
              Earn more on every trip — on your bike or ours.
            </h1>
            <p class="lh-ed-lead">
              Drive passenger rides on your Bodaboda, Bajaj, or Car, or join our owned electric bike
              and electric tricycle delivery fleet. Transparent earnings with daily Mobile Money payouts.
            </p>
            <div class="lh-ed-actions">
              <LhButton
                as="a"
                :href="riderWhatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                with-well
              >
                Apply on WhatsApp
              </LhButton>
              <LhButton
                as="a"
                :href="appLinks.rides.googlePlay"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                Get Riders App
              </LhButton>
            </div>
            <p class="lh-ed-meta-line">
              <span>Daily M-Pesa, Airtel Money &amp; Mixx by Yas payouts</span>
              <span aria-hidden="true">·</span>
              <span>TZS 0 fuel on owned EV fleet</span>
              <span aria-hidden="true">·</span>
              <span>112 SOS &amp; dispute protection</span>
            </p>
          </div>

          <div class="lh-ed-hero__media">
            <img
              :src="heroImage.src"
              :srcset="heroImage.srcset"
              :sizes="heroImage.sizes"
              :width="heroImage.width"
              :height="heroImage.height"
              alt="KkooApp delivery and passenger rider operating across Dar es Salaam"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Open Hairline-Divided Weekly Earnings Estimator -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Weekly Earnings Estimator</p>
          <h2 class="lh-ed-h2">Estimate your weekly take-home in Dar es Salaam.</h2>
          <p class="lh-ed-sub">
            Pick your vehicle track, choose how many hours you ride per week, and see transparent
            TZS projections based on real Dar es Salaam demand.
          </p>
        </header>

        <div class="lh-ed-calc">
          <div class="lh-ed-calc__controls">
            <div>
              <p class="courier-group-label">Vehicle Track</p>
              <div class="lh-ed-underline-tabs" role="radiogroup" aria-label="Vehicle type">
                <button
                  v-for="v in vehicles"
                  :key="v.id"
                  type="button"
                  role="radio"
                  class="lh-ed-underline-tab"
                  :class="{ 'is-active': selectedVehicleId === v.id }"
                  :aria-checked="selectedVehicleId === v.id"
                  @click="selectedVehicleId = v.id"
                >
                  {{ v.shortLabel }}
                </button>
              </div>
            </div>

            <div class="lh-ed-slider-group">
              <div class="lh-ed-slider-head">
                <label for="rider-hours-slider">Hours per week</label>
                <strong>{{ hoursPerWeek }} hrs / week</strong>
              </div>
              <input
                id="rider-hours-slider"
                v-model.number="hoursPerWeek"
                type="range"
                min="15"
                max="60"
                step="5"
                class="lh-ed-range"
              />
              <div class="lh-ed-slider-bounds">
                <span>15 hrs (Part-time)</span>
                <span>35 hrs</span>
                <span>60 hrs (Full-time)</span>
              </div>
            </div>

            <label class="courier-quest-check">
              <input v-model="includePeakQuests" type="checkbox" class="courier-quest-check__input" />
              <span>
                <strong>Include Peak-Hour Quests (+15%)</strong>
                <small>Lunch (12:00–14:30) and evening rush (17:00–20:30) trip streak bonuses</small>
              </span>
            </label>
          </div>

          <div class="lh-ed-calc__result">
            <div>
              <p class="lh-ed-calc__eyebrow">
                Estimated Weekly Take-Home · {{ selectedVehicle.label }}
              </p>
              <p class="lh-ed-calc__total">{{ formatTzs(weeklyTakeHome) }}</p>
              <p class="lh-ed-calc__note">
                ~{{ formatTzs(monthlyTakeHome) }} / month · {{ estimatedTripsPerWeek }} trips/week.
                10% online-payment passenger discount brings more cashless Selcom trips.
              </p>
            </div>

            <div class="lh-ed-calc__breakdown">
              <div class="lh-ed-calc__row">
                <span>Base weekly trip earnings</span>
                <strong>{{ formatTzs(baseWeeklyEarnings) }}</strong>
              </div>
              <div class="lh-ed-calc__row lh-ed-calc__row--accent">
                <span>Peak-hour quest bonus</span>
                <strong>{{ includePeakQuests ? `+ ${formatTzs(peakBonus)}` : 'Off' }}</strong>
              </div>
              <div class="lh-ed-calc__row">
                <span>Fleet advantage</span>
                <strong>{{ selectedVehicle.perk }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Open 2-Column Hairline Split: Independent Riders vs Owned Electric Fleet -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Two Clear Fleet Tracks</p>
          <h2 class="lh-ed-h2">Bring your own vehicle or ride KkooApp Electric.</h2>
          <p class="lh-ed-sub">
            Choose full independence with your own Bodaboda, Bajaj, or Car, or zero petrol bills on our company electric fleet.
          </p>
        </header>

        <div class="lh-ed-split">
          <article class="lh-ed-split__col courier-track">
            <p class="lh-kicker">Track 01 · Own Vehicle</p>
            <h3 class="courier-track__title">Independent Riders</h3>
            <p class="courier-track__subtitle">Bodaboda · Bajaj · Car</p>
            <p class="courier-track__lead">
              Accept passenger trips across Dar es Salaam plus express delivery overflow whenever you go online.
            </p>
            <ul class="courier-track__list" role="list">
              <li>Passenger rides plus high-demand express parcel and food overflow</li>
              <li>Work your own schedule — go online or offline anytime</li>
              <li>Unlock Weekly Pass and Driver Premier lower-fee perks</li>
              <li>Daily payouts straight to M-Pesa, Airtel Money, or Mixx by Yas</li>
            </ul>
            <a
              :href="riderWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="lh-ed-text-link"
            >
              Apply as Independent Rider
              <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
            </a>
          </article>

          <article class="lh-ed-split__col courier-track">
            <p class="lh-kicker">Track 02 · Zero Fuel Cost</p>
            <h3 class="courier-track__title">KkooApp Owned Electric Fleet</h3>
            <p class="courier-track__subtitle">EV Bikes &amp; Tricycles</p>
            <p class="courier-track__lead">
              No bike? No fuel worries. Ride our maintained electric fleet on priority express drops and scheduled Dar waves.
            </p>
            <ul class="courier-track__list" role="list">
              <li>Zero petrol costs — battery swaps and routine fleet maintenance handled</li>
              <li>EV e-bikes receive priority &lt;45-minute express marketplace and food runs</li>
              <li>EV tricycles run batched 10:00, 14:00, and 17:30 EAT Dar es Salaam waves</li>
              <li>Predictable route density across Sinza, Kariakoo, Mikocheni, Masaki and beyond</li>
            </ul>
            <a
              :href="evFleetWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="lh-ed-text-link"
            >
              Apply for Owned EV Fleet
              <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. ONE Dark Purple Architectural Band: Onboarding Checklist & Safety -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Onboarding &amp; Road Safety</p>
          <h2 class="lh-ed-h2">What you need to get verified and stay protected on every shift.</h2>
          <p class="lh-ed-sub">
            Fast Identity Verification keeps riders, passengers, and Dar es Salaam merchants safe — backed by real people at +255 788 419 991.
          </p>
        </header>

        <div class="lh-trust__band">
          <ul class="lh-trust__list" role="list">
            <li v-for="req in onboardingChecklist" :key="req.num" class="lh-trust-item">
              <span class="lh-trust-item__mark" aria-hidden="true">
                <Icon :icon="req.icon" width="24" height="24" />
              </span>
              <div class="lh-trust-item__copy">
                <p class="lh-trust-item__label">{{ req.num }}</p>
                <h3>{{ req.title }}</h3>
                <p>{{ req.copy }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 5. ONE Closing CTA Band -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-cta__panel">
          <div class="lh-cta__copy">
            <p class="lh-cta__kicker">Start Riding with KkooApp</p>
            <h2 class="lh-cta__title">Get verified in Dar es Salaam and take your first trip this week.</h2>
            <p class="lh-cta__lead">
              Message our rider onboarding desk on WhatsApp or download the KkooApp Riders app on Google Play.
            </p>
          </div>
          <div class="lh-cta__actions">
            <LhButton
              as="a"
              :href="riderWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              variant="on-dark"
              size="lg"
              with-arrow
            >
              Apply on WhatsApp
            </LhButton>
            <LhButton
              as="a"
              :href="appLinks.rides.googlePlay"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              class="lh-cta__ghost"
            >
              Get Riders App
            </LhButton>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { RouterLink } from 'vue-router'
import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'
import { houseRoles } from '@/config/landing-house'
import { appLinks } from '@/config/app-links'
import { formatTzs } from '@/utils/kkooPricing'

const heroImage = houseRoles.find((r) => r.key === 'ride')!.image

const riderWhatsappUrl =
  'https://wa.me/255788419991?text=Hi%20KkooApp%2C%20I%20want%20to%20join%20as%20a%20rider'
const evFleetWhatsappUrl =
  'https://wa.me/255788419991?text=Hi%20KkooApp%2C%20I%20want%20to%20apply%20for%20the%20owned%20EV%20e-bike%20or%20EV%20tricycle%20fleet'

const vehicles = [
  {
    id: 'bodaboda',
    shortLabel: 'Bodaboda',
    label: 'Bodaboda (Own)',
    netPerHourTzs: 5600,
    tripsPerHour: 1.9,
    perk: 'Flexible hours + Weekly Pass perks',
  },
  {
    id: 'bajaj',
    shortLabel: 'Bajaj',
    label: 'Bajaj (Own)',
    netPerHourTzs: 7200,
    tripsPerHour: 1.5,
    perk: 'Multi-passenger trips + parcel runs',
  },
  {
    id: 'car',
    shortLabel: 'Car',
    label: 'Car (Own)',
    netPerHourTzs: 10800,
    tripsPerHour: 1.25,
    perk: 'Higher fare tickets + Driver Premier',
  },
  {
    id: 'ev-bike',
    shortLabel: 'EV E-Bike',
    label: 'Owned EV E-Bike (Express)',
    netPerHourTzs: 6400,
    tripsPerHour: 2.1,
    perk: 'Priority express jobs · Zero petrol bills',
  },
  {
    id: 'ev-tricycle',
    shortLabel: 'EV Tricycle',
    label: 'Owned EV Tricycle (Waves)',
    netPerHourTzs: 7800,
    tripsPerHour: 2.4,
    perk: 'Batched 10:00 / 14:00 / 17:30 stops · Zero petrol',
  },
] as const

type VehicleId = (typeof vehicles)[number]['id']
const selectedVehicleId = ref<VehicleId>('ev-bike')
const hoursPerWeek = ref(40)
const includePeakQuests = ref(true)

const selectedVehicle = computed(
  () => vehicles.find((v) => v.id === selectedVehicleId.value) ?? vehicles[0],
)

const baseWeeklyEarnings = computed(
  () => Math.round((hoursPerWeek.value * selectedVehicle.value.netPerHourTzs) / 1000) * 1000,
)
const peakBonus = computed(() =>
  includePeakQuests.value ? Math.round((baseWeeklyEarnings.value * 0.15) / 1000) * 1000 : 0,
)
const weeklyTakeHome = computed(() => baseWeeklyEarnings.value + peakBonus.value)
const monthlyTakeHome = computed(() => weeklyTakeHome.value * 4)
const estimatedTripsPerWeek = computed(() => Math.round(hoursPerWeek.value * selectedVehicle.value.tripsPerHour))

const onboardingChecklist = [
  {
    num: '01',
    icon: 'solar:card-2-bold',
    title: 'NIDA / National ID',
    copy: 'Bring your NIDA number or National ID card for fast Identity Verification at onboarding.',
  },
  {
    num: '02',
    icon: 'solar:document-text-bold',
    title: 'Valid Driving License',
    copy: 'An active Tanzania driving license matching your Bodaboda, Bajaj, Car, or owned EV fleet class — plus a quick safety inspection if bringing your own vehicle.',
  },
  {
    num: '03',
    icon: 'solar:smartphone-2-bold',
    title: 'Android / iOS Smartphone',
    copy: 'Any reliable smartphone to run KkooApp Riders with live GPS dispatch, verified pickup PINs, and Mobile Money payout tracking.',
  },
  {
    num: '04',
    icon: 'solar:shield-check-bold',
    title: '112 SOS & Dedicated Rider Support',
    copy: 'Every trip includes one-tap 112 Emergency SOS, dispute protection, and direct Dar es Salaam support on +255 788 419 991.',
  },
]
</script>

<style scoped>
.courier-group-label {
  margin: 0 0 0.25rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--lh-text-muted, #4E455C);
}

.courier-quest-check {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  cursor: pointer;
}

.courier-quest-check__input {
  width: 1.05rem;
  height: 1.05rem;
  margin-top: 0.2rem;
  accent-color: var(--lh-primary, #5C308F);
  flex-shrink: 0;
  cursor: pointer;
}

.courier-quest-check strong {
  display: block;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--lh-text, #1A1423);
}

.courier-quest-check small {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.84rem;
  color: var(--lh-text-muted, #4E455C);
}

.courier-track {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.courier-track__title {
  margin: 0.35rem 0 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: var(--lh-text, #1A1423);
}

.courier-track__subtitle {
  margin: 0.35rem 0 0;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--lh-eyebrow, #3B1A5A);
}

.courier-track__lead {
  margin: 0.85rem 0 0;
  font-size: 0.96rem;
  font-weight: 500;
  line-height: 1.6;
  color: var(--lh-text-muted, #4E455C);
}

.courier-track__list {
  list-style: none;
  margin: 1.25rem 0 1.5rem;
  padding: 0;
  width: 100%;
  border-top: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
}

.courier-track__list li {
  padding: 0.7rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.55;
  color: var(--lh-text, #1A1423);
}
</style>
