<template>
  <MarketingLayout>
    <!-- Editorial Split Hero with Interactive Live Product-Share Preview -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero-shell">
          <div class="lh-ed-hero-grid">
            <div class="lh-ed-hero-copy">
              <p class="lh-ed-kicker">
                <Icon icon="solar:gift-bold" width="16" height="16" aria-hidden="true" />
                <span>KkooApp Share &amp; Earn</span>
              </p>
              <h1 class="lh-ed-h1">
                Share products you love. Get paid in Mobile Money.
              </h1>
              <p class="lh-ed-lead">
                Send any KkooApp product link to WhatsApp, Instagram, or TikTok. When someone buys,
                your commission lands automatically in TZS.
              </p>
              <div class="lh-ed-actions">
                <LhButton as="router-link" :to="{ name: 'buyer.share-earn' }" variant="primary" size="lg" with-well>
                  Open Share &amp; Earn Dashboard
                </LhButton>
                <LhButton as="router-link" :to="{ name: 'buyer.marketplace' }" variant="secondary" size="lg">
                  Browse Trending Products
                </LhButton>
              </div>
              <div class="lh-ed-assurance">
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:wallet-money-bold" width="16" height="16" aria-hidden="true" />
                  M-Pesa · Airtel Money · Mixx by Yas
                </span>
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:verified-check-bold" width="16" height="16" aria-hidden="true" />
                  Zero Upfront Cost · No Minimum Followers
                </span>
              </div>
            </div>

            <!-- Interactive Live Product-Share Card Mockup -->
            <div class="lh-ed-preview share-mockup" aria-label="Interactive product share preview">
              <div class="share-mockup__head">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">
                  Live {{ shareCommissionRate }}% Share Commission
                </span>
                <span class="share-mockup__tag">Tap a product to test</span>
              </div>

              <div class="share-mockup__selector" role="tablist" aria-label="Sample Dar es Salaam products">
                <button
                  v-for="item in sampleProducts"
                  :key="item.slug"
                  type="button"
                  role="tab"
                  class="share-mockup__tab"
                  :class="{ 'is-active': selectedProductSlug === item.slug }"
                  :aria-selected="selectedProductSlug === item.slug"
                  @click="selectSampleProduct(item.slug)"
                >
                  <Icon :icon="item.icon" width="16" height="16" aria-hidden="true" />
                  <span>{{ item.shortLabel }}</span>
                </button>
              </div>

              <div class="share-mockup__product">
                <div class="share-mockup__product-icon" aria-hidden="true">
                  <Icon :icon="activeProduct.icon" width="28" height="28" />
                </div>
                <div class="share-mockup__product-info">
                  <span class="share-mockup__merchant">{{ activeProduct.merchant }}</span>
                  <strong>{{ activeProduct.name }}</strong>
                  <div class="share-mockup__price-row">
                    <span class="share-mockup__price">{{ formatTzs(activeProduct.priceTzs) }}</span>
                    <span class="share-mockup__commission-badge">
                      You earn {{ formatTzs(activeProductCommission) }} / sale
                    </span>
                  </div>
                </div>
              </div>

              <div class="share-mockup__link-box">
                <div class="share-mockup__link-meta">
                  <span>Your unique referral link</span>
                  <small>Works on WhatsApp, Instagram &amp; TikTok</small>
                </div>
                <div class="share-mockup__link-row">
                  <code class="share-mockup__url">{{ sampleShareLink }}</code>
                  <button
                    type="button"
                    class="share-mockup__copy-btn"
                    :class="{ 'is-copied': copiedSample }"
                    @click="copySampleLink"
                  >
                    <Icon
                      :icon="copiedSample ? 'solar:check-circle-bold' : 'solar:copy-bold'"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    />
                    <span>{{ copiedSample ? 'Copied!' : 'Copy Sample Link' }}</span>
                  </button>
                </div>
              </div>

              <div class="share-mockup__channels">
                <span class="lh-ed-badge lh-ed-badge--glass-on-dark">WhatsApp Status</span>
                <span class="lh-ed-badge lh-ed-badge--glass-on-dark">Instagram Bio</span>
                <span class="lh-ed-badge lh-ed-badge--glass-on-dark">TikTok Link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Monthly Creator & Referrer Calculator -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Monthly Earnings Calculator</p>
          <h2 class="lh-ed-h2">See what consistent sharing pays every month.</h2>
          <p class="lh-ed-sub">
            Combine product link commissions, friend &amp; shop referrals, and monthly streak bonuses —
            all paid out in TZS via Mobile Money.
          </p>
        </header>

        <div class="lh-ed-surface-card">
          <div class="lh-ed-calc-grid">
            <div class="share-calc__controls">
              <div class="lh-ed-slider-group">
                <div class="lh-ed-slider-head">
                  <label for="share-orders-slider">Product orders from your links / month</label>
                  <strong>{{ monthlyLinkOrders }} orders</strong>
                </div>
                <input
                  id="share-orders-slider"
                  v-model.number="monthlyLinkOrders"
                  type="range"
                  min="5"
                  max="150"
                  step="5"
                  class="lh-ed-range"
                />
                <div class="lh-ed-slider-bounds">
                  <span>5 orders</span>
                  <span>75 orders</span>
                  <span>150 orders</span>
                </div>
              </div>

              <div class="lh-ed-slider-group">
                <div class="lh-ed-slider-head">
                  <label for="share-price-slider">Average product price (TZS)</label>
                  <strong>{{ formatTzs(avgProductPrice) }}</strong>
                </div>
                <input
                  id="share-price-slider"
                  v-model.number="avgProductPrice"
                  type="range"
                  min="15000"
                  max="150000"
                  step="5000"
                  class="lh-ed-range"
                />
                <div class="lh-ed-slider-bounds">
                  <span>TZS 15,000</span>
                  <span>TZS 80,000</span>
                  <span>TZS 150,000</span>
                </div>
              </div>

              <div class="lh-ed-slider-group">
                <div class="lh-ed-slider-head">
                  <label for="share-friends-slider">Friends invited / month</label>
                  <strong>{{ friendsInvited }} friends</strong>
                </div>
                <input
                  id="share-friends-slider"
                  v-model.number="friendsInvited"
                  type="range"
                  min="0"
                  max="50"
                  step="1"
                  class="lh-ed-range"
                />
                <div class="lh-ed-slider-bounds">
                  <span>0 friends</span>
                  <span>25 friends</span>
                  <span>50 friends</span>
                </div>
              </div>
            </div>

            <div class="share-calc__output">
              <div class="share-calc__output-top">
                <span>Monthly Creator Estimate</span>
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">{{ shareCommissionRate }}% Product Rate</span>
              </div>

              <div class="share-calc__total">
                <span>Estimated Monthly Earnings</span>
                <strong>{{ formatTzs(totalMonthlyEarnings) }}</strong>
                <small>Paid to M-Pesa, Airtel Money, or Mixx by Yas</small>
              </div>

              <div class="share-calc__breakdown">
                <div class="share-calc__row">
                  <span>Product Share Commission ({{ shareCommissionRate }}%)</span>
                  <strong>{{ formatTzs(productShareCommission) }}</strong>
                </div>
                <div class="share-calc__row">
                  <span>Invite Rewards ({{ friendsInvited }} × TZS 2,500)</span>
                  <strong>{{ formatTzs(inviteRewards) }}</strong>
                </div>
                <div class="share-calc__row">
                  <span>Loyalty &amp; Streak Bonus</span>
                  <strong class="share-calc__bonus">+ {{ formatTzs(loyaltyBonus) }}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Single Clean 3-Pillar Editorial Grid -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Three Ways to Earn</p>
          <h2 class="lh-ed-h2">Turn everyday recommendations into real income.</h2>
          <p class="lh-ed-sub">
            Whether you run a WhatsApp group, create TikTok reviews, or simply recommend your favorite
            Dar es Salaam spots to friends, every share counts.
          </p>
        </header>

        <div class="share-pillars-grid">
          <article
            v-for="pillar in earningPillars"
            :key="pillar.num"
            class="lh-ed-surface-card lh-ed-surface-card--interactive share-pillar-card"
          >
            <div class="share-pillar-card__top">
              <span class="share-pillar-card__num">{{ pillar.num }}</span>
              <span class="share-pillar-card__icon" aria-hidden="true">
                <Icon :icon="pillar.icon" width="24" height="24" />
              </span>
            </div>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.copy }}</p>
            <span class="share-pillar-card__meta">{{ pillar.highlight }}</span>
          </article>
        </div>
      </div>
    </section>

    <!-- Dark Purple Transparency Band -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band">
          <header class="lh-ed-head">
            <p class="lh-ed-kicker lh-ed-kicker--on-dark">How Tracking &amp; Payouts Work</p>
            <h2 class="lh-ed-h2">Clear rules, verified tracking, zero hidden fees.</h2>
            <p class="lh-ed-sub">
              Built so students, creators, and everyday shoppers in Tanzania can earn with complete peace of mind.
            </p>
          </header>

          <ul class="lh-dark-band__grid" role="list">
            <li v-for="item in transparencyPoints" :key="item.num" class="lh-dark-band__item">
              <span class="lh-dark-band__mark" aria-hidden="true">
                <Icon :icon="item.icon" width="24" height="24" />
              </span>
              <div>
                <p class="lh-dark-band__index">{{ item.num }}</p>
                <h3>{{ item.title }}</h3>
                <p>{{ item.copy }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Closing CTA Band -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-cta__panel">
          <div>
            <p class="lh-cta__kicker">Ready to Start Sharing?</p>
            <h2 class="lh-cta__title">Create your free KkooApp account and grab your first link.</h2>
            <p class="lh-cta__lead">
              Browse trending Dar es Salaam products, copy your referral link in one tap, and track every shilling live.
            </p>
          </div>
          <div class="lh-cta__actions">
            <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="on-dark" size="lg" with-well>
              Join Free &amp; Start Sharing
            </LhButton>
            <LhButton
              as="router-link"
              :to="{ name: 'buyer.share-earn' }"
              variant="ghost"
              size="lg"
              class="lh-cta__ghost"
            >
              Open Share &amp; Earn Dashboard
            </LhButton>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'
import { useKkooPricing } from '@/composables/useKkooPricing'
import { formatTzs } from '@/utils/kkooPricing'

const { config, load } = useKkooPricing()

onMounted(() => {
  void load()
})

const shareCommissionRate = computed(() => config.value.creator.shareCommissionPercent || 5)

const sampleProducts = [
  {
    slug: 'wireless-earbuds',
    shortLabel: 'Earbuds',
    name: 'Wireless Earbuds Pro',
    merchant: 'Kariakoo Tech Hub · Dar es Salaam',
    priceTzs: 45000,
    icon: 'solar:headphones-round-bold-duotone',
  },
  {
    slug: 'weekend-dinner-combo',
    shortLabel: 'Dinner Combo',
    name: 'Weekend Dinner Combo',
    merchant: 'Sinza Grill House · Dar es Salaam',
    priceTzs: 28000,
    icon: 'solar:cup-hot-bold-duotone',
  },
  {
    slug: 'everyday-sneakers',
    shortLabel: 'Sneakers',
    name: 'Everyday Street Sneakers',
    merchant: 'Mikocheni Kicks · Dar es Salaam',
    priceTzs: 85000,
    icon: 'solar:bag-smile-bold-duotone',
  },
] as const

type SampleSlug = (typeof sampleProducts)[number]['slug']
const selectedProductSlug = ref<SampleSlug>('wireless-earbuds')
const copiedSample = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

const activeProduct = computed(
  () => sampleProducts.find((p) => p.slug === selectedProductSlug.value) ?? sampleProducts[0],
)

const activeProductCommission = computed(() =>
  Math.round(activeProduct.value.priceTzs * (shareCommissionRate.value / 100)),
)

const sampleShareLink = computed(() => `kkooapp.co.tz/p/${activeProduct.value.slug}?ref=you`)

function selectSampleProduct(slug: SampleSlug) {
  selectedProductSlug.value = slug
  copiedSample.value = false
}

async function copySampleLink() {
  const fullUrl = `https://${sampleShareLink.value}`
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(fullUrl)
    }
  } catch {
    // Graceful UI confirmation even if clipboard permission is restricted
  }
  copiedSample.value = true
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedSample.value = false
  }, 2200)
}

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer)
})

