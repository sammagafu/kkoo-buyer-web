<template>
  <MarketingLayout>
    <!-- Hero + Role Switcher -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="sa-head">
          <p class="lh-ed-kicker">
            <Icon :icon="activeConfig.icon" width="16" height="16" aria-hidden="true" />
            <span>Help Center · {{ activeConfig.badge }}</span>
          </p>
          <h1 class="lh-ed-h1">{{ activeConfig.title }}</h1>
          <p class="lh-ed-lead">{{ activeConfig.lead }}</p>

          <nav class="lh-ed-chips sa-switcher" aria-label="Switch help audience">
            <RouterLink
              v-for="tab in audienceTabs"
              :key="tab.key"
              :to="{ name: tab.routeName }"
              class="lh-ed-chip sa-switcher__link"
              :class="{ 'is-active': audience === tab.key }"
            >
              {{ tab.label }}
            </RouterLink>
          </nav>
        </div>
      </div>
    </section>

    <!-- Expanded Dar-Specific FAQs -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <ol class="sa-faq-list">
          <li
            v-for="(item, index) in activeConfig.faqs"
            :key="item.q"
            class="lh-ed-surface-card sa-faq-card"
          >
            <span class="sa-faq-card__num" aria-hidden="true">0{{ index + 1 }}</span>
            <div class="sa-faq-card__body">
              <h2>{{ item.q }}</h2>
              <p>{{ item.a }}</p>
              <div v-if="item.links && item.links.length > 0" class="sa-faq-card__links">
                <RouterLink
                  v-for="link in item.links"
                  :key="link.to"
                  :to="link.to"
                  class="sa-policy-link"
                >
                  {{ link.label }}
                  <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
                </RouterLink>
              </div>
            </div>
          </li>
        </ol>

        <!-- Action Bar -->
        <div class="lh-dark-band sa-cta-band">
          <div class="sa-cta-band__copy">
            <p class="lh-ed-kicker lh-ed-kicker--on-dark">Still need help?</p>
            <h2 class="lh-ed-h2">{{ activeConfig.ctaHeading }}</h2>
            <p class="lh-ed-sub">
              Our Dar es Salaam desk is available {{ companyLegal.supportHours }} on WhatsApp
              ({{ companyLegal.supportPhoneDisplay }}) or via tracked Help Center tickets.
            </p>
          </div>
          <div class="sa-cta-band__actions">
            <LhButton as="router-link" :to="activeConfig.ctaTo" variant="on-dark" size="lg" with-well>
              {{ activeConfig.ctaLabel }}
            </LhButton>
            <LhButton as="router-link" :to="{ name: 'pages.support' }" variant="secondary" size="lg">
              All Support &amp; Tickets
            </LhButton>
            <LhButton as="router-link" :to="{ name: 'pages.community' }" variant="ghost" size="lg" class="sa-ghost-on-dark">
              Community Board
            </LhButton>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, type RouteLocationRaw } from 'vue-router'
import { Icon } from '@iconify/vue'
import { companyLegal } from '@/config/company-trust'
import { buyerRoutes } from '@/config/landing-links'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'

type AudienceKey = 'buyers' | 'sellers' | 'riders' | 'restaurants'

interface FaqItem {
  q: string
  a: string
  links?: ReadonlyArray<{ to: string; label: string }>
}

interface AudienceConfig {
  badge: string
  icon: string
  title: string
  lead: string
  ctaHeading: string
  ctaLabel: string
  ctaTo: RouteLocationRaw
  faqs: ReadonlyArray<FaqItem>
}

const route = useRoute()

const audienceTabs: ReadonlyArray<{ key: AudienceKey; routeName: string; label: string }> = [
  { key: 'buyers', routeName: 'pages.support-buyers', label: 'Buyers' },
  { key: 'sellers', routeName: 'pages.support-sellers', label: 'Sellers' },
  { key: 'riders', routeName: 'pages.support-riders', label: 'Riders & Drivers' },
  { key: 'restaurants', routeName: 'pages.support-restaurants', label: 'Restaurants' },
]

const audience = computed<AudienceKey>(() => {
  const name = String(route.name || '')
  if (name.includes('sellers')) return 'sellers'
  if (name.includes('riders')) return 'riders'
  if (name.includes('restaurants')) return 'restaurants'
  return 'buyers'
})

