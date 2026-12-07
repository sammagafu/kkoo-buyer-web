<template>
  <MarketingLayout>
    <!-- Top Utility Pill + Editorial Split Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-pill-banner">
          <Icon icon="solar:box-bold" width="16" height="16" aria-hidden="true" />
          <span>Looking to send a package instead?</span>
          <RouterLink to="/parcel" class="lh-ed-pill-banner__link">
            Send a Parcel
            <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
          </RouterLink>
          <span aria-hidden="true">·</span>
          <RouterLink to="/send" class="lh-ed-pill-banner__link">
            Shop for Me
            <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
          </RouterLink>
        </div>

        <div class="lh-ed-hero-shell">
          <div class="lh-ed-hero-grid">
            <div class="lh-ed-hero-copy">
              <p class="lh-ed-kicker">
                <Icon icon="solar:scooter-bold" width="16" height="16" aria-hidden="true" />
                <span>KkooApp Riders · Dar es Salaam</span>
              </p>
              <h1 class="lh-ed-h1">
                Earn more on every trip — on your bike or ours.
              </h1>
              <p class="lh-ed-lead">
                Drive passenger rides on your Bodaboda, Bajaj, or Car, or join our owned electric bike
                &amp; electric tricycle delivery fleet. Keep transparent earnings with daily Mobile Money payouts.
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
                  Apply in 2 Mins on WhatsApp
                </LhButton>
                <LhButton
                  as="a"
                  :href="appLinks.rides.googlePlay"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  Download Riders App
                </LhButton>
              </div>
              <div class="lh-ed-assurance">
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:wallet-money-bold" width="16" height="16" aria-hidden="true" />
                  Daily M-Pesa, Airtel Money &amp; Mixx by Yas Payouts
                </span>
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:shield-check-bold" width="16" height="16" aria-hidden="true" />
                  112 SOS &amp; Rider Dispute Protection
                </span>
              </div>
            </div>

            <!-- Live Rider Dispatch & Fleet Snapshot -->
            <div class="lh-ed-preview courier-preview" aria-label="Dar es Salaam rider fleet overview">
              <div class="courier-preview__head">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">Dar es Salaam Active Fleet</span>
                <span class="courier-preview__live">
                  <span class="courier-preview__dot" aria-hidden="true" />
                  Hiring Riders Now
                </span>
              </div>

              <div class="courier-preview__metrics">
                <div class="courier-preview__tile">
                  <Icon icon="solar:bolt-bold" width="20" height="20" aria-hidden="true" />
                  <strong>TZS 0 Fuel</strong>
                  <span>On KkooApp owned EV e-bikes &amp; EV tricycles</span>
                </div>
                <div class="courier-preview__tile">
                  <Icon icon="solar:wallet-money-bold" width="20" height="20" aria-hidden="true" />
                  <strong>Daily Payouts</strong>
                  <span>Direct to M-Pesa, Airtel Money &amp; Mixx by Yas</span>
                </div>
              </div>

              <div class="courier-preview__waves">
                <div class="courier-preview__waves-head">
                  <strong>Scheduled EV Tricycle Delivery Waves (EAT)</strong>
                  <span>High-density batched stops</span>
                </div>
                <div class="courier-preview__wave-row">
                  <span class="courier-preview__wave-chip">10:00 Morning</span>
                  <span class="courier-preview__wave-chip">14:00 Midday</span>
                  <span class="courier-preview__wave-chip">17:30 Evening</span>
                </div>
              </div>

              <div class="courier-preview__note">
                <Icon icon="solar:card-send-bold" width="18" height="18" aria-hidden="true" />
                <span>
                  10% online-payment passenger discount brings more cashless Selcom riders — fewer change headaches.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Weekly Rider Earnings Estimator -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Weekly Earnings Estimator</p>
          <h2 class="lh-ed-h2">Estimate your weekly take-home in Dar es Salaam.</h2>
          <p class="lh-ed-sub">
            Pick your vehicle track, choose how many hours you ride per week, and see transparent
            TZS projections based on real Dar es Salaam demand.
          </p>
        </header>

        <div class="lh-ed-surface-card">
          <div class="lh-ed-calc-grid">
            <div class="courier-calc__controls">
              <div>
                <p class="courier-calc__label">Choose Your Vehicle</p>
                <div class="lh-ed-chips" role="radiogroup" aria-label="Vehicle type">
                  <button
                    v-for="v in vehicles"
                    :key="v.id"
                    type="button"
                    role="radio"
                    class="lh-ed-chip"
                    :class="{ 'is-active': selectedVehicleId === v.id }"
                    :aria-checked="selectedVehicleId === v.id"
                    @click="selectedVehicleId = v.id"
                  >
                    <Icon :icon="v.icon" width="16" height="16" aria-hidden="true" />
                    <span>{{ v.label }}</span>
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

              <label class="courier-quest-toggle">
                <input v-model="includePeakQuests" type="checkbox" class="courier-quest-toggle__input" />
                <span class="courier-quest-toggle__box" aria-hidden="true">
                  <Icon v-if="includePeakQuests" icon="solar:check-read-bold" width="15" height="15" />
                </span>
                <span class="courier-quest-toggle__text">
                  <strong>Include Peak-Hour Quests (+15%)</strong>
                  <small>Lunch (12:00–14:30) and evening rush (17:00–20:30) trip streak bonuses</small>
                </span>
              </label>
            </div>

            <div class="courier-calc__output">
              <div class="courier-calc__output-head">
                <span>{{ selectedVehicle.label }}</span>
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">{{ selectedVehicle.tag }}</span>
              </div>

              <div class="courier-calc__big">
                <span>Estimated Weekly Take-Home</span>
                <strong>{{ formatTzs(weeklyTakeHome) }}</strong>
                <small>~{{ formatTzs(monthlyTakeHome) }} / month · {{ estimatedTripsPerWeek }} trips/week</small>
              </div>

              <div class="courier-calc__rows">
                <div class="courier-calc__row">
                  <span>Base weekly trip earnings</span>
                  <strong>{{ formatTzs(baseWeeklyEarnings) }}</strong>
                </div>
                <div class="courier-calc__row">
                  <span>Peak-hour quest bonus</span>
                  <strong :class="{ 'courier-calc__bonus': includePeakQuests }">
                    {{ includePeakQuests ? `+ ${formatTzs(peakBonus)}` : 'Off' }}
                  </strong>
                </div>
                <div class="courier-calc__row">
                  <span>Fleet advantage</span>
                  <strong>{{ selectedVehicle.perk }}</strong>
                </div>
              </div>

              <p class="courier-calc__cashless">
                <Icon icon="solar:verified-check-bold" width="16" height="16" aria-hidden="true" />
                <span>
                  10% online-payment passenger discount attracts more cashless Selcom riders — zero change headaches.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Two Clear Fleet Tracks -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Two Clear Fleet Tracks</p>
          <h2 class="lh-ed-h2">Bring your own vehicle or ride KkooApp Electric.</h2>
          <p class="lh-ed-sub">
            Choose the track that fits your goals — full independence with your own Bodaboda, Bajaj,
            or Car, or zero fuel bills on our company electric fleet.
          </p>
        </header>

        <div class="courier-tracks-grid">
          <article class="lh-ed-surface-card lh-ed-surface-card--interactive courier-track-card">
            <div class="courier-track-card__top">
              <span class="courier-track-card__icon" aria-hidden="true">
                <Icon icon="solar:wheel-angle-bold-duotone" width="26" height="26" />
              </span>
              <span class="lh-ed-badge lh-ed-badge--roadmap">Track A · Own Vehicle</span>
            </div>
            <h3>Independent Riders</h3>
            <p class="courier-track-card__sub">Bodaboda · Bajaj · Car</p>
            <p class="courier-track-card__lead">
              Accept passenger trips across Dar es Salaam plus express delivery overflow whenever you go online.
            </p>
            <ul class="courier-track-list" role="list">
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>Passenger rides + high-demand express parcel &amp; food overflow</span>
              </li>
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>Work your own schedule — go online or offline anytime</span>
              </li>
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>Unlock Weekly Pass &amp; Driver Premier lower-fee perks</span>
              </li>
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>Daily payouts straight to M-Pesa, Airtel Money, or Mixx by Yas</span>
              </li>
            </ul>
            <LhButton
              as="a"
              :href="riderWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              with-arrow
            >
              Apply as Independent Rider
            </LhButton>
          </article>

          <article class="lh-ed-surface-card lh-ed-surface-card--interactive courier-track-card courier-track-card--ev">
            <div class="courier-track-card__top">
              <span class="courier-track-card__icon courier-track-card__icon--ev" aria-hidden="true">
                <Icon icon="solar:bolt-circle-bold-duotone" width="26" height="26" />
              </span>
              <span class="lh-ed-badge lh-ed-badge--live">Track B · Zero Fuel Cost</span>
            </div>
            <h3>KkooApp Owned Electric Fleet</h3>
            <p class="courier-track-card__sub">EV E-Bikes &amp; EV Tricycles</p>
            <p class="courier-track-card__lead">
              No bike? No fuel worries. Ride our maintained electric fleet on priority express drops and scheduled Dar waves.
            </p>
            <ul class="courier-track-list" role="list">
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>Zero petrol costs — battery swaps &amp; routine fleet maintenance handled</span>
              </li>
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>EV E-Bikes receive priority &lt;45-minute express marketplace &amp; food runs</span>
              </li>
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>EV Tricycles run batched 10:00, 14:00, and 17:30 EAT Dar es Salaam waves</span>
              </li>
              <li>
                <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                <span>Predictable route density across Sinza, Kariakoo, Mikocheni, Masaki &amp; beyond</span>
              </li>
            </ul>
            <LhButton
              as="a"
              :href="evFleetWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              with-arrow
            >
              Apply for Owned EV Fleet
            </LhButton>
          </article>
        </div>
      </div>
    </section>

    <!-- 2-Minute Onboarding Checklist + Safety & Rider Support Band (Dark Purple) -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band">
          <header class="lh-ed-head">
            <p class="lh-ed-kicker lh-ed-kicker--on-dark">2-Minute Onboarding Checklist</p>
            <h2 class="lh-ed-h2">What you need to get verified and start earning.</h2>
            <p class="lh-ed-sub">
              Quick Identity Verification keeps riders, passengers, and Dar es Salaam merchants safe on every trip.
            </p>
          </header>

          <ul class="lh-dark-band__grid" role="list">
            <li v-for="req in onboardingChecklist" :key="req.num" class="lh-dark-band__item">
              <span class="lh-dark-band__mark" aria-hidden="true">
                <Icon :icon="req.icon" width="24" height="24" />
              </span>
              <div>
                <p class="lh-dark-band__index">Requirement {{ req.num }}</p>
                <h3>{{ req.title }}</h3>
                <p>{{ req.copy }}</p>
              </div>
            </li>
          </ul>

          <div class="courier-safety-strip">
            <div class="courier-safety-strip__head">
              <p class="lh-ed-kicker lh-ed-kicker--on-dark">Safety &amp; Rider Support</p>
              <h3>Backed by real people in Dar es Salaam on every shift.</h3>
            </div>
            <div class="courier-safety-grid">
              <div class="courier-safety-pill">
                <Icon icon="solar:danger-triangle-bold" width="18" height="18" aria-hidden="true" />
                <span>112 Emergency SOS</span>
              </div>
              <div class="courier-safety-pill">
                <Icon icon="solar:map-point-wave-bold" width="18" height="18" aria-hidden="true" />
                <span>Verified Pickup/Drop-off</span>
              </div>
              <div class="courier-safety-pill">
                <Icon icon="solar:shield-check-bold" width="18" height="18" aria-hidden="true" />
                <span>Dispute Protection</span>
              </div>
              <a href="tel:+255788419991" class="courier-safety-pill courier-safety-pill--link">
                <Icon icon="solar:phone-calling-rounded-bold" width="18" height="18" aria-hidden="true" />
                <span>Dedicated Rider Support (+255 788 419 991)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing CTA Band -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-cta__panel">
          <div>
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
              with-well
            >
              Apply in 2 Mins on WhatsApp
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
              Download Riders App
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
import { appLinks } from '@/config/app-links'
import { formatTzs } from '@/utils/kkooPricing'

