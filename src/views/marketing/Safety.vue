<template>
  <MarketingLayout>
    <!-- 1. Open Typographic Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero lh-ed-hero--typo">
          <div class="lh-ed-hero__copy">
            <p class="lh-kicker">Trust &amp; Safety · Dar es Salaam</p>
            <h1 class="lh-ed-h1">
              Safety built into every order, ride, and message.
            </h1>
            <p class="lh-ed-lead">
              Selcom escrow and 24-hour money-back protection, NIDA and license Identity Verification
              for every rider, PIN/OTP delivery proof, 112 Emergency SOS, and 24-hour moderation —
              engineered so you never lose TZS to online scams.
            </p>
            <div class="lh-ed-actions">
              <LhButton as="a" href="#safety-escalation" variant="primary" size="lg" with-well>
                Report a Safety Issue
              </LhButton>
              <LhButton as="router-link" :to="{ name: 'pages.refunds' }" variant="ghost" size="lg">
                Read Refund Policy
              </LhButton>
            </div>
            <p class="lh-ed-meta-line">
              <span>Selcom Escrow · 24h Protection</span>
              <span aria-hidden="true">·</span>
              <span>112 Emergency SOS</span>
              <span aria-hidden="true">·</span>
              <span>BRELA No. {{ companyLegal.brelaNumber }}</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Borderless Numbered Safety Rail (01–06 — matches LhFeatures) -->
    <section class="lh-ed-section lh-ed-section--ruled">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">How KkooApp Protects Everyone</p>
          <h2 class="lh-ed-h2">Six safety standards across shopping, delivery, and rides.</h2>
          <p class="lh-ed-sub">
            Clear rules and verifiable handoffs protect buyers, sellers, and riders from checkout to doorstep.
          </p>
        </header>

        <ul class="lh-features__rail safety-rail" role="list">
          <li v-for="(pillar, idx) in pillars" :key="pillar.id" class="lh-feature-row is-in">
            <span class="lh-feature-row__index" aria-hidden="true">0{{ idx + 1 }}</span>
            <span class="lh-feature-row__icon" aria-hidden="true">
              <Icon :icon="pillar.icon" width="22" height="22" />
            </span>
            <div class="lh-feature-row__copy">
              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.body }}</p>
              <p class="safety-rail__details">{{ pillar.bullets.join(' · ') }}</p>
              <RouterLink v-if="pillar.link" :to="pillar.link.to" class="lh-ed-text-link safety-rail__link">
                {{ pillar.link.label }}
                <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
              </RouterLink>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. ONE Dark Purple Architectural Band: Direct Safety Escalation -->
    <section id="safety-escalation" class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band safety-band">
          <header class="safety-band__head">
            <p class="lh-ed-kicker lh-ed-kicker--on-dark">Direct Safety Escalation</p>
            <h2 class="lh-ed-h2">Need urgent help or want to report abuse?</h2>
            <p class="lh-ed-sub">
              If you are in immediate physical danger in Tanzania, dial <strong>112</strong> right away.
              For order fraud, ride incidents, harassment, or child safety reports, reach our Dar es Salaam safety desk directly.
            </p>
          </header>

          <ul class="safety-contacts" role="list">
            <li>
              <small>Safety &amp; Moderation Email (24h SLA)</small>
              <a :href="`mailto:${companyLegal.safetyEmail}`">{{ companyLegal.safetyEmail }}</a>
            </li>
            <li>
              <small>WhatsApp Safety &amp; Support Desk</small>
              <a :href="companyLegal.whatsappUrl" target="_blank" rel="noopener noreferrer">
                {{ companyLegal.supportPhoneDisplay }}
              </a>
            </li>
            <li>
              <small>Tracked Support Case</small>
              <RouterLink :to="{ name: 'pages.support', hash: '#support-ticket' }">
                Submit a ticket in Help Center →
              </RouterLink>
            </li>
            <li>
              <small>Registered Office ({{ companyLegal.supportHours }})</small>
              <span>{{ companyLegal.legalEntity }} · {{ companyLegal.officeAddress }}</span>
            </li>
          </ul>

          <nav class="safety-policies" aria-label="Safety and legal policies">
            <RouterLink :to="{ name: 'pages.refunds' }">Refund Policy</RouterLink>
            <RouterLink :to="{ name: 'pages.acceptable-use' }">Acceptable Use Policy</RouterLink>
            <RouterLink :to="{ name: 'pages.child-safety' }">Child Safety Standards</RouterLink>
            <RouterLink :to="{ name: 'pages.data-deletion' }">Data Deletion</RouterLink>
          </nav>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { companyLegal } from '@/config/company-trust'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'

interface SafetyPillar {
  id: string
  icon: string
  title: string
  body: string
  bullets: readonly string[]
  link?: { to: RouteLocationRaw; label: string }
}