const audienceConfigs: Record<AudienceKey, AudienceConfig> = {
  buyers: {
    badge: 'Buyers · Dar es Salaam',
    icon: 'solar:bag-smile-bold',
    title: 'Buyer Help & FAQs',
    lead: 'Answers on Selcom escrow, 24-hour refunds, EV bike & tricycle waves, 10% off online rides, and account deletion in Dar es Salaam.',
    ctaHeading: 'Ready to shop Dar with zero scam risk?',
    ctaLabel: 'Browse Marketplace',
    ctaTo: buyerRoutes.marketplace,
    faqs: [
      {
        q: 'How does Selcom escrow and the 24-hour money-back guarantee protect my order?',
        a: 'When you pay online via M-Pesa, Airtel Money, Mixx by Yas, or card through Selcom, your TZS payment is protected until delivery is confirmed. If an item arrives wrong, damaged, or missing, report it in Order History within 24 hours of delivery so our team can verify and refund you.',
        links: [
          { to: '/refund-policy', label: 'Read Refund Policy' },
          { to: '/safety', label: 'See Safety Pillars' },
        ],
      },
      {
        q: 'How do I get 10% off Bodaboda, Bajaj, and Car rides in Dar es Salaam?',
        a: 'Choose online payment via Selcom Mobile Money when booking your Bodaboda, Bajaj, or Car trip. The 10% cashless discount is calculated automatically on your TZS fare before you confirm pickup.',
      },
      {
        q: 'When should I pick EV Bike Express vs. Scheduled EV Tricycle Waves?',
        a: 'Pick EV Bike Express when you want urgent shopping, parcels, or meals delivered across covered Dar es Salaam wards in under 45 minutes. Pick EV Tricycle Waves (departing daily at 10:00, 14:00, and 17:30 EAT) for lower-cost delivery on weekly groceries, Kariakoo wholesale boxes, and larger items.',
        links: [{ to: '/coverage', label: 'Check Dar es Salaam zones' }],
      },
      {
        q: 'How do PIN/OTP and photo proof of delivery work?',
        a: 'Your rider asks for your delivery PIN/OTP at handoff or records timestamped photo proof. This prevents false delivery claims and speeds up any dispute review.',
        links: [{ to: '/safety', label: 'Learn how handoffs work' }],
      },
      {
        q: 'Which Mobile Money networks work on KkooApp?',
        a: 'You can pay in TZS using M-Pesa, Airtel Money, Mixx by Yas, and Visa/Mastercard via Selcom, plus redeem KkooApp Points or Gift Vouchers at checkout.',
      },
      {
        q: 'How do Share & Earn commissions and loyalty points work?',
        a: 'Share your invite link or any product link on WhatsApp. When friends place qualifying orders, you earn Mobile Money commissions and up to 1% back in KkooApp Points redeemable for up to 25% off future orders.',
        links: [{ to: '/share-earn', label: 'Explore Share & Earn' }],
      },
      {
        q: 'How do I permanently delete my KkooApp account or request partial data deletion?',
        a: 'Signed-in users can delete their account instantly under Settings → Delete Account, or submit a full permanent deletion / partial data deletion request online and receive a CS- tracking reference.',
        links: [
          { to: '/data-deletion', label: 'Open Data Deletion page' },
          { to: '/privacy-policy', label: 'Read Privacy Policy' },
        ],
      },
    ],
  },
  sellers: {
    badge: 'Sellers & Shops · Dar es Salaam',
    icon: 'solar:shop-2-bold',
    title: 'Seller Help & FAQs',
    lead: 'Launch your free yourshop.kkooapp.co.tz storefront with 0% microsite commission for 90 days, synced counter Point of Sale, and Selcom TZS payouts.',
    ctaHeading: 'Launch your free Dar es Salaam storefront today.',
    ctaLabel: 'Open Merchant Onboarding',
    ctaTo: buyerRoutes.merchant,
    faqs: [
      {
        q: 'How does the free storefront and 0% commission for 90 days work?',
        a: 'Every verified seller gets a branded yourshop.kkooapp.co.tz microsite at zero monthly subscription fee. Orders placed through your direct microsite link carry 0% platform commission for your first 90 days so you can migrate Instagram and WhatsApp buyers cleanly.',
        links: [{ to: '/merchant', label: 'See Merchant Benefits' }],
      },
      {
        q: 'How does KkooApp Point of Sale stay synced with my online catalog?',
        a: 'Ring up walk-in counter customers in Kariakoo, Sinza, or Mwenge on phone, tablet, or desktop. Every Point of Sale sale updates your online stock immediately so you never accidentally oversell an out-of-stock item.',
      },
      {
        q: 'What documents do I need for Seller Identity Verification?',
        a: 'Complete Identity Verification with your National ID (NIDA), business phone number, shop location in Dar es Salaam, and TIN / business license details where applicable. Verified shops unlock full storefront and settlement features.',
      },
      {
        q: 'How are orders picked up and delivered to my buyers?',
        a: 'Mark orders ready in KkooApp Business to dispatch an owned EV express bike (<45 min), schedule bulk or Kariakoo boxes on our 10:00 / 14:00 / 17:30 EAT EV tricycle waves, or offer counter self-pickup.',
        links: [{ to: '/coverage', label: 'View Dar EV delivery zones' }],
      },
      {
        q: 'When and how do TZS payouts settle to my account?',
        a: 'Once delivery PIN/OTP is confirmed and the 24-hour buyer protection window clears, net earnings settle on schedule to your registered M-Pesa, Airtel Money, Mixx by Yas, or Tanzanian bank account with downloadable statements.',
        links: [{ to: '/refund-policy', label: 'Review Refund & Dispute rules' }],
      },
      {
        q: 'Can my shop staff access Point of Sale without seeing full owner finances?',
        a: 'Yes. KkooApp Business includes role-based staff permissions so cashiers and stock clerks can ring up sales and pack orders while payout controls remain locked to the shop owner.',
      },
      {
        q: 'What happens if a buyer opens a 24-hour delivery dispute?',
        a: 'Our dispute desk checks your packing confirmation, rider pickup record, delivery PIN/OTP, and photo proof before issuing any decision under our Terms of Use and Refund Policy.',
        links: [
          { to: '/safety', label: 'See Seller Safety & Governance' },
          { to: '/support#support-ticket', label: 'Open a Seller Ticket' },
        ],
      },
    ],
  },
  riders: {
    badge: 'Riders & Drivers · Dar es Salaam',
    icon: 'solar:scooter-bold',
    title: 'Rider & Driver Help',
    lead: 'Drive your own Bodaboda, Bajaj, or Car — or join our owned electric bike & tricycle fleet across Dar es Salaam with clear TZS payouts.',
    ctaHeading: 'Ready to ride and earn across Dar es Salaam?',
    ctaLabel: 'Apply as a Rider',
    ctaTo: buyerRoutes.courier,
    faqs: [
      {
        q: 'Can I deliver with KkooApp if I do not own a motorbike or vehicle?',
        a: 'Yes. Alongside independent Bodaboda, Bajaj, and Car owners, KkooApp operates an owned fleet of electric bikes (EV Express) and electric tricycles (EV Waves) in Dar es Salaam that qualified riders can apply to join.',
        links: [{ to: '/courier', label: 'Explore EV Fleet & Earnings' }],
      },
      {
        q: 'What is required to pass Rider Identity Verification?',
        a: 'Submit your National ID (NIDA), a valid Tanzanian driving license matching your vehicle class, a clear live selfie, and registration/insurance documents if operating your own Bodaboda, Bajaj, or Car.',
      },
      {
        q: 'How do EV Tricycle Wave shifts (10:00, 14:00, 17:30 EAT) work?',
        a: 'Scheduled wave riders pick up batched neighborhood and Kariakoo parcels along an optimized route three times daily, delivering steady multi-drop earnings with less idle waiting.',
        links: [{ to: '/coverage', label: 'See Dar es Salaam wave zones' }],
      },
      {
        q: 'When and how do riders receive TZS payouts?',
        a: 'Completed deliveries and passenger rides credit directly to your KkooApp Riders ledger and pay out on schedule to M-Pesa, Airtel Money, or Mixx by Yas with zero hidden deductions.',
      },
      {
        q: 'How does the 10% Selcom Mobile Money ride discount affect my earnings?',
        a: 'Cashless riders save time on change and disputes while KkooApp tracks every fare transparently in your earnings summary — no cash-handling headaches.',
      },
      {
        q: 'What safety tools protect me on the road?',
        a: 'Every trip includes live GPS, verified pickup/drop-off PINs, in-app 112 Emergency SOS, and the right to cancel an unsafe stop and alert our Dar es Salaam safety desk immediately.',
        links: [
          { to: '/safety', label: 'Read Rider Safety Standards' },
          { to: '/child-safety', label: 'Child Safety Standards' },
        ],
      },
    ],
  },
  restaurants: {
    badge: 'Restaurants & Kitchens · Dar es Salaam',
    icon: 'solar:chef-hat-bold',
    title: 'Restaurant Partner Help',
    lead: 'Bring your Dar es Salaam kitchen online with a free menu microsite, 0% microsite commission for 90 days, synced Point of Sale, and hot EV delivery.',
    ctaHeading: 'List your restaurant or kitchen on KkooApp.',
    ctaLabel: 'Register Your Restaurant',
    ctaTo: buyerRoutes.merchant,
    faqs: [
      {
        q: 'How do I onboard my restaurant, cafe, or home kitchen onto KkooApp?',
        a: 'Apply through Merchant Onboarding, select Restaurant / Kitchen as your business type, finish Identity Verification, upload your menu items with TZS prices and prep times, and switch online.',
        links: [{ to: '/merchant', label: 'Go to Merchant Onboarding' }],
      },
      {
        q: 'Do restaurants get a free microsite and 0% commission on direct orders for 90 days?',
        a: 'Yes. Share your branded yourkitchen.kkooapp.co.tz link on Instagram, TikTok, and WhatsApp statuses — direct microsite orders carry 0% platform commission for your first 90 days.',
      },
      {
        q: 'Can we run both hot delivery and customer counter pickup?',
        a: 'Yes. Configure delivery radius, self-pickup, live kitchen hours, and item availability (sold-out toggles) directly in KkooApp Business or counter Point of Sale.',
      },
      {
        q: 'How does KkooApp keep meals hot during Dar es Salaam traffic?',
        a: 'Dispatch times rider arrival to your kitchen prep estimate and prioritizes nearby EV express bikes and verified couriers equipped for food handoffs.',
        links: [{ to: '/coverage', label: 'Check Dar es Salaam Express wards' }],
      },
      {
        q: 'How are menu changes, add-ons, and combo meals handled?',
        a: 'Update prices in TZS, add spice levels, sides, drinks, or daily specials anytime from KkooApp Business — updates go live immediately across your microsite and KkooApp Eats.',
      },
      {
        q: 'When do restaurant payouts settle, and how are refunds handled?',
        a: 'Verified TZS earnings settle on schedule to your Mobile Money or Tanzanian bank account. Missing or damaged meal disputes are reviewed fairly with order logs and delivery photo proof.',
        links: [
          { to: '/refund-policy', label: 'Read Refund Policy' },
          { to: '/partners/register', label: 'Partner API for Chains' },
        ],
      },
    ],
  },
}