const riderWhatsappUrl =
  'https://wa.me/255788419991?text=Hi%20KkooApp%2C%20I%20want%20to%20join%20as%20a%20rider'
const evFleetWhatsappUrl =
  'https://wa.me/255788419991?text=Hi%20KkooApp%2C%20I%20want%20to%20apply%20for%20the%20owned%20EV%20e-bike%20or%20EV%20tricycle%20fleet'

const vehicles = [
  {
    id: 'bodaboda',
    label: 'Bodaboda (Own)',
    icon: 'solar:scooter-bold',
    netPerHourTzs: 5600,
    tripsPerHour: 1.9,
    tag: 'Passenger + Express',
    perk: 'Flexible hours + Weekly Pass perks',
  },
  {
    id: 'bajaj',
    label: 'Bajaj (Own)',
    icon: 'solar:bus-bold',
    netPerHourTzs: 7200,
    tripsPerHour: 1.5,
    tag: 'High-Demand Rides',
    perk: 'Multi-passenger trips + parcel runs',
  },
  {
    id: 'car',
    label: 'Car (Own)',
    icon: 'solar:wheel-angle-bold',
    netPerHourTzs: 10800,
    tripsPerHour: 1.25,
    tag: 'Airport & City Rides',
    perk: 'Higher fare tickets + Driver Premier',
  },
  {
    id: 'ev-bike',
    label: 'Owned EV E-Bike (Express)',
    icon: 'solar:bolt-bold',
    netPerHourTzs: 6400,
    tripsPerHour: 2.1,
    tag: 'TZS 0 Fuel',
    perk: 'Priority express jobs · Zero fuel bills',
  },
  {
    id: 'ev-tricycle',
    label: 'Owned EV Tricycle (Batched Waves)',
    icon: 'solar:box-bold',
    netPerHourTzs: 7800,
    tripsPerHour: 2.4,
    tag: '3 Daily Waves',
    perk: 'Batched 10:00/14:00/17:30 stops · Zero fuel',
  },
] as const