const monthlyLinkOrders = ref(30)
const avgProductPrice = ref(45000)
const friendsInvited = ref(10)

const productShareCommission = computed(() =>
  Math.round(monthlyLinkOrders.value * avgProductPrice.value * (shareCommissionRate.value / 100)),
)
const inviteRewards = computed(() => friendsInvited.value * 2500)
const loyaltyBonus = computed(() => {
  if (monthlyLinkOrders.value >= 80) return 35000
  if (monthlyLinkOrders.value >= 40) return 20000
  if (monthlyLinkOrders.value >= 15) return 10000
  return 5000
})
const totalMonthlyEarnings = computed(
  () => productShareCommission.value + inviteRewards.value + loyaltyBonus.value,
)

const earningPillars = [
  {
    num: '01',
    icon: 'solar:share-circle-bold-duotone',
    title: 'Share Product Links',
    copy: 'Tap Share on any marketplace item, restaurant combo, or grocery deal to copy your personal referral link and post it anywhere.',
    highlight: 'Automatic commission on every paid order',
  },
  {
    num: '02',
    icon: 'solar:users-group-rounded-bold-duotone',
    title: 'Invite Friends & Shops',
    copy: 'Share your invite code with friends or Dar es Salaam shop owners. When they complete their first qualified order, your bonus unlocks.',
    highlight: 'TZS 2,500+ milestone invite rewards',
  },
  {
    num: '03',
    icon: 'solar:cup-star-bold-duotone',
    title: 'Earn Streak & Scratch Bonuses',
    copy: 'Stay active week after week to unlock KkooApp loyalty multipliers, XP tiers, and instant digital scratch cards in the app.',
    highlight: 'Extra TZS bonuses for consistent sharers',
  },
]