const activeConfig = computed(() => audienceConfigs[audience.value])
</script>

<style scoped>
.sa-head {
  max-width: 46rem;
}

.sa-switcher {
  margin-top: 1.4rem;
}

.sa-switcher__link {
  text-decoration: none;
}

.sa-faq-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.2rem;
}

.sa-faq-card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1.15rem;
  align-items: start;
}

.sa-faq-card__num {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 0.9375rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: var(--kkoo-accent-text, #945200);
  padding-top: 0.15rem;
}

.sa-faq-card__body {
  display: grid;
  gap: 0.6rem;
}

.sa-faq-card__body h2 {
  margin: 0;
  font-size: clamp(1.08rem, 1.8vw, 1.22rem);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.sa-faq-card__body p {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 500;
  line-height: 1.65;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.sa-faq-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem 1.2rem;
  margin-top: 0.3rem;
}

.sa-policy-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: none;
}

.sa-policy-link:hover {
  text-decoration: underline;
}

.sa-cta-band {
  margin-top: clamp(2rem, 4vw, 3rem);
  display: grid;
  gap: 1.5rem;
  align-items: center;
}

@media (min-width: 860px) {
  .sa-cta-band {
    grid-template-columns: minmax(0, 1.15fr) auto;
  }
}

.sa-cta-band__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
}

.sa-cta-band :deep(.sa-ghost-on-dark.lh-btn--ghost) {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.08);
}

:global([data-bs-theme='dark']) .sa-policy-link {
  color: var(--lh-accent, #f7a829);
}
</style>