type VehicleId = (typeof vehicles)[number]['id']
const selectedVehicleId = ref<VehicleId>('ev-bike')
const hoursPerWeek = ref(40)
const includePeakQuests = ref(true)

const selectedVehicle = computed(
  () => vehicles.find((v) => v.id === selectedVehicleId.value) ?? vehicles[0],
)

const baseWeeklyEarnings = computed(() =>
  Math.round((hoursPerWeek.value * selectedVehicle.value.netPerHourTzs) / 1000) * 1000,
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
    icon: 'solar:card-2-bold-duotone',
    title: 'NIDA / National ID',
    copy: 'Bring your NIDA number or National ID card for fast Identity Verification at onboarding.',
  },
  {
    num: '02',
    icon: 'solar:document-text-bold-duotone',
    title: 'Valid Driving License',
    copy: 'An active Tanzania driving license matching your Bodaboda, Bajaj, Car, or EV fleet class.',
  },
  {
    num: '03',
    icon: 'solar:smartphone-2-bold-duotone',
    title: 'Android/iOS Smartphone',
    copy: 'Any reliable smartphone to run the KkooApp Riders app with live GPS dispatch and Mobile Money payout tracking.',
  },
  {
    num: '04',
    icon: 'solar:shield-check-bold-duotone',
    title: 'Clean Vehicle Inspection (or apply for EV fleet)',
    copy: 'Pass a quick safety inspection with your own vehicle, or apply directly for a KkooApp owned EV e-bike or EV tricycle.',
  },
]
</script>