const transparencyPoints = [
  {
    num: '01',
    icon: 'solar:link-round-angle-bold-duotone',
    title: 'Automatic Link Attribution',
    copy: 'Every click on your ?ref= link is tracked automatically across KkooApp web and mobile checkout without needing promo codes.',
  },
  {
    num: '02',
    icon: 'solar:clock-circle-bold-duotone',
    title: '24-Hour Delivery Escrow Window',
    copy: 'Once the customer receives their item and the 24-hour buyer protection escrow clears with no dispute, your earnings unlock for withdrawal.',
  },
  {
    num: '03',
    icon: 'solar:shield-check-bold-duotone',
    title: 'Zero Upfront Cost',
    copy: 'No stock to buy, no delivery logistics to manage, and no follower threshold. Anyone with a verified KkooApp account can start immediately.',
  },
  {
    num: '04',
    icon: 'solar:wallet-money-bold-duotone',
    title: 'Direct Mobile Money Payouts',
    copy: 'Cash out your cleared balance straight to M-Pesa, Airtel Money, or Mixx by Yas — or spend it instantly at checkout on KkooApp.',
  },
]
</script>

<style scoped>
/* Interactive Product Share Mockup */
.share-mockup {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.share-mockup__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.share-mockup__tag {
  font-size: 0.76rem;
  font-weight: 600;
  color: rgba(255, 250, 246, 0.74);
}

.share-mockup__selector {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
}

.share-mockup__tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.48rem 0.55rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 250, 246, 0.16);
  background: rgba(255, 250, 246, 0.06);
  color: rgba(255, 250, 246, 0.85);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 160ms ease, color 160ms ease, border-color 160ms ease;
}

