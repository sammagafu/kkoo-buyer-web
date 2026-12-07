<template>
  <MarketingLayout>
    <!-- 1. Open Editorial Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero lh-ed-hero--split">
          <div class="lh-ed-hero__copy">
            <p class="lh-kicker">KkooApp Share &amp; Earn</p>
            <h1 class="lh-ed-h1">
              Share products you love. Get paid in Mobile Money.
            </h1>
            <p class="lh-ed-lead">
              Send any KkooApp product link to WhatsApp, Instagram, or TikTok. When someone buys,
              your {{ shareCommissionRate }}% commission lands automatically in TZS.
            </p>
            <div class="lh-ed-actions">
              <LhButton as="router-link" :to="{ name: 'buyer.share-earn' }" variant="primary" size="lg" with-well>
                Open Share &amp; Earn Dashboard
              </LhButton>
              <LhButton as="router-link" :to="{ name: 'buyer.marketplace' }" variant="ghost" size="lg">
                Browse Trending Products
              </LhButton>
            </div>
            <p class="lh-ed-meta-line">
              <span>M-Pesa, Airtel Money &amp; Mixx by Yas</span>
              <span aria-hidden="true">·</span>
              <span>Zero upfront cost</span>
              <span aria-hidden="true">·</span>
              <span>No minimum followers</span>
            </p>
          </div>

          <div class="lh-ed-hero__media">
            <img
              :src="heroImage.src"
              :srcset="heroImage.srcset"
              :sizes="heroImage.sizes"
              :width="heroImage.width"
              :height="heroImage.height"
              alt="Shoppers and creators sharing Dar es Salaam products on KkooApp"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Open Hairline-Divided Monthly Earnings Calculator -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Monthly Earnings Calculator</p>
          <h2 class="lh-ed-h2">See what consistent sharing pays every month.</h2>
          <p class="lh-ed-sub">
            Combine product link commissions ({{ shareCommissionRate }}%), friend and shop referrals,
            and monthly streak bonuses — all paid out in TZS via Mobile Money.
          </p>
        </header>

        <div class="lh-ed-calc">
          <div class="lh-ed-calc__controls">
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

          <div class="lh-ed-calc__result">
            <div>
              <p class="lh-ed-calc__eyebrow">
                Estimated Monthly Earnings · {{ shareCommissionRate }}% Product Rate
              </p>
              <p class="lh-ed-calc__total">{{ formatTzs(totalMonthlyEarnings) }}</p>
              <p class="lh-ed-calc__note">
                Paid directly to M-Pesa, Airtel Money, or Mixx by Yas once the 24-hour delivery escrow clears.
              </p>
            </div>

            <div class="lh-ed-calc__breakdown">
              <div class="lh-ed-calc__row">
                <span>Product Share Commission ({{ shareCommissionRate }}%)</span>
                <strong>{{ formatTzs(productShareCommission) }}</strong>
              </div>
              <div class="lh-ed-calc__row">
                <span>Invite Rewards ({{ friendsInvited }} × TZS 2,500)</span>
                <strong>{{ formatTzs(inviteRewards) }}</strong>
              </div>
              <div class="lh-ed-calc__row lh-ed-calc__row--accent">
                <span>Loyalty &amp; Streak Bonus</span>
                <strong>+ {{ formatTzs(loyaltyBonus) }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Borderless Numbered Hairline Rail (01–03) -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Three Ways to Earn</p>
          <h2 class="lh-ed-h2">Turn everyday recommendations into real income.</h2>
          <p class="lh-ed-sub">
            Whether you run a WhatsApp group, create TikTok reviews, or simply recommend your favorite
            Dar es Salaam spots to friends, every share counts.
          </p>
        </header>

        <ul class="lh-features__rail share-rail" role="list">
          <li v-for="pillar in earningPillars" :key="pillar.num" class="lh-feature-row is-in">
            <span class="lh-feature-row__index" aria-hidden="true">{{ pillar.num }}</span>
            <span class="lh-feature-row__icon" aria-hidden="true">
              <Icon :icon="pillar.icon" width="22" height="22" />
            </span>
            <div class="lh-feature-row__copy">
              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.copy }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. ONE Dark Purple Architectural Band: Payout Transparency -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">How Tracking &amp; Payouts Work</p>
          <h2 class="lh-ed-h2">Clear rules, verified tracking, zero hidden fees.</h2>
          <p class="lh-ed-sub">
            Built so students, creators, and everyday shoppers in Tanzania can earn with complete peace of mind.
          </p>
        </header>

        <div class="lh-trust__band">
          <ul class="lh-trust__list" role="list">
            <li v-for="item in transparencyPoints" :key="item.num" class="lh-trust-item">
              <span class="lh-trust-item__mark" aria-hidden="true">
                <Icon :icon="item.icon" width="24" height="24" />
              </span>
              <div class="lh-trust-item__copy">
                <p class="lh-trust-item__label">{{ item.num }}</p>
                <h3>{{ item.title }}</h3>
                <p>{{ item.copy }}</p>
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
            <p class="lh-cta__kicker">Ready to Start Sharing?</p>
            <h2 class="lh-cta__title">Create your free KkooApp account and grab your first link.</h2>
            <p class="lh-cta__lead">
              Browse trending Dar es Salaam products, copy your referral link in one tap, and track every shilling live.
            </p>
          </div>
          <div class="lh-cta__actions">
            <LhButton as="router-link" :to="{ name: 'auth.sign-up' }" variant="on-dark" size="lg" with-arrow>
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
import { computed, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'
import { houseRoles } from '@/config/landing-house'
import { useKkooPricing } from '@/composables/useKkooPricing'
import { formatTzs } from '@/utils/kkooPricing'

const heroImage = houseRoles.find((r) => r.key === 'earn')!.image

const { config, load } = useKkooPricing()

onMounted(() => {
  void load()
})

const shareCommissionRate = computed(() => config.value.creator.shareCommissionPercent || 5)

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
    icon: 'solar:share-circle-bold',
    title: 'Share Product Links',
    copy: 'Tap Share on any marketplace item, restaurant combo, or grocery deal to copy your personal referral link and post it anywhere — earning automatic commission on every paid order.',
  },
  {
    num: '02',
    icon: 'solar:users-group-rounded-bold',
    title: 'Invite Friends & Shops',
    copy: 'Share your invite code with friends or Dar es Salaam shop owners. When they complete their first qualified order, your TZS 2,500+ milestone reward unlocks.',
  },
  {
    num: '03',
    icon: 'solar:cup-star-bold',
    title: 'Streak & Scratch Bonuses',
    copy: 'Stay active week after week to unlock KkooApp loyalty multipliers, XP tiers, and instant digital scratch cards right inside the app.',
  },
]