<style scoped>
/* Hero preview card */
.courier-preview {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.courier-preview__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.courier-preview__live {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: #6ee7b7;
}

.courier-preview__dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.25);
}

.courier-preview__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.courier-preview__tile {
  padding: 0.95rem;
  border-radius: 0.95rem;
  background: rgba(255, 250, 246, 0.08);
  border: 1px solid rgba(255, 250, 246, 0.14);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.courier-preview__tile svg {
  color: #f7a829;
}

.courier-preview__tile strong {
  font-size: 1rem;
  font-weight: 800;
  color: #fffaf6;
}

.courier-preview__tile span {
  font-size: 0.76rem;
  line-height: 1.4;
  color: rgba(255, 250, 246, 0.76);
}

.courier-preview__waves {
  padding: 0.95rem;
  border-radius: 0.95rem;
  background: rgba(16, 10, 24, 0.52);
  border: 1px solid rgba(255, 250, 246, 0.12);
}

.courier-preview__waves-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.35rem;
  margin-bottom: 0.65rem;
}

.courier-preview__waves-head strong {
  font-size: 0.84rem;
  color: #fffaf6;
}

.courier-preview__waves-head span {
  font-size: 0.74rem;
  color: #f8b44b;
  font-weight: 600;
}

.courier-preview__wave-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.courier-preview__wave-chip {
  padding: 0.32rem 0.68rem;
  border-radius: 999px;
  background: rgba(247, 168, 41, 0.16);
  border: 1px solid rgba(247, 168, 41, 0.32);
  color: #ffdf8e;
  font-size: 0.76rem;
  font-weight: 700;
}