.share-mockup__tab.is-active {
  background: #f7a829;
  border-color: #f7a829;
  color: #1f1b24;
  font-weight: 700;
}

.share-mockup__product {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.9rem;
  align-items: center;
  padding: 1rem;
  border-radius: 1rem;
  background: rgba(16, 10, 24, 0.54);
  border: 1px solid rgba(255, 250, 246, 0.14);
}

.share-mockup__product-icon {
  display: grid;
  place-items: center;
  width: 3.4rem;
  height: 3.4rem;
  border-radius: 0.95rem;
  background: rgba(247, 168, 41, 0.18);
  color: #ffd166;
  border: 1px solid rgba(247, 168, 41, 0.3);
}

.share-mockup__product-info {
  min-width: 0;
}

.share-mockup__merchant {
  display: block;
  font-size: 0.72rem;
  color: rgba(255, 250, 246, 0.7);
}

.share-mockup__product-info strong {
  display: block;
  margin: 0.15rem 0 0.45rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: #fffaf6;
}

.share-mockup__price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.share-mockup__price {
  font-weight: 700;
  font-size: 0.92rem;
  color: #fffaf6;
}

.share-mockup__commission-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.22);
  border: 1px solid rgba(110, 231, 183, 0.34);
  color: #6ee7b7;
  font-size: 0.74rem;
  font-weight: 700;
}