const transparencyPoints = [
  {
    num: '01',
    icon: 'solar:link-round-angle-bold',
    title: 'Automatic Link Attribution',
    copy: 'Every click on your ?ref= link is tracked automatically across KkooApp web and mobile checkout without needing promo codes.',
  },
  {
    num: '02',
    icon: 'solar:clock-circle-bold',
    title: '24-Hour Delivery Escrow Window',
    copy: 'Once the customer receives their item and the 24-hour buyer protection escrow clears with no dispute, your earnings unlock for withdrawal.',
  },
  {
    num: '03',
    icon: 'solar:shield-check-bold',
    title: 'Zero Upfront Cost',
    copy: 'No stock to buy, no delivery logistics to manage, and no follower threshold. Anyone with a verified KkooApp account can start immediately.',
  },
  {
    num: '04',
    icon: 'solar:wallet-money-bold',
    title: 'Direct Mobile Money Payouts',
    copy: 'Cash out your cleared balance straight to M-Pesa, Airtel Money, or Mixx by Yas — or spend it instantly at checkout on KkooApp.',
  },
]
</script>

<style scoped>
/* Keep 3-item rail crisp in single column on mobile and clean 3-column on wide screens */
@media (min-width: 960px) {
  .share-rail {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 2.25rem;
  }

  .share-rail .lh-feature-row:nth-child(3) {
    border-top-color: var(--lh-border-strong);
  }
}
</style>
