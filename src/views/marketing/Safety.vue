<template>
  <MarketingLayout>
    <!-- 1. Editorial Safety Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero-shell">
          <div class="lh-ed-hero-grid">
            <div class="lh-ed-hero-copy">
              <p class="lh-ed-kicker">
                <Icon icon="solar:shield-check-bold" width="16" height="16" aria-hidden="true" />
                <span>Trust &amp; Safety · Dar es Salaam</span>
              </p>
              <h1 class="lh-ed-h1">
                Safety built into every order, ride, and message.
              </h1>
              <p class="lh-ed-lead">
                From Selcom Escrow and 24-hour refund protection to Identity Verification for every rider,
                PIN/OTP delivery proof, 112 Emergency SOS, and 24-hour moderation — KkooApp is engineered to eliminate online scams.
              </p>
              <div class="lh-ed-actions">
                <LhButton as="a" href="#safety-escalation" variant="primary" size="lg" with-well>
                  Report a Safety Issue
                </LhButton>
                <LhButton as="router-link" :to="{ name: 'pages.refunds' }" variant="secondary" size="lg">
                  Read Refund Policy
                </LhButton>
              </div>
              <div class="lh-ed-assurance">
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:lock-password-bold" width="16" height="16" aria-hidden="true" />
                  Selcom Escrow · 24h Protection
                </span>
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:phone-calling-bold" width="16" height="16" aria-hidden="true" />
                  112 SOS &amp; 24h Moderation
                </span>
              </div>
            </div>

            <!-- Live Safety Guarantees Card -->
            <div class="lh-ed-preview safety-preview" aria-label="KkooApp safety standards overview">
              <div class="safety-preview__head">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">6 Protection Pillars</span>
                <span class="safety-preview__meta">BRELA {{ companyLegal.brelaNumber }}</span>
              </div>

              <ul class="safety-preview__list" role="list">
                <li>
                  <Icon icon="solar:shield-check-bold" width="19" height="19" aria-hidden="true" />
                  <span><strong>Escrow-backed payments</strong> via M-Pesa, Airtel Money, Mixx by Yas &amp; card</span>
                </li>
                <li>
                  <Icon icon="solar:user-id-bold" width="19" height="19" aria-hidden="true" />
                  <span><strong>Verified NIDA &amp; license checks</strong> for independent riders &amp; owned EV fleet</span>
                </li>
                <li>
                  <Icon icon="solar:key-minimalistic-square-2-bold" width="19" height="19" aria-hidden="true" />
                  <span><strong>PIN/OTP + photo proof</strong> on delivery handoffs</span>
                </li>
                <li>
                  <Icon icon="solar:danger-triangle-bold" width="19" height="19" aria-hidden="true" />
                  <span><strong>Zero-tolerance child safety</strong> &amp; 24-hour content moderation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Six Trust & Safety Pillars -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">How KkooApp Protects Everyone</p>
          <h2 class="lh-ed-h2">Six safety pillars across shopping, delivery, and rides.</h2>
          <p class="lh-ed-sub">
            Clear rules and verifiable technology protect buyers, sellers, and riders from checkout to handoff.
          </p>
        </header>

        <div class="safety-pillars">
          <article
            v-for="(pillar, idx) in pillars"
            :key="pillar.id"
            class="lh-ed-surface-card lh-ed-surface-card--interactive safety-pillar"
          >
            <div class="safety-pillar__top">
              <span class="safety-pillar__num">0{{ idx + 1 }}</span>
              <span class="safety-pillar__icon" aria-hidden="true">
                <Icon :icon="pillar.icon" width="22" height="22" />
              </span>
            </div>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.body }}</p>
            <ul class="safety-pillar__bullets" role="list">
              <li v-for="bullet in pillar.bullets" :key="bullet">
                <Icon icon="solar:check-circle-bold" width="15" height="15" aria-hidden="true" />
                <span>{{ bullet }}</span>
              </li>
            </ul>
            <RouterLink v-if="pillar.link" :to="pillar.link.to" class="safety-pillar__link">
              {{ pillar.link.label }}
              <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
            </RouterLink>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. Direct Safety Escalation & Policy Links (Dark Purple Band) -->
    <section id="safety-escalation" class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band safety-escalation">
          <div class="safety-escalation__grid">
            <div class="safety-escalation__copy">
              <p class="lh-ed-kicker lh-ed-kicker--on-dark">Direct Safety Escalation</p>
              <h2 class="lh-ed-h2">Need urgent help or want to report abuse?</h2>
              <p class="lh-ed-sub">
                If you are in immediate physical danger in Tanzania, dial <strong>112</strong> right away.
                For order fraud, ride incidents, harassment, or child safety reports, reach our dedicated safety desk directly.
              </p>

              <div class="safety-escalation__policies">
                <RouterLink :to="{ name: 'pages.refunds' }" class="safety-policy-pill">
                  Refund Policy
                </RouterLink>
                <RouterLink :to="{ name: 'pages.acceptable-use' }" class="safety-policy-pill">
                  Acceptable Use Policy
                </RouterLink>
                <RouterLink :to="{ name: 'pages.child-safety' }" class="safety-policy-pill">
                  Child Safety Standards
                </RouterLink>
                <RouterLink :to="{ name: 'pages.data-deletion' }" class="safety-policy-pill">
                  Data Deletion
                </RouterLink>
              </div>
            </div>

            <div class="safety-escalation__cards">
              <a :href="`mailto:${companyLegal.safetyEmail}`" class="safety-contact-card">
                <span class="safety-contact-card__icon" aria-hidden="true">
                  <Icon icon="solar:letter-bold" width="22" height="22" />
                </span>
                <div>
                  <small>Safety &amp; Moderation Email</small>
                  <strong>{{ companyLegal.safetyEmail }}</strong>
                  <span>24-hour review SLA for abuse, fraud &amp; CSAM reports</span>
                </div>
              </a>

              <a
                :href="companyLegal.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="safety-contact-card"
              >
                <span class="safety-contact-card__icon" aria-hidden="true">
                  <Icon icon="mdi:whatsapp" width="22" height="22" />
                </span>
                <div>
                  <small>WhatsApp Safety &amp; Support Desk</small>
                  <strong>{{ companyLegal.supportPhoneDisplay }}</strong>
                  <span>{{ companyLegal.supportHours }}</span>
                </div>
              </a>

              <RouterLink :to="{ name: 'pages.support' }" class="safety-contact-card">
                <span class="safety-contact-card__icon" aria-hidden="true">
                  <Icon icon="solar:document-add-bold" width="22" height="22" />
                </span>
                <div>
                  <small>Tracked Support Case</small>
                  <strong>Submit a Ticket in Help Center</strong>
                  <span>Receive an immediate CS- tracking reference</span>
                </div>
              </RouterLink>

              <p class="safety-escalation__office">
                {{ companyLegal.legalEntity }} · BRELA No. {{ companyLegal.brelaNumber }} · {{ companyLegal.officeAddress }}
              </p>
            </div>
          </div>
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
      '24-hour post-delivery dispute window for wrong, damaged, or missing items',
      'Direct in-app dispute filing with photo and receipt evidence',
      'Verified refunds returned to your original payment method',
    ],
    link: { to: { name: 'pages.refunds' }, label: 'Read full Refund Policy' },
  },
  {
    id: 'riders',
    icon: 'solar:user-id-bold',
    title: 'Verified Riders & Owned EV Fleet Checks',
    body: 'Whether your parcel arrives on our owned EV bikes and scheduled EV tricycles or via an independent Bodaboda, Bajaj, or Car partner, every driver passes strict onboarding.',
    bullets: [
      'National ID (NIDA) Identity Verification and selfie liveness checks',
      'Active Tanzanian driving license & vehicle class validation',
      'Routine EV battery, brake, and fleet safety inspections in Dar es Salaam',
    ],
    link: { to: { name: 'pages.courier' }, label: 'See rider standards' },
  },
  {
    id: 'handoff',
    icon: 'solar:key-minimalistic-square-2-bold',
    title: 'PIN/OTP & Photo Proof of Delivery',
    body: 'High-trust handoffs remove the guesswork between shops, riders, and buyers — creating a clear audit trail for every package.',
    bullets: [
      'Unique delivery PIN/OTP verified at the customer doorstep',
      'Timestamped photo proof recorded for parcels and contactless drops',
      'Merchants verify pickup handoffs directly in KkooApp Business',
    ],
  },
  {
    id: 'sos',
    icon: 'solar:map-point-wave-bold',
    title: 'Live Trip Sharing & 112 Emergency SOS',
    body: 'Passengers, shoppers, and riders stay visible on live GPS from pickup to drop-off across Dar es Salaam.',
    bullets: [
      'Share live ride and delivery links with family or friends on WhatsApp',
      'One-tap 112 Emergency SOS shortcut during active trips and deliveries',
      'Riders can decline unsafe stops without penalty and alert support',
    ],
  },
  {
    id: 'moderation',
    icon: 'solar:flag-bold',
    title: '24-Hour Abuse Moderation, Report & Block',
    body: 'Community threads, store listings, reviews, and chats follow strict anti-abuse and child safety standards with fast human enforcement.',
    bullets: [
      'In-app Report / Flag tools reviewed by our moderation team within 24 hours',
      'Instant Hide / Block controls to mute abusive accounts immediately',
      'Zero tolerance for CSAM, CSAE, harassment, hate speech, or counterfeit goods',
    ],
    link: { to: { name: 'pages.child-safety' }, label: 'Read Child Safety Standards' },
  },
  {
    id: 'escalation',
    icon: 'solar:headphones-round-sound-bold',
    title: 'Direct Safety Escalation & Fair Governance',
    body: 'Accountable local operations backed by KkooApp Innovation Limited at 4th Floor, Togo Tower, Dar es Salaam — with clear policies and human escalation.',
    bullets: [
      'Dedicated safety@kkooapp.co.tz desk and WhatsApp +255 788 419 991',
      'Transparent merchant and buyer governance under Terms of Use & Refund Policy',
      'Full law-enforcement cooperation for serious safety or fraud incidents',
    ],
    link: { to: { name: 'pages.acceptable-use' }, label: 'Read Acceptable Use Policy' },
  },
]
</script>

