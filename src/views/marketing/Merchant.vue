<template>
  <MarketingLayout>
    <!-- 1. Open Editorial Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero lh-ed-hero--split">
          <div class="lh-ed-hero__copy">
            <p class="lh-kicker">For Dar es Salaam Shops, Restaurants &amp; Grocers</p>
            <h1 class="lh-ed-h1">
              0% commission on your yourshop.kkooapp.co.tz store for 90 days.
            </h1>
            <p class="lh-ed-lead">
              Turn Instagram and WhatsApp buyers into instant paid orders. Get a free branded storefront,
              counter Point of Sale, and built-in Dar es Salaam delivery settled directly via Selcom.
            </p>
            <div class="lh-ed-actions">
              <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="primary" size="lg" with-well>
                Launch Free Store
              </LhButton>
              <LhButton
                as="a"
                :href="merchantWhatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                Chat on WhatsApp
              </LhButton>
            </div>
            <p class="lh-ed-meta-line">
              <span>Selcom Escrow Verified</span>
              <span aria-hidden="true">·</span>
              <span>M-Pesa, Airtel Money &amp; Mixx by Yas</span>
              <span aria-hidden="true">·</span>
              <a :href="bizSignInUrl" class="lh-ed-text-link">
                Already selling? Sign in
                <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
              </a>
            </p>
          </div>

          <div class="lh-ed-hero__media">
            <img
              :src="heroImage.src"
              :srcset="heroImage.srcset"
              :sizes="heroImage.sizes"
              :width="heroImage.width"
              :height="heroImage.height"
              alt="Dar es Salaam shop and kitchen fulfilling orders on KkooApp"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Open Hairline Payout Estimator -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Transparent Dar es Salaam Economics</p>
          <h2 class="lh-ed-h2">See what you keep every month in TZS.</h2>
          <p class="lh-ed-sub">
            Slide your monthly order volume and average basket size. Share your free
            <strong>yourshop.kkooapp.co.tz</strong> link to pay 0% commission for your first 90 days.
          </p>
        </header>

        <div class="lh-ed-calc">
          <div class="lh-ed-calc__controls">
            <div>
              <p class="merchant-group-label">Order Channel</p>
              <div class="lh-ed-underline-tabs" role="radiogroup" aria-label="Select commission channel">
                <button
                  v-for="ch in channels"
                  :key="ch.id"
                  type="button"
                  role="radio"
                  class="lh-ed-underline-tab"
                  :class="{ 'is-active': selectedChannel === ch.id }"
                  :aria-checked="selectedChannel === ch.id"
                  @click="selectedChannel = ch.id"
                >
                  {{ ch.label }}
                </button>
              </div>
            </div>

            <div class="lh-ed-slider-group">
              <div class="lh-ed-slider-head">
                <label for="merchant-orders-slider">Monthly Orders</label>
                <strong>{{ monthlyOrders }} orders / mo</strong>
              </div>
              <input
                id="merchant-orders-slider"
                v-model.number="monthlyOrders"
                type="range"
                min="10"
                max="500"
                step="5"
                class="lh-ed-range"
              />
              <div class="lh-ed-slider-bounds">
                <span>10 orders</span>
                <span>250 orders</span>
                <span>500 orders</span>
              </div>
            </div>

            <div class="lh-ed-slider-group">
              <div class="lh-ed-slider-head">
                <label for="merchant-aov-slider">Average Order Value (TZS)</label>
                <strong>{{ formatTzs(avgOrderValue) }}</strong>
              </div>
              <input
                id="merchant-aov-slider"
                v-model.number="avgOrderValue"
                type="range"
                min="10000"
                max="150000"
                step="5000"
                class="lh-ed-range"
              />
              <div class="lh-ed-slider-bounds">
                <span>TZS 10,000</span>
                <span>TZS 75,000</span>
                <span>TZS 150,000</span>
              </div>
            </div>
          </div>

          <div class="lh-ed-calc__result">
            <div>
              <p class="lh-ed-calc__eyebrow">
                Estimated Monthly Net Payout · {{ activeChannel.rate }}% Fee
              </p>
              <p class="lh-ed-calc__total">{{ formatTzs(monthlyNetPayout) }}</p>
              <p class="lh-ed-calc__note">
                {{ activeChannel.summary }} — settled to M-Pesa, Airtel Money, Mixx by Yas, or Bank.
              </p>
            </div>

            <div class="lh-ed-calc__breakdown">
              <div class="lh-ed-calc__row">
                <span>Monthly Gross Sales (GMV)</span>
                <strong>{{ formatTzs(monthlyGmv) }}</strong>
              </div>
              <div class="lh-ed-calc__row">
                <span>KkooApp Commission ({{ activeChannel.rate }}%)</span>
                <strong>{{ monthlyCommission === 0 ? 'TZS 0' : `- ${formatTzs(monthlyCommission)}` }}</strong>
              </div>
              <div
                v-if="selectedChannel === 'microsite'"
                class="lh-ed-calc__row lh-ed-calc__row--accent"
              >
                <span>90-Day Microsite Savings vs 2% Marketplace</span>
                <strong>+{{ formatTzs(threeMonthSavings) }} saved</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Simple Text-Underline Tab Switcher for Verticals -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Built for Every Dar Business</p>
          <h2 class="lh-ed-h2">One dashboard for online orders and walk-in sales.</h2>
          <p class="lh-ed-sub">
            Whether you sell fashion in Kariakoo, grill platters in Sinza, or fresh produce in Mikocheni,
            KkooApp adapts to how your team actually works.
          </p>
        </header>

        <div class="lh-ed-underline-tabs" role="tablist" aria-label="Business verticals">
          <button
            v-for="tab in verticalTabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="lh-ed-underline-tab"
            :class="{ 'is-active': activeVertical === tab.id }"
            :aria-selected="activeVertical === tab.id"
            @click="activeVertical = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="merchant-vertical-body">
          <div class="merchant-vertical-copy">
            <h3 class="merchant-vertical-copy__title">{{ currentVertical.title }}</h3>
            <p class="merchant-vertical-copy__lead">{{ currentVertical.lead }}</p>

            <ul class="merchant-vertical-list" role="list">
              <li v-for="cap in currentVertical.capabilities" :key="cap.title">
                <strong>{{ cap.title }}</strong>
                <p>{{ cap.copy }}</p>
              </li>
            </ul>
          </div>

          <aside class="merchant-vertical-outcome">
            <p class="lh-kicker">Dar es Salaam Outcome</p>
            <p class="merchant-vertical-outcome__metric">{{ currentVertical.outcomeMetric }}</p>
            <p class="merchant-vertical-outcome__copy">{{ currentVertical.outcomeCopy }}</p>
            <div class="merchant-vertical-outcome__cta">
              <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="primary" with-arrow>
                {{ currentVertical.cta }}
              </LhButton>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- 4. Borderless Numbered Hairline Rail (01–04) -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Everything Included</p>
          <h2 class="lh-ed-h2">No monthly software fees. Just tools that move stock.</h2>
        </header>

        <ul class="lh-features__rail" role="list">
          <li v-for="item in editorialPillars" :key="item.num" class="lh-feature-row is-in">
            <span class="lh-feature-row__index" aria-hidden="true">{{ item.num }}</span>
            <span class="lh-feature-row__icon" aria-hidden="true">
              <Icon :icon="item.icon" width="22" height="22" />
            </span>
            <div class="lh-feature-row__copy">
              <h3>{{ item.title }}</h3>
              <p>{{ item.copy }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 5. ONE Dark Purple Architectural Band (4 Onboarding Steps) -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Go Live Today</p>
          <h2 class="lh-ed-h2">From Instagram DMs to verified Selcom orders in 4 steps.</h2>
          <p class="lh-ed-sub">
            Zero coding, zero website hosting bills, and dedicated merchant onboarding right here in Dar es Salaam.
          </p>
        </header>

        <div class="lh-trust__band">
          <ul class="lh-trust__list" role="list">
            <li v-for="step in launchSteps" :key="step.num" class="lh-trust-item">
              <span class="lh-trust-item__mark" aria-hidden="true">
                <Icon :icon="step.icon" width="24" height="24" />
              </span>
              <div class="lh-trust-item__copy">
                <p class="lh-trust-item__label">{{ step.num }}</p>
                <h3>{{ step.title }}</h3>
                <p>{{ step.copy }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 6. Borderless Hairline FAQ List -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="merchant-faq-layout">
          <header class="lh-ed-head">
            <p class="lh-kicker">Questions Answered</p>
            <h2 class="lh-ed-h2">Straight answers before you open your store.</h2>
            <p class="lh-ed-sub">
              Need help migrating a large menu or product catalog? Message our Dar es Salaam merchant desk on WhatsApp.
            </p>
          </header>

          <div class="lh-ed-faq">
            <div
              v-for="(faq, idx) in faqs"
              :key="faq.q"
              class="lh-ed-faq__item"
              :class="{ 'is-open': openFaqIndex === idx }"
            >
              <button
                type="button"
                class="lh-ed-faq__trigger"
                :aria-expanded="openFaqIndex === idx"
                @click="toggleFaq(idx)"
              >
                <span>{{ faq.q }}</span>
                <span class="lh-ed-faq__sign" aria-hidden="true">{{ openFaqIndex === idx ? '−' : '+' }}</span>
              </button>
              <div class="lh-ed-faq__panel">
                <div class="lh-ed-faq__panel-inner">
                  <p>{{ faq.a }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. ONE Closing CTA Band -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-cta__panel">
          <div class="lh-cta__copy">
            <p class="lh-cta__kicker">Start Selling in Dar es Salaam</p>
            <h2 class="lh-cta__title">Claim your free yourshop.kkooapp.co.tz link today.</h2>
            <p class="lh-cta__lead">
              Enjoy 0% commission on your microsite orders for 90 days, counter Point of Sale,
              and instant Selcom Mobile Money payouts.
            </p>
          </div>
          <div class="lh-cta__actions">
            <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="on-dark" size="lg" with-arrow>
              Launch Free Store
            </LhButton>
            <LhButton
              as="a"
              :href="merchantWhatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              class="lh-cta__ghost"
            >
              Chat on WhatsApp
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
import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'
import { houseRoles } from '@/config/landing-house'
import { bizSignInUrl } from '@/config/landing-links'
import { formatTzs } from '@/utils/kkooPricing'

const heroImage = houseRoles.find((r) => r.key === 'sell')!.image

const merchantWhatsappUrl =
  'https://wa.me/255788419991?text=Hi%20KkooApp%2C%20I%20want%20to%20launch%20my%20free%20storefront%20in%20Dar%20es%20Salaam'

const channels = [
  { id: 'microsite', label: 'Your Microsite (0% · 90 days)', rate: 0, summary: 'Direct Instagram & WhatsApp traffic' },
  { id: 'marketplace', label: 'Marketplace (2%)', rate: 2, summary: 'New buyers discovering you on KkooApp' },
  { id: 'elite', label: 'Seller Elite (1%)', rate: 1, summary: 'High-volume verified Dar es Salaam sellers' },
] as const

type ChannelId = (typeof channels)[number]['id']
const selectedChannel = ref<ChannelId>('microsite')
const monthlyOrders = ref(120)
const avgOrderValue = ref(45000)

const activeChannel = computed(
  () => channels.find((c) => c.id === selectedChannel.value) ?? channels[0],
)

const monthlyGmv = computed(() => monthlyOrders.value * avgOrderValue.value)
const monthlyCommission = computed(() => Math.round(monthlyGmv.value * (activeChannel.value.rate / 100)))
const monthlyNetPayout = computed(() => monthlyGmv.value - monthlyCommission.value)
const threeMonthSavings = computed(() => Math.round(monthlyGmv.value * 0.02 * 3))

const verticalTabs = [
  {
    id: 'retail',
    label: 'Retail',
    title: 'Stop typing prices in DMs and chasing unpaid screenshots.',
    lead: 'Put your entire catalog on yourshop.kkooapp.co.tz with live sizes, colors, and instant Selcom Mobile Money checkout.',
    capabilities: [
      {
        title: 'Direct Bio & Status Checkout Links',
        copy: 'Paste one clean link on Instagram, TikTok, or WhatsApp Status so buyers pick variants and pay immediately.',
      },
      {
        title: 'Escrow Builds First-Time Buyer Trust',
        copy: 'New customers across Dar es Salaam pay upfront with confidence because KkooApp verifies delivery before release.',
      },
      {
        title: 'EV Bike Express or 3 Daily Tricycle Waves',
        copy: 'Dispatch urgent orders in under 45 minutes or batch bulky parcels on our 10:00, 14:00, and 17:30 waves.',
      },
    ],
    outcomeMetric: '0% for 90 Days',
    outcomeCopy: 'Keep 100% of every microsite sale while turning social followers into repeat customers.',
    cta: 'Open a Retail Storefront',
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    title: 'Take lunch and dinner rush orders without 25% delivery commissions.',
    lead: 'Publish combos, modifiers, and prep times. Accept direct menu orders at 0% microsite commission for 90 days and marketplace orders at 2%.',
    capabilities: [
      {
        title: 'Live Kitchen Queue & Prep Timers',
        copy: 'Accept orders in one tap and dispatch nearby EV bikes right as the meal comes off the grill.',
      },
      {
        title: 'Combos, Add-Ons & Happy-Hour Promos',
        copy: 'Increase average ticket size with drinks, sides, and repeat-diner loyalty cards.',
      },
      {
        title: 'QR Table & Takeaway Ordering',
        copy: 'Let walk-in diners scan, order, and settle via M-Pesa, Airtel Money, or Mixx by Yas.',
      },
    ],
    outcomeMetric: 'Up to 2% Max',
    outcomeCopy: 'Protect your food margins instead of handing a quarter of every plate to legacy delivery apps.',
    cta: 'List Your Restaurant',
  },
  {
    id: 'groceries',
    label: 'Groceries',
    title: 'Deliver heavy household baskets affordably across Dar es Salaam.',
    lead: 'Pair quick counter checkout with scheduled electric tricycle waves built specifically for multi-bag grocery deliveries.',
    capabilities: [
      {
        title: 'Scheduled EV Tricycle Waves',
        copy: 'Ship crates, water packs, and weekly groceries on 10:00, 14:00, and 17:30 EAT routes at lower delivery rates.',
      },
      {
        title: '1-Tap Repeat Baskets',
        copy: 'Households reorder staples every week from your microsite without calling or reading lists over the phone.',
      },
      {
        title: 'Real-Time Shelf Stock Sync',
        copy: 'Every in-store Point of Sale scan updates your online microsite stock automatically so you never oversell.',
      },
    ],
    outcomeMetric: '3 Daily Waves',
    outcomeCopy: 'Serve high-value family baskets across Kinondoni, Ilala, and Ubungo without owning a delivery van.',
    cta: 'Launch Your Mini-Mart',
  },
  {
    id: 'pos',
    label: 'Point of Sale',
    title: 'Run your physical counter, staff shifts, and inventory from one screen.',
    lead: 'Use KkooApp Business on Android, Windows, or Mac to record cash and Mobile Money counter sales alongside your online store.',
    capabilities: [
      {
        title: 'Fast Counter Point of Sale & Receipts',
        copy: 'Ring up walk-in customers in seconds with barcode scanning, Mobile Money confirmation, and digital receipts.',
      },
      {
        title: 'Staff Roles & Branch Controls',
        copy: 'Give cashiers and stock clerks scoped permissions while you monitor daily revenue from your phone.',
      },
      {
        title: 'Built-In Customer Loyalty & CRM',
        copy: 'Reward walk-in and online shoppers with stamp cards and targeted WhatsApp or SMS promos.',
      },
    ],
    outcomeMetric: '1 Unified Stock',
    outcomeCopy: 'Never manually reconcile notebook sales against Instagram orders again.',
    cta: 'Start with Point of Sale',
  },
] as const

type VerticalId = (typeof verticalTabs)[number]['id']
const activeVertical = ref<VerticalId>('retail')
const currentVertical = computed(
  () => verticalTabs.find((v) => v.id === activeVertical.value) ?? verticalTabs[0],
)

const editorialPillars = [
  {
    num: '01',
    icon: 'solar:global-bold',
    title: 'Free *.kkooapp.co.tz Storefront',
    copy: 'Claim your branded web address in minutes. Share one link across Instagram bio, TikTok, and WhatsApp Status with 0% commission for 90 days.',
  },
  {
    num: '02',
    icon: 'solar:shield-check-bold',
    title: 'Instant Selcom Checkout & Escrow',
    copy: 'Accept M-Pesa, Airtel Money, Mixx by Yas, Halopesa, and cards in one flow. Escrow protects both shop and buyer and settles cleanly after delivery.',
  },
  {
    num: '03',
    icon: 'solar:delivery-bold',
    title: 'Built-in EV Express & Wave Delivery',
    copy: 'No scrambling for bodaboda numbers. Dispatch KkooApp electric bikes for <45-minute express drops or schedule 10:00, 14:00, and 17:30 electric tricycle waves.',
  },
  {
    num: '04',
    icon: 'solar:stars-bold',
    title: '1-Tap Shop Loyalty Cards & CRM',
    copy: 'Turn one-time buyers into regulars with automatic loyalty points, repeat-buyer history, and clean customer segments built right into KkooApp Business.',
  },
]

const launchSteps = [
  {
    num: '01',
    icon: 'solar:user-plus-rounded-bold',
    title: 'Sign up in 2 mins',
    copy: 'Create your merchant profile, complete quick Identity Verification, and choose your yourshop.kkooapp.co.tz address.',
  },
  {
    num: '02',
    icon: 'solar:box-minimalistic-bold',
    title: 'Add products or import menu',
    copy: 'Upload photos and TZS prices from your phone, or send your menu to our WhatsApp onboarding team for fast catalog setup.',
  },
  {
    num: '03',
    icon: 'solar:share-circle-bold',
    title: 'Share your *.kkooapp.co.tz link',
    copy: 'Drop your store link in Instagram bios, WhatsApp chats, and counter QR stands so customers check out without friction.',
  },
  {
    num: '04',
    icon: 'solar:wallet-money-bold',
    title: 'Deliver & settle via Selcom',
    copy: 'Hand the parcel to a KkooApp rider and receive automatic TZS payouts straight to M-Pesa, Airtel Money, Mixx by Yas, or your bank.',
  },
]

const faqs = [
  {
    q: 'How does the 0% commission microsite promo for 90 days work?',
    a: 'When buyers shop directly through your own yourshop.kkooapp.co.tz storefront link, KkooApp waives our platform commission completely for your first 90 days. Orders discovered organically through the main KkooApp Marketplace carry a transparent 2% fee (or 1% on Seller Elite).',
  },
  {
    q: 'How and when do I receive my money?',
    a: 'All online payments run securely through Selcom (M-Pesa, Airtel Money, Mixx by Yas, Halopesa, and Visa/Mastercard). Once delivery is confirmed and the short buyer protection escrow clears, funds settle automatically to your preferred Mobile Money wallet or Tanzanian bank account.',
  },
  {
    q: 'Do I need my own delivery riders?',
    a: 'No. KkooApp handles Dar es Salaam fulfillment for you with two fleet options: owned electric bikes and local partner riders for express delivery under 45 minutes, plus owned electric tricycles running scheduled 10:00, 14:00, and 17:30 EAT waves for larger or budget-friendly orders.',
  },
  {
    q: 'Can I use KkooApp Point of Sale for walk-in shop customers too?',
    a: 'Yes. KkooApp Business includes a free counter Point of Sale that syncs directly with your online microsite inventory. You can record cash, Mobile Money, and card walk-in sales, manage staff permissions, and issue receipts from one place.',
  },
]

const openFaqIndex = ref<number | null>(0)
function toggleFaq(index: number) {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}
</script>

<style scoped>
.merchant-group-label {
  margin: 0 0 0.25rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--lh-text-muted, #4E455C);
}

.merchant-vertical-body {
  display: grid;
  gap: clamp(1.75rem, 4vw, 3rem);
  padding-top: clamp(1.75rem, 3.2vw, 2.5rem);
  padding-bottom: clamp(1.25rem, 2.5vw, 2rem);
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
}

@media (min-width: 900px) {
  .merchant-vertical-body {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
    align-items: start;
  }

  .merchant-vertical-outcome {
    padding-left: clamp(1.75rem, 4vw, 3rem);
    border-left: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  }
}

.merchant-vertical-copy__title {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.3rem, 2.4vw, 1.7rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.22;
  color: var(--lh-text, #1A1423);
}

.merchant-vertical-copy__lead {
  margin: 0.75rem 0 0;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.62;
  color: var(--lh-text-muted, #4E455C);
  max-width: 54ch;
}

.merchant-vertical-list {
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
  border-top: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
}

.merchant-vertical-list li {
  padding: 0.95rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
}

.merchant-vertical-list strong {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--lh-text, #1A1423);
}

.merchant-vertical-list p {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.58;
  color: var(--lh-text-muted, #4E455C);
}

.merchant-vertical-outcome {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
}

.merchant-vertical-outcome__metric {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.85rem, 3.4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: var(--lh-text, #1A1423);
}

.merchant-vertical-outcome__copy {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.6;
  color: var(--lh-text-muted, #4E455C);
}

.merchant-vertical-outcome__cta {
  margin-top: 0.6rem;
}

.merchant-faq-layout {
  display: grid;
  gap: 2rem;
}

@media (min-width: 920px) {
  .merchant-faq-layout {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: clamp(2rem, 4vw, 3.5rem);
    align-items: start;
  }

  .merchant-faq-layout .lh-ed-head {
    margin-bottom: 0;
  }
}
</style>