.share-mockup__link-box {
  padding: 0.9rem;
  border-radius: 0.95rem;
  background: rgba(255, 250, 246, 0.08);
  border: 1px solid rgba(255, 250, 246, 0.14);
  display: grid;
  gap: 0.55rem;
}

.share-mockup__link-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.35rem;
  font-size: 0.75rem;
}

.share-mockup__link-meta span {
  font-weight: 700;
  color: #fffaf6;
}

.share-mockup__link-meta small {
  color: rgba(255, 250, 246, 0.68);
}

.share-mockup__link-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.share-mockup__url {
  flex: 1 1 11rem;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0.5rem 0.7rem;
  border-radius: 0.65rem;
  background: rgba(16, 10, 24, 0.65);
  color: #ffdf8e;
  font-size: 0.78rem;
  font-weight: 600;
}

.share-mockup__copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.5rem 0.85rem;
  border-radius: 0.65rem;
  border: 0;
  background: #fffaf6;
  color: #1f1b24;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 160ms ease, color 160ms ease;
}

.share-mockup__copy-btn:hover {
  background: #ffffff;
}

.share-mockup__copy-btn.is-copied {
  background: #10b981;
  color: #ffffff;
}

.share-mockup__channels {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

/* Calculator */
.share-calc__controls {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.share-calc__output {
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

.share-calc__output-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: rgba(255, 250, 246, 0.85);
}

.share-calc__total span {
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f8b44b;
}

.share-calc__total strong {
  display: block;
  margin-top: 0.25rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #fffaf6;
}

.share-calc__total small {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.8rem;
  color: rgba(255, 250, 246, 0.76);
}

.share-calc__breakdown {
  display: grid;
  gap: 0.65rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(255, 250, 246, 0.14);
}

.share-calc__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.86rem;
  color: rgba(255, 250, 246, 0.8);
}

.share-calc__row strong {
  color: #fffaf6;
  font-weight: 700;
}

.share-calc__bonus {
  color: #6ee7b7 !important;
}

/* 3-Pillar Editorial Grid */
.share-pillars-grid {
  display: grid;
  gap: 1.25rem;
}

@media (min-width: 820px) {
  .share-pillars-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.share-pillar-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.share-pillar-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.35rem;
}

.share-pillar-card__num {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--lh-eyebrow, #3b1a5a);
}

.share-pillar-card__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 10%, var(--lh-surface, #ffffff));
  color: var(--lh-primary, #5c308f);
}

html[data-bs-theme='dark'] .share-pillar-card__icon {
  background: rgba(201, 160, 232, 0.14);
  color: #e2c8f7;
}

.share-pillar-card h3 {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 1.18rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--lh-text, #1a1a1a);
}

.share-pillar-card p {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--lh-text-muted, #3d3d3d);
  flex: 1;
}

.share-pillar-card__meta {
  display: inline-flex;
  align-items: center;
  margin-top: 0.4rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--lh-primary, #5c308f);
}

html[data-bs-theme='dark'] .share-pillar-card__meta {
  color: #f8b44b;
}
</style>