.courier-preview__note {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.8rem;
  line-height: 1.45;
  color: rgba(255, 250, 246, 0.84);
}

.courier-preview__note svg {
  color: #6ee7b7;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

/* Calculator */
.courier-calc__controls {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.courier-calc__label {
  margin: 0 0 0.65rem;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
}

.courier-quest-toggle {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem 1rem;
  border-radius: 0.95rem;
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 4%, var(--lh-surface, #ffffff));
  cursor: pointer;
}

html[data-bs-theme='dark'] .courier-quest-toggle {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.14);
}

.courier-quest-toggle__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.courier-quest-toggle__box {
  width: 1.35rem;
  height: 1.35rem;
  border-radius: 0.4rem;
  border: 1.5px solid var(--lh-primary, #5c308f);
  background: var(--lh-surface, #ffffff);
  color: #ffffff;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  margin-top: 0.1rem;
  transition: background 150ms ease, border-color 150ms ease;
}

.courier-quest-toggle__input:checked + .courier-quest-toggle__box {
  background: var(--lh-primary, #5c308f);
  border-color: var(--lh-primary, #5c308f);
}

html[data-bs-theme='dark'] .courier-quest-toggle__box {
  background: transparent;
  border-color: #f7a829;
}

html[data-bs-theme='dark'] .courier-quest-toggle__input:checked + .courier-quest-toggle__box {
  background: #f7a829;
  border-color: #f7a829;
  color: #1f1b24;
}

.courier-quest-toggle__text strong {
  display: block;
  font-size: 0.9rem;
  color: var(--lh-text, #1a1a1a);
}

.courier-quest-toggle__text small {
  display: block;
  font-size: 0.8rem;
  color: var(--lh-text-muted, #3d3d3d);
}

.courier-calc__output {
  border-radius: 1.15rem;
  padding: clamp(1.25rem, 2.5vw, 1.65rem);
  background: linear-gradient(160deg, #2a163f 0%, #3b1a5a 55%, #1a1224 100%);
  color: #fffaf6;
  border: 1px solid rgba(255, 250, 246, 0.14);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.1rem;
}

.courier-calc__output-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.86rem;
  font-weight: 700;
  color: #fffaf6;
}

.courier-calc__big span {
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f8b44b;
}

.courier-calc__big strong {
  display: block;
  margin-top: 0.25rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #fffaf6;
}

.courier-calc__big small {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.82rem;
  color: rgba(255, 250, 246, 0.78);
}

.courier-calc__rows {
  display: grid;
  gap: 0.55rem;
  padding-top: 0.85rem;
  border-top: 1px solid rgba(255, 250, 246, 0.14);
}

.courier-calc__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.84rem;
  color: rgba(255, 250, 246, 0.78);
}

.courier-calc__row strong {
  color: #fffaf6;
  text-align: right;
}

.courier-calc__bonus {
  color: #6ee7b7 !important;
}

.courier-calc__cashless {
  margin: 0;
  padding: 0.65rem 0.8rem;
  border-radius: 0.75rem;
  background: rgba(255, 250, 246, 0.08);
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.79rem;
  line-height: 1.45;
  color: rgba(255, 250, 246, 0.88);
}

.courier-calc__cashless svg {
  color: #f7a829;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

/* Fleet tracks */
.courier-tracks-grid {
  display: grid;
  gap: 1.35rem;
}

@media (min-width: 860px) {
  .courier-tracks-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.courier-track-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.courier-track-card__top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.courier-track-card__icon {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 0.9rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 10%, var(--lh-surface, #ffffff));
  color: var(--lh-primary, #5c308f);
}

.courier-track-card__icon--ev {
  background: rgba(16, 185, 129, 0.14);
  color: #067647;
}

html[data-bs-theme='dark'] .courier-track-card__icon {
  background: rgba(201, 160, 232, 0.14);
  color: #e2c8f7;
}

html[data-bs-theme='dark'] .courier-track-card__icon--ev {
  background: rgba(16, 185, 129, 0.18);
  color: #6ee7b7;
}

.courier-track-card h3 {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.25rem, 2.2vw, 1.55rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--lh-text, #1a1a1a);
}

.courier-track-card__sub {
  margin: 0.25rem 0 0.75rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--lh-eyebrow, #3b1a5a);
}

.courier-track-card__lead {
  margin: 0 0 1.2rem;
  font-size: 0.94rem;
  line-height: 1.58;
  color: var(--lh-text-muted, #3d3d3d);
}

.courier-track-list {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  display: grid;
  gap: 0.65rem;
  flex: 1;
}

.courier-track-list li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.55rem;
  align-items: start;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--lh-text, #1a1a1a);
}

.courier-track-list svg {
  color: var(--lh-primary, #5c308f);
  margin-top: 0.18rem;
}

html[data-bs-theme='dark'] .courier-track-list svg {
  color: #f8b44b;
}

/* Safety strip inside dark band */
.courier-safety-strip {
  margin-top: 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 250, 246, 0.16);
}

.courier-safety-strip__head h3 {
  margin: 0 0 1rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  font-weight: 700;
  color: #fffaf6;
}

.courier-safety-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.courier-safety-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.95rem;
  border-radius: 0.85rem;
  background: rgba(255, 250, 246, 0.08);
  border: 1px solid rgba(255, 250, 246, 0.16);
  color: #fffaf6;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
}

.courier-safety-pill svg {
  color: #f7a829;
  flex-shrink: 0;
}

.courier-safety-pill--link:hover {
  background: rgba(247, 168, 41, 0.18);
  border-color: rgba(247, 168, 41, 0.45);
  color: #fffaf6;
}
</style>