<style scoped>
.safety-preview {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
}

.safety-preview__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.safety-preview__meta {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.78);
}

.safety-preview__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}

.safety-preview__list li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.7rem;
  align-items: start;
  padding: 0.75rem 0.85rem;
  border-radius: 0.85rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.88rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.92);
}

.safety-preview__list li svg {
  color: #f7a829;
  margin-top: 0.1rem;
}

.safety-pillars {
  display: grid;
  gap: 1.35rem;
}

@media (min-width: 760px) {
  .safety-pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1080px) {
  .safety-pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.safety-pillar {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.safety-pillar__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.safety-pillar__num {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 0.875rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  color: var(--kkoo-accent-text, #945200);
}

.safety-pillar__icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.8rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--kkoo-primary-text, #5C308F);
}

.safety-pillar h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
  line-height: 1.28;
  letter-spacing: -0.02em;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.safety-pillar > p {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 500;
  line-height: 1.6;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.safety-pillar__bullets {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.55rem;
  flex: 1;
}

.safety-pillar__bullets li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.55rem;
  align-items: start;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.55;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.safety-pillar__bullets svg {
  color: #10b981;
  margin-top: 0.2rem;
}

.safety-pillar__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.45rem;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: none;
}

.safety-pillar__link:hover {
  text-decoration: underline;
}

/* Escalation dark band */
.safety-escalation__grid {
  display: grid;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 920px) {
  .safety-escalation__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    gap: 2.75rem;
  }
}

.safety-escalation__policies {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.35rem;
}

.safety-policy-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 180ms ease, border-color 180ms ease;
}

.safety-policy-pill:hover {
  background: rgba(247, 168, 41, 0.22);
  border-color: #f7a829;
  color: #ffffff;
}

.safety-escalation__cards {
  display: grid;
  gap: 0.85rem;
}

.safety-contact-card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.95rem;
  align-items: center;
  padding: 1rem 1.15rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ffffff;
  text-decoration: none;
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
}

.safety-contact-card:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(247, 168, 41, 0.6);
  color: #ffffff;
}

.safety-contact-card__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.8rem;
  background: rgba(247, 168, 41, 0.2);
  color: #f7a829;
}

.safety-contact-card div {
  display: grid;
  gap: 0.1rem;
}

.safety-contact-card small {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: rgba(255, 255, 255, 0.8);
}

.safety-contact-card strong {
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
}

.safety-contact-card span {
  font-size: 0.875rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.84);
}

.safety-escalation__office {
  margin: 0.45rem 0 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
}

:global([data-bs-theme='dark']) .safety-pillar__icon {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 16%, transparent);
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .safety-pillar__link {
  color: var(--lh-accent, #f7a829);
}
</style>
