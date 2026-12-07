<template>
  <MarketingLayout>
    <!-- Editorial Split Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero-shell">
          <div class="lh-ed-hero-grid">
            <div class="lh-ed-hero-copy">
              <p class="lh-ed-kicker">
                <Icon icon="solar:shop-2-bold" width="16" height="16" aria-hidden="true" />
                <span>For Dar es Salaam Shops, Restaurants &amp; Grocers</span>
              </p>
              <h1 class="lh-ed-h1">
                Turn your Instagram &amp; WhatsApp buyers into instant paid orders.
              </h1>
              <p class="lh-ed-lead">
                Get a free <strong>yourshop.kkooapp.co.tz</strong> storefront, counter Point of Sale,
                and built-in Dar es Salaam delivery — with <strong>0% commission</strong> on your
                microsite orders for 90 days.
              </p>
              <div class="lh-ed-actions">
                <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="primary" size="lg" with-well>
                  Launch Your Free Store
                </LhButton>
                <LhButton
                  as="a"
                  :href="merchantWhatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                >
                  Chat on WhatsApp
                </LhButton>
              </div>
              <div class="lh-ed-assurance">
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:shield-check-bold" width="16" height="16" aria-hidden="true" />
                  Selcom Escrow Verified
                </span>
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:wallet-money-bold" width="16" height="16" aria-hidden="true" />
                  M-Pesa · Airtel Money · Mixx by Yas
                </span>
                <a :href="bizSignInUrl" class="merchant-signin-link">
                  Already selling? Sign in
                  <Icon icon="solar:arrow-right-linear" width="14" height="14" aria-hidden="true" />
                </a>
              </div>
            </div>

            <!-- Interactive Live Storefront Preview Card -->
            <div class="lh-ed-preview merchant-preview" aria-label="Live storefront preview">
              <div class="merchant-preview__topbar">
                <div class="merchant-preview__url">
                  <Icon icon="solar:lock-keyhole-bold" width="14" height="14" aria-hidden="true" />
                  <span>{{ activePreset.domain }}</span>
                </div>
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">0% Commission · 90 Days</span>
              </div>

              <div class="merchant-preview__switcher" role="tablist" aria-label="Sample Dar es Salaam storefronts">
                <button
                  v-for="preset in storefrontPresets"
                  :key="preset.id"
                  type="button"
                  role="tab"
                  class="merchant-preview__pill"
                  :class="{ 'is-active': activePresetId === preset.id }"
                  :aria-selected="activePresetId === preset.id"
                  @click="activePresetId = preset.id"
                >
                  {{ preset.label }}
                </button>
              </div>

              <div class="merchant-preview__ticket">
                <div class="merchant-preview__ticket-head">
                  <div>
                    <span class="merchant-preview__ticket-tag">Live Paid Order</span>
                    <strong>{{ activePreset.shopName }}</strong>
                  </div>
                  <span class="merchant-preview__paid-badge">
                    <Icon icon="solar:check-circle-bold" width="14" height="14" aria-hidden="true" />
                    Paid via {{ activePreset.paymentMethod }}
                  </span>
                </div>

                <div class="merchant-preview__line">
                  <span>{{ activePreset.orderItem }}</span>
                  <strong>{{ formatTzs(activePreset.orderTotal) }}</strong>
                </div>
                <div class="merchant-preview__line merchant-preview__line--muted">
                  <span>Microsite Commission (90-day promo)</span>
                  <strong class="merchant-preview__zero">TZS 0</strong>
                </div>
                <div class="merchant-preview__divider" />
                <div class="merchant-preview__line merchant-preview__line--net">
                  <span>Your Net Settlement</span>
                  <strong>{{ formatTzs(activePreset.orderTotal) }}</strong>
                </div>

                <div class="merchant-preview__dispatch">
                  <Icon icon="solar:bolt-circle-bold" width="18" height="18" aria-hidden="true" />
                  <span>{{ activePreset.dispatchNote }}</span>
                </div>
              </div>

              <div class="merchant-preview__badges">
                <span class="lh-ed-badge lh-ed-badge--glass-on-dark">
                  <Icon icon="solar:verified-check-bold" width="13" height="13" aria-hidden="true" />
                  Selcom Escrow Verified
                </span>
                <span class="lh-ed-badge lh-ed-badge--glass-on-dark">
                  <Icon icon="solar:delivery-bold" width="13" height="13" aria-hidden="true" />
                  EV Bike Express + 3 Daily Tricycle Waves
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive TZS Profit & 0%-Commission Calculator -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Transparent Dar es Salaam Economics</p>
          <h2 class="lh-ed-h2">See what you keep every month in TZS.</h2>
          <p class="lh-ed-sub">
            Slide your monthly order volume and average basket size. Share your free
            <strong>yourshop.kkooapp.co.tz</strong> link to pay 0% commission for your first 90 days.
          </p>
        </header>

        <div class="lh-ed-surface-card">
          <div class="lh-ed-calc-grid">
            <div class="merchant-calc__controls">
              <div>
                <p class="merchant-calc__group-label">Order Channel</p>
                <div class="lh-ed-chips" role="radiogroup" aria-label="Select commission channel">
                  <button
                    v-for="ch in channels"
                    :key="ch.id"
                    type="button"
                    role="radio"
                    class="lh-ed-chip"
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

            <div class="merchant-calc__output">
              <div class="merchant-calc__output-eyebrow">
                <span>{{ activeChannel.summary }}</span>
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">{{ activeChannel.rate }}% Fee</span>
              </div>

              <div class="merchant-calc__net">
                <span>Estimated Monthly Net Payout</span>
                <strong>{{ formatTzs(monthlyNetPayout) }}</strong>
                <small>Settled to M-Pesa, Airtel Money, Mixx by Yas, or Bank</small>
              </div>

              <div class="merchant-calc__rows">
                <div class="merchant-calc__row">
                  <span>Monthly Gross Sales (GMV)</span>
                  <strong>{{ formatTzs(monthlyGmv) }}</strong>
                </div>
                <div class="merchant-calc__row">
                  <span>KkooApp Commission ({{ activeChannel.rate }}%)</span>
                  <strong :class="{ 'merchant-calc__zero': monthlyCommission === 0 }">
                    {{ monthlyCommission === 0 ? 'TZS 0' : `- ${formatTzs(monthlyCommission)}` }}
                  </strong>
                </div>
                <div v-if="selectedChannel === 'microsite'" class="merchant-calc__row merchant-calc__row--highlight">
                  <span>90-Day Microsite Savings vs 2% Marketplace</span>
                  <strong>+{{ formatTzs(threeMonthSavings) }} saved</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tabbed Vertical Showcase -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Built for Every Dar Business</p>
          <h2 class="lh-ed-h2">One dashboard for online orders and walk-in sales.</h2>
          <p class="lh-ed-sub">
            Whether you sell fashion in Kariakoo, grill platters in Sinza, or fresh produce in Mikocheni,
            KkooApp adapts to how your team actually works.
          </p>
        </header>

        <div class="lh-ed-tabs" role="tablist" aria-label="Business verticals">
          <button
            v-for="tab in verticalTabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="lh-ed-tab"
            :class="{ 'is-active': activeVertical === tab.id }"
            :aria-selected="activeVertical === tab.id"
            @click="activeVertical = tab.id"
          >
            <Icon :icon="tab.icon" width="18" height="18" aria-hidden="true" />
            <span>{{ tab.label }}</span>
          </button>
        </div>

        <div class="lh-ed-surface-card merchant-vertical-panel">
          <div class="merchant-vertical-panel__main">
            <span class="lh-ed-badge lh-ed-badge--roadmap">{{ currentVertical.badge }}</span>
            <h3 class="merchant-vertical-panel__title">{{ currentVertical.title }}</h3>
            <p class="merchant-vertical-panel__lead">{{ currentVertical.lead }}</p>

            <ul class="merchant-vertical-list" role="list">
              <li v-for="cap in currentVertical.capabilities" :key="cap.title" class="merchant-vertical-list__item">
                <span class="merchant-vertical-list__icon" aria-hidden="true">
                  <Icon :icon="cap.icon" width="20" height="20" />
                </span>
                <div>
                  <strong>{{ cap.title }}</strong>
                  <p>{{ cap.copy }}</p>
                </div>
              </li>
            </ul>
          </div>

          <aside class="merchant-vertical-outcome">
            <p class="merchant-vertical-outcome__kicker">Dar es Salaam Outcome</p>
            <strong class="merchant-vertical-outcome__metric">{{ currentVertical.outcomeMetric }}</strong>
            <p class="merchant-vertical-outcome__copy">{{ currentVertical.outcomeCopy }}</p>
            <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="primary" with-arrow>
              {{ currentVertical.cta }}
            </LhButton>
          </aside>
        </div>
      </div>
    </section>

    <!-- 2-Column Numbered Editorial Rail (01-04) -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Everything Included</p>
          <h2 class="lh-ed-h2">No monthly software fees. Just tools that move stock.</h2>
        </header>

        <ul class="lh-ed-rail" role="list">
          <li v-for="item in editorialPillars" :key="item.num" class="lh-ed-rail__row">
            <span class="lh-ed-rail__num" aria-hidden="true">{{ item.num }}</span>
            <span class="lh-ed-rail__icon" aria-hidden="true">
              <Icon :icon="item.icon" width="22" height="22" />
            </span>
            <div class="lh-ed-rail__copy">
              <h3>{{ item.title }}</h3>
              <p>{{ item.copy }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Dark Purple Proof Band (4 Steps) -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band">
          <header class="lh-ed-head">
            <p class="lh-ed-kicker lh-ed-kicker--on-dark">Go Live Today</p>
            <h2 class="lh-ed-h2">From Instagram DMs to verified Selcom orders in 4 steps.</h2>
            <p class="lh-ed-sub">
              Zero coding, zero website hosting bills, and dedicated merchant onboarding right here in Dar es Salaam.
            </p>
          </header>

          <ul class="lh-dark-band__grid" role="list">
            <li v-for="step in launchSteps" :key="step.num" class="lh-dark-band__item">
              <span class="lh-dark-band__mark" aria-hidden="true">
                <Icon :icon="step.icon" width="24" height="24" />
              </span>
              <div>
                <p class="lh-dark-band__index">Step {{ step.num }}</p>
                <h3>{{ step.title }}</h3>
                <p>{{ step.copy }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Animated Interactive FAQ Accordion -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="merchant-faq-layout">
          <header class="lh-ed-head">
            <p class="lh-ed-kicker">Questions Answered</p>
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
                <span class="lh-ed-faq__chevron" aria-hidden="true">
                  <Icon icon="solar:alt-arrow-down-linear" width="18" height="18" />
                </span>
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

    <!-- Closing CTA Band -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-cta__panel">
          <div>
            <p class="lh-cta__kicker">Start Selling in Dar es Salaam</p>
            <h2 class="lh-cta__title">Claim your free yourshop.kkooapp.co.tz link today.</h2>
            <p class="lh-cta__lead">
              Enjoy 0% commission on your microsite orders for 90 days, counter Point of Sale,
              and instant Selcom Mobile Money payouts.
            </p>
          </div>
          <div class="lh-cta__actions">
            <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="on-dark" size="lg" with-well>
              Start Selling Free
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
              Talk to Merchant Onboarding on WhatsApp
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
import { bizSignInUrl } from '@/config/landing-links'
import { formatTzs } from '@/utils/kkooPricing'

const merchantWhatsappUrl =
  'https://wa.me/255788419991?text=Hi%20KkooApp%2C%20I%20want%20to%20launch%20my%20free%20storefront%20in%20Dar%20es%20Salaam'

const storefrontPresets = [
  {
    id: 'fashion',
    label: 'Retail Shop',
    domain: 'yourshop.kkooapp.co.tz',
    shopName: 'Kariakoo Kicks & Apparel',
    orderItem: '2x Streetwear Sneakers (Size 42)',
    orderTotal: 95000,
    paymentMethod: 'M-Pesa',
    dispatchNote: 'EV Bike Express booked · Sinza pickup in 11 mins',
  },
  {
    id: 'kitchen',
    label: 'Restaurant',
    domain: 'sinzagrill.kkooapp.co.tz',
    shopName: 'Sinza Charcoal Grill',
    orderItem: 'Family Mishkaki Platter + 2 Chips',
    orderTotal: 42000,
    paymentMethod: 'Mixx by Yas',
    dispatchNote: 'Express Rider assigned · Hot delivery to Mikocheni',
  },
  {
    id: 'grocer',
    label: 'Mini-Mart',
    domain: 'mikochenimart.kkooapp.co.tz',
    shopName: 'Mikocheni Fresh Grocer',
    orderItem: 'Weekly Pantry & Produce Basket',
    orderTotal: 68000,
    paymentMethod: 'Airtel Money',
    dispatchNote: '14:00 EAT EV Tricycle Wave · Affordable batched drop',
  },
] as const

type PresetId = (typeof storefrontPresets)[number]['id']
const activePresetId = ref<PresetId>('fashion')
const activePreset = computed(
  () => storefrontPresets.find((p) => p.id === activePresetId.value) ?? storefrontPresets[0],
)

const channels = [
  { id: 'microsite', label: 'Your Microsite Link (0% · 90 days)', rate: 0, summary: 'Direct Instagram & WhatsApp traffic' },
  { id: 'marketplace', label: 'KkooApp Marketplace (2%)', rate: 2, summary: 'New buyers discovering you on KkooApp' },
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
    label: 'Retail & Fashion',
    icon: 'solar:bag-smile-bold',
    badge: 'Instagram & WhatsApp Sellers',
    title: 'Stop typing prices in DMs and chasing unpaid screenshots.',
    lead: 'Put your entire catalog on yourshop.kkooapp.co.tz with live sizes, colors, and instant Selcom Mobile Money checkout.',
    capabilities: [
      {
        icon: 'solar:link-circle-bold',
        title: 'Direct Bio & Status Checkout Links',
        copy: 'Paste one clean link on Instagram, TikTok, or WhatsApp Status so buyers pick variants and pay immediately.',
      },
      {
        icon: 'solar:shield-check-bold',
        title: 'Escrow Builds First-Time Buyer Trust',
        copy: 'New customers across Dar es Salaam pay upfront with confidence because KkooApp verifies delivery before release.',
      },
      {
        icon: 'solar:delivery-bold',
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
    label: 'Restaurants & Kitchens',
    icon: 'solar:cup-hot-bold',
    badge: 'KkooApp Eats & Direct Menus',
    title: 'Take lunch and dinner rush orders without 25% delivery commissions.',
    lead: 'Publish combos, modifiers, and prep times. Accept direct menu orders at 0% microsite commission for 90 days and marketplace orders at 2%.',
    capabilities: [
      {
        icon: 'solar:clock-circle-bold',
        title: 'Live Kitchen Queue & Prep Timers',
        copy: 'Accept orders in one tap and dispatch nearby EV bikes right as the meal comes off the grill.',
      },
      {
        icon: 'solar:tag-price-bold',
        title: 'Combos, Add-Ons & Happy-Hour Promos',
        copy: 'Increase average ticket size with drinks, sides, and repeat-diner loyalty cards.',
      },
      {
        icon: 'solar:smartphone-2-bold',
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
    label: 'Groceries & Mini-marts',
    icon: 'solar:cart-large-2-bold',
    badge: 'Neighborhood Restocks',
    title: 'Deliver heavy household baskets affordably across Dar es Salaam.',
    lead: 'Pair quick counter checkout with scheduled electric tricycle waves built specifically for multi-bag grocery deliveries.',
    capabilities: [
      {
        icon: 'solar:box-bold',
        title: 'Scheduled EV Tricycle Waves',
        copy: 'Ship crates, water packs, and weekly groceries on 10:00, 14:00, and 17:30 EAT routes at lower delivery rates.',
      },
      {
        icon: 'solar:refresh-circle-bold',
        title: '1-Tap Repeat Baskets',
        copy: 'Households reorder staples every week from your microsite without calling or reading lists over the phone.',
      },
      {
        icon: 'solar:chart-square-bold',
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
    label: 'Point of Sale & Stock',
    icon: 'solar:widget-5-bold',
    badge: 'Counter + Online Unified',
    title: 'Run your physical counter, staff shifts, and inventory from one screen.',
    lead: 'Use KkooApp Business on Android, Windows, or Mac to record cash and Mobile Money counter sales alongside your online store.',
    capabilities: [
      {
        icon: 'solar:scanner-bold',
        title: 'Fast Counter Point of Sale & Receipts',
        copy: 'Ring up walk-in customers in seconds with barcode scanning, Mobile Money confirmation, and digital receipts.',
      },
      {
        icon: 'solar:users-group-rounded-bold',
        title: 'Staff Roles & Branch Controls',
        copy: 'Give cashiers and stock clerks scoped permissions while you monitor daily revenue from your phone.',
      },
      {
        icon: 'solar:heart-pulse-bold',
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
    icon: 'solar:global-bold-duotone',
    title: 'Free *.kkooapp.co.tz Storefront',
    copy: 'Claim your branded web address in minutes. Share one link across Instagram bio, TikTok, and WhatsApp Status with 0% commission for 90 days.',
  },
  {
    num: '02',
    icon: 'solar:shield-check-bold-duotone',
    title: 'Instant Selcom Checkout & Escrow',
    copy: 'Accept M-Pesa, Airtel Money, Mixx by Yas, Halopesa, and cards in one flow. Escrow protects both shop and buyer and settles cleanly after delivery.',
  },
  {
    num: '03',
    icon: 'solar:delivery-bold-duotone',
    title: 'Built-in EV Express & Wave Delivery',
    copy: 'No scrambling for bodaboda numbers. Dispatch KkooApp electric bikes for <45-minute express drops or schedule 10:00, 14:00, and 17:30 electric tricycle waves.',
  },
  {
    num: '04',
    icon: 'solar:stars-bold-duotone',
    title: '1-Tap Shop Loyalty Cards & CRM',
    copy: 'Turn one-time buyers into regulars with automatic loyalty points, repeat-buyer history, and clean customer segments built right into KkooApp Business.',
  },
]

const launchSteps = [
  {
    num: '01',
    icon: 'solar:user-plus-rounded-bold-duotone',
    title: 'Sign up in 2 mins',
    copy: 'Create your merchant profile, complete quick Identity Verification, and choose your yourshop.kkooapp.co.tz address.',
  },
  {
    num: '02',
    icon: 'solar:box-minimalistic-bold-duotone',
    title: 'Add products or import menu',
    copy: 'Upload photos and TZS prices from your phone, or send your menu to our WhatsApp onboarding team for fast catalog setup.',
  },
  {
    num: '03',
    icon: 'solar:share-circle-bold-duotone',
    title: 'Share your *.kkooapp.co.tz link',
    copy: 'Drop your store link in Instagram bios, WhatsApp chats, and counter QR stands so customers check out without friction.',
  },
  {
    num: '04',
    icon: 'solar:wallet-money-bold-duotone',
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
.merchant-signin-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 700;
  color: var(--lh-primary, #5c308f);
  text-decoration: none;
}

.merchant-signin-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

html[data-bs-theme='dark'] .merchant-signin-link {
  color: #f8b44b;
}

/* Live Storefront Preview */
.merchant-preview {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.merchant-preview__topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
}

.merchant-preview__url {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(255, 250, 246, 0.1);
  border: 1px solid rgba(255, 250, 246, 0.16);
  font-size: 0.8rem;
  font-weight: 600;
  color: #fffaf6;
}

.merchant-preview__switcher {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.merchant-preview__pill {
  border: 1px solid rgba(255, 250, 246, 0.18);
  background: rgba(255, 250, 246, 0.06);
  color: rgba(255, 250, 246, 0.82);
  border-radius: 999px;
  padding: 0.32rem 0.75rem;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 160ms ease, color 160ms ease, border-color 160ms ease;
}

.merchant-preview__pill.is-active {
  background: #f7a829;
  border-color: #f7a829;
  color: #1f1b24;
  font-weight: 700;
}

.merchant-preview__ticket {
  border-radius: 1rem;
  background: rgba(16, 10, 24, 0.56);
  border: 1px solid rgba(255, 250, 246, 0.14);
  padding: 1.05rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.merchant-preview__ticket-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.merchant-preview__ticket-tag {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f8b44b;
}

.merchant-preview__ticket-head strong {
  font-size: 1rem;
  color: #fffaf6;
}

.merchant-preview__paid-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.2);
  color: #6ee7b7;
  font-size: 0.72rem;
  font-weight: 700;
}

.merchant-preview__line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.86rem;
  color: #fffaf6;
}

.merchant-preview__line--muted {
  color: rgba(255, 250, 246, 0.74);
  font-size: 0.82rem;
}

.merchant-preview__zero {
  color: #6ee7b7;
  font-weight: 800;
}

.merchant-preview__divider {
  height: 1px;
  background: rgba(255, 250, 246, 0.14);
}

.merchant-preview__line--net {
  font-size: 0.96rem;
}

.merchant-preview__line--net strong {
  font-size: 1.12rem;
  font-weight: 800;
  color: #ffd166;
}

.merchant-preview__dispatch {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.75rem;
  border-radius: 0.75rem;
  background: rgba(247, 168, 41, 0.14);
  color: #ffdf8e;
  font-size: 0.78rem;
  font-weight: 600;
}

.merchant-preview__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

/* Calculator */
.merchant-calc__controls {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.merchant-calc__group-label {
  margin: 0 0 0.6rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
}

.merchant-calc__output {
  border-radius: 1.15rem;
  padding: clamp(1.25rem, 2.5vw, 1.65rem);
  background: linear-gradient(160deg, #2a163f 0%, #3b1a5a 55%, #1a1224 100%);
  color: #fffaf6;
  border: 1px solid rgba(255, 250, 246, 0.14);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.15rem;
}

.merchant-calc__output-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.82rem;
  color: rgba(255, 250, 246, 0.8);
}

.merchant-calc__net span {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f8b44b;
}

.merchant-calc__net strong {
  display: block;
  margin-top: 0.3rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #fffaf6;
}

.merchant-calc__net small {
  display: block;
  margin-top: 0.35rem;
  font-size: 0.8rem;
  color: rgba(255, 250, 246, 0.74);
}

.merchant-calc__rows {
  display: grid;
  gap: 0.65rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(255, 250, 246, 0.14);
}

.merchant-calc__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.86rem;
  color: rgba(255, 250, 246, 0.82);
}

.merchant-calc__row strong {
  color: #fffaf6;
  font-weight: 700;
}

.merchant-calc__zero {
  color: #6ee7b7 !important;
}

.merchant-calc__row--highlight {
  padding: 0.55rem 0.75rem;
  border-radius: 0.7rem;
  background: rgba(16, 185, 129, 0.16);
  color: #d1fae5;
}

.merchant-calc__row--highlight strong {
  color: #6ee7b7;
}

/* Tabbed vertical showcase */
.merchant-vertical-panel {
  margin-top: 1.1rem;
  display: grid;
  gap: 1.5rem;
  align-items: start;
}

@media (min-width: 900px) {
  .merchant-vertical-panel {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
    gap: 2.25rem;
  }
}

.merchant-vertical-panel__title {
  margin: 0.85rem 0 0.55rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.3rem, 2.3vw, 1.65rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.16;
  color: var(--lh-text, #1a1a1a);
}

.merchant-vertical-panel__lead {
  margin: 0 0 1.35rem;
  font-size: 0.96rem;
  line-height: 1.6;
  color: var(--lh-text-muted, #3d3d3d);
  max-width: 56ch;
}

.merchant-vertical-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.merchant-vertical-list__item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
}

.merchant-vertical-list__icon {
  display: grid;
  place-items: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 0.7rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 10%, var(--lh-surface, #ffffff));
  color: var(--lh-primary, #5c308f);
  border: 1px solid color-mix(in srgb, var(--lh-primary, #5c308f) 16%, var(--lh-border, rgba(26, 26, 26, 0.08)));
}

html[data-bs-theme='dark'] .merchant-vertical-list__icon {
  background: rgba(201, 160, 232, 0.14);
  color: #e2c8f7;
  border-color: rgba(201, 160, 232, 0.24);
}

.merchant-vertical-list__item strong {
  display: block;
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
  margin-bottom: 0.2rem;
}

.merchant-vertical-list__item p {
  margin: 0;
  font-size: 0.89rem;
  line-height: 1.55;
  color: var(--lh-text-muted, #3d3d3d);
}

.merchant-vertical-outcome {
  padding: 1.4rem;
  border-radius: 1.1rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 6%, var(--lh-bg, #f2f2f2));
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
}

html[data-bs-theme='dark'] .merchant-vertical-outcome {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.12);
}

.merchant-vertical-outcome__kicker {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
}

.merchant-vertical-outcome__metric {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.55rem, 2.6vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--lh-text, #1a1a1a);
}

.merchant-vertical-outcome__copy {
  margin: 0 0 0.45rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--lh-text-muted, #3d3d3d);
}

/* FAQ 2-column layout */
.merchant-faq-layout {
  display: grid;
  gap: 1.75rem;
  align-items: start;
}

@media (min-width: 900px) {
  .merchant-faq-layout {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 3rem;
  }
}
</style>