const pillars: readonly SafetyPillar[] = [
  {
    id: 'escrow',
    icon: 'solar:shield-check-bold',
    title: 'Selcom Escrow & 24-Hour Money-Back Protection',
    body: 'Every eligible checkout paid via M-Pesa, Airtel Money, Mixx by Yas, or card is protected through Selcom escrow so scammers cannot disappear with your TZS.',
    bullets: [
      '24-hour post-delivery dispute window',
      'In-app photo & receipt evidence',
      'Verified refunds to original payment method',
    ],
    link: { to: { name: 'pages.refunds' }, label: 'Read Refund Policy' },
  },
  {
    id: 'riders',
    icon: 'solar:user-id-bold',
    title: 'Verified Riders & Owned EV Fleet Checks',
    body: 'Whether your parcel arrives on our owned electric bikes and scheduled EV tricycles or an independent Bodaboda, Bajaj, or Car, every driver passes strict onboarding.',
    bullets: [
      'NIDA Identity Verification & liveness selfie',
      'Valid Tanzanian driving license check',
      'Routine EV battery & brake inspections',
    ],
    link: { to: { name: 'pages.courier' }, label: 'See rider standards' },
  },
  {
    id: 'handoff',
    icon: 'solar:key-minimalistic-square-2-bold',
    title: 'PIN/OTP & Photo Proof of Delivery',
    body: 'High-trust handoffs remove guesswork between shops, riders, and buyers — creating a clear audit trail for every package.',
    bullets: [
      'Doorstep PIN/OTP verification',
      'Timestamped photo proof on drop-off',
      'Merchant pickup confirmation in KkooApp Business',
    ],
  },
  {
    id: 'sos',
    icon: 'solar:map-point-wave-bold',
    title: 'Live Trip Sharing & 112 Emergency SOS',
    body: 'Passengers, shoppers, and riders stay visible on live GPS from pickup to drop-off across Dar es Salaam.',
    bullets: [
      'Share live ride & delivery links on WhatsApp',
      'One-tap 112 Emergency SOS during active trips',
      'Penalty-free unsafe stop cancellation for riders',
    ],
  },
  {
    id: 'moderation',
    icon: 'solar:flag-bold',
    title: '24-Hour Abuse Moderation, Report & Block',
    body: 'Community threads, store listings, reviews, and chats follow strict anti-abuse and child safety standards with fast human enforcement.',
    bullets: [
      'Reports reviewed within 24 hours',
      'Instant Hide / Block controls for abusive accounts',
      'Zero tolerance for CSAM, CSAE, or counterfeit goods',
    ],
    link: { to: { name: 'pages.child-safety' }, label: 'Read Child Safety Standards' },
  },
  {
    id: 'escalation',
    icon: 'solar:headphones-round-sound-bold',
    title: 'Direct Safety Escalation & Fair Governance',
    body: 'Accountable local operations backed by KkooApp Innovation Limited at 4th Floor, Togo Tower, Dar es Salaam — with clear policies and human escalation.',
    bullets: [
      'Dedicated safety@kkooapp.co.tz desk',
      'WhatsApp +255 788 419 991',
      'Full law-enforcement cooperation on serious incidents',
    ],
    link: { to: { name: 'pages.acceptable-use' }, label: 'Read Acceptable Use Policy' },
  },
]
</script>

<style scoped>
.safety-rail__details {
  margin-top: 0.45rem !important;
  font-size: 0.875rem !important;
  font-weight: 600 !important;
  color: var(--lh-text, #1A1423) !important;
}

.safety-rail__link {
  margin-top: 0.65rem;
  font-size: 0.9rem;
}

.safety-band__head {
  max-width: 46rem;
}

.safety-contacts {
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: grid;
  border-top: 1px solid rgba(255, 250, 246, 0.16);
}

@media (min-width: 720px) {
  .safety-contacts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.safety-contacts li {
  padding: 1.25rem 0;
  border-bottom: 1px solid rgba(255, 250, 246, 0.14);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

@media (min-width: 720px) {
  .safety-contacts li:nth-child(odd) {
    padding-right: 1.75rem;
    border-right: 1px solid rgba(255, 250, 246, 0.14);
  }

  .safety-contacts li:nth-child(even) {
    padding-left: 1.75rem;
  }
}

.safety-contacts small {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #F9B84A;
}

.safety-contacts a,
.safety-contacts span {
  font-size: 1.05rem;
  font-weight: 700;
  color: #fffaf6;
  text-decoration: none;
}

.safety-contacts a:hover {
  color: #F9B84A;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.safety-policies {
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
}

.safety-policies a {
  font-size: 0.9rem;
  font-weight: 700;
  color: rgba(255, 250, 246, 0.86);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 250, 246, 0.28);
  padding-bottom: 0.1rem;
}

.safety-policies a:hover {
  color: #F9B84A;
  border-bottom-color: #F9B84A;
}
</style>
