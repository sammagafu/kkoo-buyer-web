<template>
  <div class="business-microsite" :class="{ 'microsite--dark': micrositeTheme === 'dark' }" :style="micrositeStyle">
    <!-- Loading -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading…</span></div>
      <p class="mt-2 text-muted small">Loading store…</p>
    </div>

    <!-- Error / not found -->
    <div v-else-if="error || !payload" class="container py-5 text-center">
      <h1 class="h4 mb-2">Store not available</h1>
      <p class="text-muted small">{{ error || 'This store link may be invalid or the store is not set up yet.' }}</p>
    </div>

    <!-- Storefront -->
    <template v-else>
      <header class="microsite-header">
        <div class="microsite-header__mesh" aria-hidden="true" />
        <div class="container microsite-header__inner">
          <div class="microsite-header__brand">
            <div class="store-logo-slot" :title="store.business_name || 'Store'">
              <img
                v-if="storeLogoUrl && !logoError"
                :src="resolveLogo(storeLogoUrl)"
                :alt="`${store.business_name || 'Store'} logo`"
                class="store-logo"
                @error="logoError = true"
              />
              <div v-else class="store-logo-fallback" aria-hidden="true">
                {{ storeInitials }}
              </div>
            </div>
            <div class="microsite-header__copy">
              <p class="microsite-header__kicker">{{ storefrontTypeLabel }}</p>
              <div class="microsite-header__title-row">
                <h1 class="microsite-header__title">{{ store.business_name || 'Store' }}</h1>
                <span v-if="isVerified" class="verified-badge" title="Verified KKOO partner">
                  <Icon icon="solar:verified-check-bold" class="verified-badge-icon" />
                  <span class="verified-badge-text">Verified</span>
                </span>
              </div>
              <p v-if="welcomeMessage" class="microsite-welcome mb-1">{{ welcomeMessage }}</p>
              <p v-if="storeBio" class="microsite-bio mb-0">{{ storeBio }}</p>
              <div
                v-if="personalMessageHtml"
                class="microsite-personal mb-2"
                v-html="personalMessageHtml"
              />
              <div class="microsite-header__cta-row">
                <a v-if="allMenuItems.length" href="#store-menu" class="microsite-order-cta">
                  {{ catalogCta }}
                </a>
                <a
                  v-if="store.contact_phone"
                  :href="`tel:${store.contact_phone}`"
                  class="microsite-order-cta microsite-order-cta--ghost"
                >
                  Call
                </a>
              </div>
            </div>
          </div>
          <button
            type="button"
            class="microsite-theme-toggle"
            :title="micrositeTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            aria-label="Toggle light or dark mode"
            @click="toggleMicrositeTheme"
          >
            <Icon v-if="micrositeTheme === 'light'" icon="solar:moon-bold" class="microsite-theme-icon" />
            <Icon v-else icon="solar:sun-bold" class="microsite-theme-icon" />
          </button>
        </div>
      </header>

      <div class="container py-3">
        <!-- Shop Loyalty Stamp Banner -->
        <section
          v-if="loyaltyProgram"
          class="microsite-loyalty-banner mb-4"
          aria-label="Shop loyalty stamp program"
        >
          <div class="microsite-loyalty-banner__top">
            <div>
              <p class="microsite-loyalty-banner__eyebrow mb-1">Shop Loyalty Rewards</p>
              <h2 class="microsite-loyalty-banner__title mb-1">{{ loyaltyProgram.name }}</h2>
              <p v-if="loyaltyRewardDescription" class="microsite-loyalty-banner__reward mb-0">
                {{ loyaltyRewardDescription }}
              </p>
            </div>
            <span class="microsite-loyalty-banner__pill">
              {{ loyaltyProgressLabel }}
            </span>
          </div>
          <div
            v-if="loyaltyStampDots.length"
            class="microsite-loyalty-banner__dots"
            :aria-label="loyaltyProgressLabel"
          >
            <span
              v-for="dot in loyaltyStampDots"
              :key="dot.index"
              class="microsite-loyalty-banner__dot"
              :class="{ 'is-filled': dot.filled }"
              aria-hidden="true"
            >
              {{ dot.filled ? '●' : '○' }}
            </span>
          </div>
          <p v-if="loyaltyProgram.card_tagline" class="microsite-loyalty-banner__tagline mb-0">
            {{ loyaltyProgram.card_tagline }}
          </p>
        </section>

        <nav v-if="hasContactLinks" class="microsite-contact" aria-label="Store contact">
          <a v-if="store.contact_phone" :href="`tel:${store.contact_phone}`" class="microsite-contact__pill">
            {{ store.contact_phone }}
          </a>
          <a v-if="store.contact_email" :href="`mailto:${store.contact_email}`" class="microsite-contact__pill">
            Email
          </a>
          <a v-if="storeAddress" :href="addressMapLink" target="_blank" rel="noopener noreferrer" class="microsite-contact__pill">
            {{ storeAddress }}
          </a>
          <a
            v-for="s in socialLinks"
            :key="s.name"
            :href="s.url"
            target="_blank"
            rel="noopener noreferrer"
            class="microsite-contact__pill"
          >
            {{ s.name }}
          </a>
        </nav>

        <!-- Promo codes & referral -->
        <section v-if="promocodes.length || referralCode" class="microsite-offers mb-4">
          <div v-if="promocodes.length" class="microsite-offers-block">
            <h2 class="microsite-offers-title">Promo codes</h2>
            <p class="microsite-offers-hint small mb-2">Apply at checkout when ordering from this store.</p>
            <div class="d-flex flex-wrap gap-2">
              <div v-for="(promo, i) in promocodes" :key="`${promo.code ?? promo.name ?? i}`" class="promo-chip">
                <span class="promo-chip-code">{{ promoLabel(promo) }}</span>
                <span v-if="promoDiscountLabel(promo)" class="promo-chip-detail">{{ promoDiscountLabel(promo) }}</span>
                <button
                  v-if="promo.code"
                  type="button"
                  class="promo-chip-copy"
                  title="Copy code"
                  @click="copyText(promo.code!)"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
          <div v-if="referralCode" class="microsite-offers-block" :class="{ 'mt-3': promocodes.length }">
            <h2 class="microsite-offers-title">Referral code</h2>
            <p class="microsite-offers-hint small mb-2">Share this code with friends when they join KKOO.</p>
            <div class="referral-chip">
              <span class="referral-chip-code">{{ referralCode }}</span>
              <button type="button" class="promo-chip-copy" @click="copyText(referralCode)">Copy</button>
            </div>
            <p v-if="copyMessage" class="text-success small mt-2 mb-0">{{ copyMessage }}</p>
          </div>
        </section>

        <!-- Menu / products with category filters (restaurant & grocery) -->
        <section v-if="allMenuItems.length" id="store-menu" class="menu-section mb-5">
          <div class="menu-section-header mb-4">
            <p class="menu-breadcrumb mb-1">{{ storefrontTypeLabel }} · {{ store.business_name || 'Store' }}</p>
            <h2 class="menu-section-title mb-2">
              {{ catalogTitle }}
            </h2>
            <p class="menu-section-desc small mb-0">{{ catalogSubtitle }}</p>
          </div>

          <!-- Search, filters, layout -->
          <div class="menu-toolbar mb-3">
            <div class="menu-search-wrap">
              <Icon icon="solar:magnifier-bold" class="menu-search-icon" />
              <input
                v-model="searchQuery"
                type="search"
                class="menu-search-input"
                placeholder="Search products, descriptions, categories…"
                aria-label="Search products"
              />
              <button
                v-if="searchQuery"
                type="button"
                class="menu-search-clear"
                aria-label="Clear search"
                @click="searchQuery = ''"
              >
                <Icon icon="solar:close-circle-bold" />
              </button>
            </div>
            <div class="menu-advanced-filters">
              <label class="menu-filter-field">
                <span class="menu-filter-label">Sort</span>
                <select v-model="sortBy" class="menu-filter-select" aria-label="Sort products">
                  <option value="default">Featured</option>
                  <option value="name">Name A–Z</option>
                  <option value="price_asc">Price: low to high</option>
                  <option value="price_desc">Price: high to low</option>
                </select>
              </label>
              <label class="menu-filter-field">
                <span class="menu-filter-label">Price</span>
                <select v-model="priceBand" class="menu-filter-select" aria-label="Filter by price">
                  <option value="all">Any price</option>
                  <option value="under_10k">Under TZS 10,000</option>
                  <option value="10k_50k">TZS 10,000 – 50,000</option>
                  <option value="over_50k">Over TZS 50,000</option>
                </select>
              </label>
              <button
                v-if="hasActiveFilters"
                type="button"
                class="menu-filter-clear"
                @click="clearAllFilters"
              >
                Clear filters
              </button>
            </div>
            <div class="menu-layout-controls">
              <span class="menu-layout-label">Catalog</span>
            </div>
          </div>

          <!-- Categories (compact when many) -->
          <div v-if="categoriesWithCounts.length" class="menu-filters-panel mb-4">
            <div class="menu-filters-head">
              <span class="menu-filters-title">Categories</span>
              <span class="menu-filters-meta">{{ categoriesWithCounts.length }} total</span>
              <button
                v-if="hasManyCategories"
                type="button"
                class="menu-filters-toggle"
                @click="showCategoryPicker = !showCategoryPicker"
              >
                {{ showCategoryPicker ? 'Hide' : 'Browse all' }}
                <Icon :icon="showCategoryPicker ? 'solar:alt-arrow-up-bold' : 'solar:alt-arrow-down-bold'" />
              </button>
            </div>
            <div class="menu-filters-chips" role="tablist" aria-label="Product categories">
              <button
                type="button"
                class="menu-filter-pill"
                :class="{ active: activeFilter === 'all' }"
                @click="activeFilter = 'all'"
              >
                All
                <span class="menu-filter-count">{{ allMenuItems.length }}</span>
              </button>
              <button
                v-for="cat in prominentCategories"
                :key="cat.id"
                type="button"
                class="menu-filter-pill"
                :class="{ active: activeFilter === cat.id }"
                @click="activeFilter = cat.id"
              >
                {{ cat.name }}
                <span class="menu-filter-count">{{ cat.count }}</span>
              </button>
              <button
                v-if="hasManyCategories && !showCategoryPicker"
                type="button"
                class="menu-filter-pill menu-filter-pill--more"
                @click="showCategoryPicker = true"
              >
                +{{ categoriesWithCounts.length - prominentCategories.length }} more
              </button>
            </div>
            <div v-if="showCategoryPicker || !hasManyCategories" class="menu-category-picker">
              <div class="menu-category-search-wrap">
                <Icon icon="solar:magnifier-bold" class="menu-category-search-icon" />
                <input
                  v-model="categorySearch"
                  type="search"
                  class="menu-category-search"
                  placeholder="Filter categories…"
                  aria-label="Filter categories"
                />
              </div>
              <div class="menu-category-grid">
                <button
                  v-for="cat in filteredCategoryOptions"
                  :key="`pick-${cat.id}`"
                  type="button"
                  class="menu-category-option"
                  :class="{ active: activeFilter === cat.id }"
                  @click="activeFilter = cat.id"
                >
                  <span class="menu-category-option-name">{{ cat.name }}</span>
                  <span class="menu-category-option-count">{{ cat.count }}</span>
                </button>
              </div>
              <p v-if="filteredCategoryOptions.length === 0" class="small text-muted mb-0 mt-2">
                No categories match "{{ categorySearch }}".
              </p>
            </div>
          </div>

          <!-- Results summary -->
          <p v-if="hasActiveFilters || searchQuery" class="microsite-results-count small mb-3">
            <template v-if="searchFilteredItems.length > 0">
              Showing {{ searchFilteredItems.length }} of {{ allMenuItems.length }} item{{ allMenuItems.length === 1 ? '' : 's' }}
              <template v-if="searchQuery"> matching "{{ searchQuery }}"</template>
              <template v-if="activeFilter !== 'all'"> in {{ activeCategoryName }}</template>
            </template>
            <template v-else>
              No items match your filters. Try clearing search or changing category.
            </template>
          </p>

          <!-- Product grid — image · name · price (tap for details) -->
          <div class="shop-product-grid menu-cards-grid">
            <BuyerStoreProductCard
              v-for="(item, i) in searchFilteredItems"
              :key="item.id ?? i"
              layout="grid"
              :title="item.title || 'Item'"
              :description="item.description || item.categoryName || item.category_name"
              :price-label="item.price != null ? formatPrice(item.price) : undefined"
              :image-url="item.cover_image ? resolveLogo(item.cover_image) : null"
              :product-id="item.id"
              @open="openProductDetail(item)"
            />
          </div>
        </section>

        <section v-if="allMenuItems.length" class="checkout-explainer mb-5">
          <div class="checkout-explainer__header">
            <p class="checkout-explainer__eyebrow mb-2">How to order</p>
            <h2 class="checkout-explainer__title mb-2">Pick, pay, and follow along.</h2>
            <p class="checkout-explainer__copy mb-0">
              Add what you want here. Pay on KkooApp — money back within 24 hours if the order is wrong or never arrives.
            </p>
          </div>
          <div class="checkout-explainer__grid">
            <article v-for="(step, index) in checkoutExplainer" :key="step.title" class="checkout-explainer__card">
              <span class="checkout-explainer__index">0{{ index + 1 }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.copy }}</p>
            </article>
          </div>
        </section>

        <div class="microsite-checkout-bar">
          <div class="microsite-checkout-bar__copy">
            <p class="microsite-checkout-bar__title mb-0">
              {{ cartItemCount > 0 ? `${cartItemCount} in your bag` : 'Ready when you are' }}
            </p>
            <p class="microsite-checkout-bar__hint mb-0">
              Checkout on KkooApp. Guests can add items now and sign in to pay.
            </p>
          </div>
          <RouterLink :to="{ name: 'buyer.checkout' }" class="btn btn-primary btn-lg microsite-checkout-bar__cta">
            Checkout{{ cartItemCount > 0 ? ` (${cartItemCount})` : '' }}
          </RouterLink>
          <p v-if="addMessage" class="text-success small mt-2 mb-0 w-100 text-center">{{ addMessage }}</p>
          <p v-if="addError" class="text-danger small mt-2 mb-0 w-100 text-center">{{ addError }}</p>
        </div>
      </div>

      <footer class="microsite-footer">
        <div class="container microsite-footer__inner">
          <div class="microsite-footer__brand">
            <p class="microsite-footer-tagline mb-2">
              Shop, pay with money-back protection, and track delivery on KkooApp.
            </p>
            <p class="microsite-footer-powered mb-0">
              © {{ new Date().getFullYear() }} {{ store.business_name || 'Store' }} · Storefront on
              <strong class="microsite-footer-brand">KkooApp</strong>
            </p>
          </div>
          <RouterLink :to="{ name: 'buyer.checkout' }" class="btn btn-outline-primary">
            Go to checkout
          </RouterLink>
        </div>
      </footer>

      <!-- Product detail modal -->
      <Teleport to="body">
        <div
          v-if="selectedProduct"
          class="microsite-detail-overlay"
          :class="{ 'microsite--dark': micrositeTheme === 'dark' }"
          role="dialog"
          aria-modal="true"
          aria-labelledby="microsite-detail-title"
          @click.self="selectedProduct = null"
        >
          <div class="microsite-detail-modal">
            <button type="button" class="microsite-detail-close" aria-label="Close" @click="selectedProduct = null">
              <Icon icon="solar:close-circle-bold" />
            </button>
            <div class="microsite-detail-content">
              <div class="microsite-detail-image-wrap">
                <img
                  v-if="selectedProduct.cover_image && !detailImageError"
                  :src="resolveLogo(selectedProduct.cover_image)"
                  :alt="selectedProduct.title || ''"
                  class="microsite-detail-image"
                  @error="detailImageError = true"
                />
                <div v-else class="microsite-detail-image microsite-detail-image-placeholder">
                  <Icon icon="solar:dish-bold-duotone" class="microsite-detail-placeholder-icon" />
                </div>
              </div>
              <div class="microsite-detail-body">
                <h2 id="microsite-detail-title" class="microsite-detail-title">
                  {{ selectedProduct.title || 'Item' }}
                </h2>
                <p v-if="selectedProduct.categoryName" class="microsite-detail-category text-muted small mb-2">{{ selectedProduct.categoryName }}</p>
                <div v-if="itemRating(selectedProduct)" class="microsite-detail-rating mb-2">
                  <Icon v-for="star in 5" :key="star" icon="solar:star-bold" class="menu-card-star" :class="{ filled: star <= itemRating(selectedProduct) }" />
                </div>
                <p v-if="selectedProduct.description" class="microsite-detail-desc">{{ selectedProduct.description }}</p>
                <p v-else class="microsite-detail-desc text-muted">Add this item to your cart to continue.</p>
                <div class="microsite-detail-price" v-if="selectedProduct.price != null">{{ formatPrice(selectedProduct.price) }}</div>
                <div class="microsite-detail-actions">
                  <div class="menu-card-qty" role="group" :aria-label="`Quantity for ${selectedProduct.title || 'item'}`">
                    <button type="button" class="menu-card-qty-btn" aria-label="Decrease quantity" @click="bumpQty(selectedProduct, -1)">−</button>
                    <span class="menu-card-qty-value">{{ qtyFor(selectedProduct) }}</span>
                    <button type="button" class="menu-card-qty-btn" aria-label="Increase quantity" @click="bumpQty(selectedProduct, 1)">+</button>
                  </div>
                  <button type="button" class="menu-card-btn menu-card-btn-order" :disabled="adding" @click="addToCartFromDetail">
                    Add to Cart
                  </button>
                  <button type="button" class="menu-card-btn menu-card-btn-view" @click="selectedProduct = null">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Teleport>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'
import { getStorePublic, type StorePromocode, type StorePublicPayload, type StorePublicProduct } from '@/api/store'
import { getStorefrontLoyalty, type StorefrontLoyaltyStatus } from '@/api/gamification'
import BuyerStoreProductCard from '@/components/buyer/BuyerStoreProductCard.vue'
import { useAddToCart } from '@/composables/useAddToCart'
import { useWebCart } from '@/composables/useWebCart'
import { setAttributionSource } from '@/composables/useAttributionSource'
import { resolveAssetUrl } from '@/utils/assetUrl'
import { storeSlugFromHostname } from '@/utils/storePublicUrl'
import { sanitizePersonalHtml } from '@/utils/sanitizePersonalHtml'

/** Menu item with optional category for filtering (restaurant = from category; grocery = from product). */
interface MenuItem extends StorePublicProduct {
  id?: number
  title?: string
  description?: string
  category_name?: string
  categoryId?: string
  categoryName?: string
  skus?: { id?: number; stock_quantity?: number }[]
}

const route = useRoute()
const { adding, addMessage, addError, addProduct: addProductToCart } = useAddToCart()
const { itemCount: cartItemCount, loadCart } = useWebCart()
const slugOrId = computed(
  () => storeSlugFromHostname() || (route.params.slugOrId as string) || '',
)
const loading = ref(true)
const error = ref('')
const logoError = ref(false)
const payload = ref<StorePublicPayload | null>(null)
const loyaltyStatus = ref<StorefrontLoyaltyStatus | null>(null)
const activeFilter = ref<string>('all')
const searchQuery = ref('')
const categorySearch = ref('')
const showCategoryPicker = ref(false)
const sortBy = ref<'default' | 'name' | 'price_asc' | 'price_desc'>('default')
const priceBand = ref<'all' | 'under_10k' | '10k_50k' | 'over_50k'>('all')
const selectedProduct = ref<MenuItem | null>(null)
const detailImageError = ref(false)
const copyMessage = ref('')
/** Per-product quantity before add-to-cart (detail modal). */
const rowQty = ref<Record<string, number>>({})

onMounted(() => {
  void loadCart()
})

const MICROSITE_THEME_KEY = 'kkoo_microsite_theme'
function getInitialMicrositeTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem(MICROSITE_THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}
const micrositeTheme = ref<'light' | 'dark'>(getInitialMicrositeTheme())
function toggleMicrositeTheme(): void {
  micrositeTheme.value = micrositeTheme.value === 'light' ? 'dark' : 'light'
  try {
    localStorage.setItem(MICROSITE_THEME_KEY, micrositeTheme.value)
  } catch {}
}

const store = computed(() => payload.value?.store ?? {})
const storefrontTheme = computed(() => payload.value?.storefront_theme ?? {})
/** Logo URL from theme or store object, only when present. */
const storeLogoUrl = computed(() => {
  const themeLogo = (storefrontTheme.value.logo_url as string | undefined)?.trim()
  const s = store.value
  const url = themeLogo || ((s.logo_url ?? (s as { logo?: string }).logo) as string | undefined)
  return url?.trim() || ''
})
const storeAddress = computed(() => {
  const s = store.value
  return ((s.address ?? s.business_address) as string | undefined)?.trim() || ''
})
const promocodes = computed(() => payload.value?.promocodes ?? [])
const referralCode = computed(() => (payload.value?.referral_code ?? '').trim())
const loyaltyProgram = computed(() =>
  loyaltyStatus.value?.has_program && loyaltyStatus.value.program
    ? loyaltyStatus.value.program
    : null,
)
const loyaltyCard = computed(() => loyaltyStatus.value?.my_card ?? null)
const loyaltyStampsRequired = computed(() => {
  const req = loyaltyCard.value?.stamps_required ?? loyaltyProgram.value?.stamps_required ?? 0
  return req > 0 ? req : 0
})
const loyaltyStampsEarned = computed(() => Math.max(0, loyaltyCard.value?.stamps_earned ?? 0))
const loyaltyStampDots = computed(() => {
  const prog = loyaltyProgram.value
  if (!prog || prog.program_type === 'points') return []
  const total = Math.min(loyaltyStampsRequired.value, 12)
  if (total <= 0) return []
  const filled = Math.min(loyaltyStampsEarned.value, total)
  return Array.from({ length: total }, (_, idx) => ({
    index: idx + 1,
    filled: idx < filled,
  }))
})
const loyaltyProgressLabel = computed(() => {
  const prog = loyaltyProgram.value
  if (!prog) return ''
  if (prog.program_type === 'points') {
    const pts = Math.round(loyaltyCard.value?.points_balance ?? 0)
    const target = loyaltyStampsRequired.value
    if (loyaltyCard.value && target > 0) return `${pts} / ${target} pts`
    return target > 0 ? `Earn ${target} pts` : 'Earn points'
  }
  const req = loyaltyStampsRequired.value || 10
  if (loyaltyCard.value) {
    if (loyaltyCard.value.remaining_stamps <= 0 && loyaltyStampsEarned.value > 0) {
      return `${loyaltyStampsEarned.value} / ${req} stamps · Reward ready!`
    }
    return `${loyaltyStampsEarned.value} / ${req} stamps`
  }
  return `0 / ${req} stamps`
})
const loyaltyRewardDescription = computed(() => {
  const prog = loyaltyProgram.value
  if (!prog) return ''
  const req = loyaltyStampsRequired.value || 10
  const val = Number(prog.reward_value) || 0
  let rewardText = 'a special reward'
  switch (prog.reward_type) {
    case 'discount_percent':
    case 'percentage_discount':
      rewardText = val > 0 ? `${val}% off your order` : 'a percentage discount'
      break
    case 'fixed_discount':
    case 'discount_amount':
    case 'fixed_amount':
      rewardText = val > 0 ? `${formatPrice(val)} off your order` : 'a discount voucher'
      break
    case 'free_delivery':
      rewardText = 'free delivery'
      break
    case 'free_item':
    case 'free_product':
      rewardText = 'a free item'
      break
    default:
      if (prog.card_tagline?.trim()) return prog.card_tagline.trim()
      if (val > 0) rewardText = `${formatPrice(val)} reward`
      break
  }
  if (prog.program_type === 'points') {
    return `Earn ${req} points to unlock ${rewardText}.`
  }
  if (loyaltyCard.value) {
    const rem = loyaltyCard.value.remaining_stamps
    if (rem <= 0 && loyaltyStampsEarned.value > 0) {
      return `Reward unlocked: ${rewardText}!`
    }
    return `${rem} more stamp${rem === 1 ? '' : 's'} to unlock ${rewardText}.`
  }
  return `Collect ${req} stamps to unlock ${rewardText}.`
})
/** Bio from store object, only when present. */
const storeBio = computed(() => {
  const bio = (store.value.bio ?? (store.value as { description?: string }).description) as string | undefined
  return bio?.trim() || ''
})
const welcomeMessage = computed(() => {
  const theme = storefrontTheme.value as { welcome_message?: string; tagline?: string }
  return (theme.welcome_message || theme.tagline || '').trim()
})
const personalMessageHtml = computed(() => {
  const theme = storefrontTheme.value as { personal_message?: string }
  return sanitizePersonalHtml(String(theme.personal_message || ''))
})
const storeInitials = computed(() => {
  const name = (store.value.business_name || 'Store').trim()
  const parts = name.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
})
const isVerified = computed(() => {
  const s = store.value as { is_verified?: boolean; verified_partner?: boolean }
  return s.is_verified === true || s.verified_partner === true
})
const categories = computed(() => payload.value?.categories ?? [])
const products = computed(() => payload.value?.products ?? [])
const storefrontTypeLabel = computed(() => {
  const type = payload.value?.store_type
  if (type === 'restaurant') return 'Restaurant'
  if (type === 'grocery') return 'Store'
  if (type === 'hotel') return 'Hotel'
  return 'Store'
})
const catalogTitle = computed(() => {
  const type = payload.value?.store_type
  if (type === 'restaurant') return 'Menu'
  if (type === 'hotel') return 'Stay with us'
  return 'Shop'
})
const catalogSubtitle = computed(() => {
  const name = (store.value.business_name as string | undefined)?.trim() || 'this store'
  const type = payload.value?.store_type
  if (type === 'restaurant') return `Dishes from ${name}`
  if (type === 'hotel') return `Rooms and extras from ${name}`
  return `From ${name}`
})
const catalogCta = computed(() => (payload.value?.store_type === 'restaurant' ? 'View menu' : 'Shop now'))
const hasContactLinks = computed(() =>
  Boolean(store.value.contact_phone || store.value.contact_email || storeAddress.value || socialLinks.value.length),
)
/** Flatten restaurant categories into items with categoryId/categoryName, or use products for grocery/marketplace. */
const allMenuItems = computed((): MenuItem[] => {
  const type = payload.value?.store_type
  if ((type === 'restaurant' || type === 'hotel') && categories.value.length) {
    const items: MenuItem[] = []
    for (const cat of categories.value) {
      const list = cat.products ?? []
      for (const p of list) {
        items.push({
          ...p,
          categoryId: String(cat.id),
          categoryName: cat.name,
        })
      }
    }
    return items
  }
  return (products.value ?? []).map((p) => ({
    ...p,
    categoryId: p.category_id != null ? String(p.category_id) : undefined,
    categoryName: p.category_name,
  })) as MenuItem[]
})

/** Categories that actually have products, with counts (sorted by popularity). */
const categoriesWithCounts = computed(() => {
  const type = payload.value?.store_type
  if ((type === 'restaurant' || type === 'hotel') && categories.value.length) {
    return categories.value
      .map((c) => ({
        id: String(c.id),
        name: c.name,
        count: (c.products ?? []).length,
      }))
      .filter((c) => c.count > 0)
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  }
  const counts = new Map<string, { id: string; name: string; count: number }>()
  for (const p of allMenuItems.value) {
    const id = String(p.categoryId ?? p.category_name ?? p.categoryName ?? 'other')
    const name = String(p.categoryName ?? p.category_name ?? 'Other')
    const cur = counts.get(id)
    if (cur) cur.count += 1
    else counts.set(id, { id, name, count: 1 })
  }
  return Array.from(counts.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
})

const hasManyCategories = computed(() => categoriesWithCounts.value.length > 10)
const prominentCategories = computed(() =>
  hasManyCategories.value ? categoriesWithCounts.value.slice(0, 8) : categoriesWithCounts.value
)
const filteredCategoryOptions = computed(() => {
  const q = categorySearch.value.trim().toLowerCase()
  if (!q) return categoriesWithCounts.value
  return categoriesWithCounts.value.filter((c) => c.name.toLowerCase().includes(q))
})
const activeCategoryName = computed(() => {
  if (activeFilter.value === 'all') return ''
  return categoriesWithCounts.value.find((c) => c.id === activeFilter.value)?.name ?? ''
})
const hasActiveFilters = computed(
  () =>
    activeFilter.value !== 'all' ||
    sortBy.value !== 'default' ||
    priceBand.value !== 'all' ||
    searchQuery.value.trim() !== ''
)

function clearAllFilters(): void {
  activeFilter.value = 'all'
  searchQuery.value = ''
  categorySearch.value = ''
  sortBy.value = 'default'
  priceBand.value = 'all'
  showCategoryPicker.value = false
}

function itemPrice(item: MenuItem): number {
  const p = item.price
  if (typeof p === 'number' && !Number.isNaN(p)) return p
  const base = (item as { base_price?: number }).base_price
  return typeof base === 'number' ? base : 0
}

function applyPriceBand(items: MenuItem[]): MenuItem[] {
  switch (priceBand.value) {
    case 'under_10k':
      return items.filter((i) => itemPrice(i) < 10000)
    case '10k_50k':
      return items.filter((i) => {
        const p = itemPrice(i)
        return p >= 10000 && p <= 50000
      })
    case 'over_50k':
      return items.filter((i) => itemPrice(i) > 50000)
    default:
      return items
  }
}

function applySort(items: MenuItem[]): MenuItem[] {
  const copy = [...items]
  switch (sortBy.value) {
    case 'price_asc':
      return copy.sort((a, b) => itemPrice(a) - itemPrice(b))
    case 'price_desc':
      return copy.sort((a, b) => itemPrice(b) - itemPrice(a))
    case 'name':
      return copy.sort((a, b) => (a.title ?? '').localeCompare(b.title ?? ''))
    default:
      return copy
  }
}

const filteredItems = computed(() => {
  let items = allMenuItems.value
  if (activeFilter.value !== 'all') {
    items = items.filter(
      (item) =>
        String(item.categoryId) === activeFilter.value ||
        String(item.category_name) === activeFilter.value ||
        String(item.categoryName) === activeFilter.value
    )
  }
  return applyPriceBand(items)
})

/** Search + sort on top of category and price filters. */
const searchFilteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  let items = filteredItems.value
  if (q) {
    items = items.filter((item) => {
      const title = (item.title ?? '').toLowerCase()
      const desc = (item.description ?? '').toLowerCase()
      const cat = (item.categoryName ?? item.category_name ?? '').toLowerCase()
      return title.includes(q) || desc.includes(q) || cat.includes(q)
    })
  }
  return applySort(items)
})

function itemRating(item: StorePublicProduct): number {
  const r = (item as { rating?: number }).rating
  if (typeof r === 'number' && !Number.isNaN(r)) return Math.min(5, Math.max(0, Math.round(r)))
  return 0
}

function openProductDetail(item: MenuItem): void {
  detailImageError.value = false
  selectedProduct.value = item
}

function qtyKey(item: MenuItem): string {
  return item.id != null ? String(item.id) : `t-${item.title ?? 'x'}`
}

function qtyFor(item: MenuItem): number {
  return rowQty.value[qtyKey(item)] ?? 1
}

function bumpQty(item: MenuItem, delta: number): void {
  const key = qtyKey(item)
  const next = Math.max(1, Math.min(99, qtyFor(item) + delta))
  rowQty.value = { ...rowQty.value, [key]: next }
}

async function addToCart(item: MenuItem, quantity = 1) {
  const productId = Number(item.id)
  if (!productId) {
    addError.value = 'No product available for this item.'
    return
  }
  setAttributionSource('microsite')
  await addProductToCart({
    id: productId,
    title: item.title,
    base_price: Number(item.base_price ?? item.price) || undefined,
    discount_price: typeof item.discount_price === 'number' ? item.discount_price : undefined,
    primary_media_url: String(item.primary_media_url ?? item.image_url ?? item.cover_image ?? ''),
    skus: item.skus,
    allow_preorder: Boolean((item as { allow_preorder?: boolean }).allow_preorder),
  }, quantity, { channel: 'microsite' })
}

async function addToCartWithQty(item: MenuItem) {
  await addToCart(item, qtyFor(item))
}

async function addToCartFromDetail() {
  const item = selectedProduct.value
  if (!item) return
  await addToCart(item, qtyFor(item))
  selectedProduct.value = null
}

const primaryColor = computed(() => {
  const s = store.value as { menu_card_primary_color?: string }
  const theme = storefrontTheme.value as { primary_color?: string }
  return s.menu_card_primary_color || theme.primary_color || '#5C308F'
})
const accentColor = computed(() => {
  const s = store.value as { menu_card_accent_color?: string }
  const theme = storefrontTheme.value as { accent_color?: string }
  return s.menu_card_accent_color || theme.accent_color || '#F7A829'
})
const micrositeStyle = computed(() => {
  const isDark = micrositeTheme.value === 'dark'
  const theme = storefrontTheme.value as { background_color?: string }
  const themedBg = String(theme.background_color || '').trim()
  return {
    '--microsite-primary': primaryColor.value,
    '--microsite-accent': accentColor.value,
    '--microsite-text': isDark ? '#F3EFFA' : '#1F1B24',
    '--microsite-text-muted': isDark ? '#B8B0C8' : '#6B7280',
    '--microsite-primary-soft': isDark
      ? `color-mix(in srgb, ${primaryColor.value} 45%, #fff)`
      : primaryColor.value,
    '--microsite-bg': isDark ? '#0F0817' : (themedBg || '#F9F7FC'),
    '--microsite-surface': isDark ? '#1c1822' : '#ffffff',
    '--microsite-border': isDark ? 'rgba(92, 48, 143, 0.25)' : 'rgba(0, 0, 0, 0.08)',
  } as Record<string, string>
})

const socialLinks = computed(() => {
  const s = store.value
  const out: { name: string; url: string }[] = []
  if (s.instagram_url) out.push({ name: 'Instagram', url: s.instagram_url })
  if (s.facebook_url) out.push({ name: 'Facebook', url: s.facebook_url })
  if (s.twitter_url) out.push({ name: 'Twitter', url: s.twitter_url })
  if (s.tiktok_url) out.push({ name: 'TikTok', url: s.tiktok_url })
  if (s.linkedin_url) out.push({ name: 'LinkedIn', url: s.linkedin_url })
  return out
})

const addressMapLink = computed(() => {
  const addr = encodeURIComponent(storeAddress.value)
  return addr ? `https://www.google.com/maps/search/?api=1&query=${addr}` : '#'
})

function promoLabel(promo: StorePromocode): string {
  if (promo.type === 'promotion' && promo.name) return promo.name
  return promo.code || promo.name || 'Deal'
}

function promoDiscountLabel(promo: StorePromocode): string {
  if (promo.discount_percent != null && promo.discount_percent > 0) {
    return `${promo.discount_percent}% off`
  }
  if (promo.discount_amount != null && promo.discount_amount > 0) {
    return formatPrice(promo.discount_amount) + ' off'
  }
  return ''
}

async function copyText(text: string): Promise<void> {
  copyMessage.value = ''
  try {
    await navigator.clipboard.writeText(text)
    copyMessage.value = 'Copied to clipboard.'
  } catch {
    copyMessage.value = text
  }
  setTimeout(() => { copyMessage.value = '' }, 2500)
}


const checkoutExplainer = [
  {
    title: 'Choose what you want',
    copy: 'Browse the menu, tap a dish or product, and add it to your bag.',
  },
  {
    title: 'Pay on KkooApp',
    copy: 'Confirm address and payment. If the order is wrong or never arrives, you can claim a refund within 24 hours.',
  },
  {
    title: 'Follow it live',
    copy: 'Track kitchen, rider, and delivery updates in the KkooApp app or on the web.',
  },
]

/** Resolve product/logo image URL (relative /media/ paths → same-origin or API host). */
function resolveLogo(url: string): string {
  const resolved = resolveAssetUrl(url)
  if (resolved) return resolved
  const u = url.trim()
  if (u.startsWith('/')) return u
  return ''
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(price)
}

function loadLoyalty(slug: string) {
  loyaltyStatus.value = null
  getStorefrontLoyalty(slug)
    .then((data) => {
      if (data?.has_program && data.program) {
        loyaltyStatus.value = data
      }
    })
    .catch(() => {
      // Silent fail when storefront has no active loyalty program
    })
}

function load() {
  if (!slugOrId.value) {
    loading.value = false
    error.value = 'Missing store identifier.'
    return
  }
  loading.value = true
  error.value = ''
  logoError.value = false
  activeFilter.value = 'all'
  searchQuery.value = ''
  categorySearch.value = ''
  showCategoryPicker.value = false
  sortBy.value = 'default'
  priceBand.value = 'all'
  loadLoyalty(slugOrId.value)
  getStorePublic(slugOrId.value)
    .then(({ data }) => {
      payload.value = data
      loading.value = false
    })
    .catch((e: { response?: { status: number }; message?: string }) => {
      loading.value = false
      if (e.response?.status === 404) error.value = 'Store not found.'
      else error.value = e.message || 'Could not load store.'
    })
}

watch(slugOrId, load)
onMounted(load)
</script>

<style scoped>
.business-microsite {
  min-height: 100vh;
  color: var(--microsite-text, #1F1B24);
  background: var(--microsite-bg, #F8F2EC);
  background-image:
    radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in srgb, var(--microsite-primary, #5C308F) 16%, transparent), transparent 58%),
    linear-gradient(180deg, #F8F2EC 0%, var(--microsite-bg, #F8F2EC) 100%);
}
.business-microsite.microsite--dark {
  background: var(--microsite-bg);
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--microsite-primary, #5C308F) 18%, var(--microsite-bg)) 0%, var(--microsite-bg) 25%, color-mix(in srgb, var(--microsite-primary, #5C308F) 8%, var(--microsite-bg)) 100%);
}
.microsite-header {
  position: relative;
  border-bottom: none;
  background:
    linear-gradient(
      165deg,
      color-mix(in srgb, var(--microsite-primary, #5C308F) 88%, #1A0F28) 0%,
      color-mix(in srgb, var(--microsite-primary, #5C308F) 62%, #3B1A5A) 55%,
      color-mix(in srgb, var(--microsite-accent, #F7A829) 35%, #5C308F) 100%
    );
  overflow: hidden;
}
.microsite-header__mesh {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 70% 120% at 0% 0%, color-mix(in srgb, var(--microsite-primary, #5C308F) 16%, transparent), transparent 58%),
    radial-gradient(ellipse 55% 90% at 100% 0%, color-mix(in srgb, var(--microsite-accent, #F7A829) 12%, transparent), transparent 52%);
  opacity: 0.9;
}
.microsite-header__inner {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.75rem 0 2rem;
}
.microsite-header__brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  min-width: 0;
  flex: 1;
}
@media (min-width: 768px) {
  .microsite-header__brand {
    flex-direction: row;
    align-items: center;
    gap: 1.25rem;
  }
}
.microsite-header__copy {
  min-width: 0;
  text-align: center;
}
@media (min-width: 768px) {
  .microsite-header__copy {
    text-align: left;
  }
}
.microsite-header__kicker {
  margin: 0 0 0.4rem;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--microsite-accent, #F7A829) 88%, #fff);
}
.microsite-header__title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem 0.65rem;
  margin-bottom: 0.35rem;
}
@media (min-width: 768px) {
  .microsite-header__title-row {
    justify-content: flex-start;
  }
}
.microsite-header__title {
  margin: 0;
  font-size: clamp(1.55rem, 3vw, 2.15rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #fff;
}
.microsite-bio {
  max-width: 42rem;
  font-size: 0.95rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.82);
}
.microsite-header__cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1rem;
  justify-content: center;
}
@media (min-width: 768px) {
  .microsite-header__cta-row {
    justify-content: flex-start;
  }
}
.microsite-order-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.55rem 1.2rem;
  border-radius: 999px;
  background: var(--microsite-accent, #F7A829);
  color: #1A1200;
  font-size: 0.92rem;
  font-weight: 800;
  text-decoration: none;
  box-shadow: 0 10px 24px color-mix(in srgb, var(--microsite-accent, #F7A829) 35%, transparent);
}
.microsite-order-cta:hover {
  filter: brightness(1.05);
  color: #1A1200;
}
.microsite-order-cta--ghost {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: none;
}
.microsite-order-cta--ghost:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.microsite-loyalty-banner {
  padding: 1rem 1.2rem;
  border-radius: 1rem;
  background: linear-gradient(135deg, #5c308f 0%, #3b1a5a 65%, #6e3a9c 100%);
  border: 1px solid rgba(247, 168, 41, 0.55);
  color: #ffffff;
  box-shadow: 0 12px 28px rgba(92, 48, 143, 0.22);
}
.microsite-loyalty-banner__top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}
.microsite-loyalty-banner__eyebrow {
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #f7a829;
}
.microsite-loyalty-banner__title {
  font-size: 1.05rem;
  font-weight: 800;
  color: #ffffff;
}
.microsite-loyalty-banner__reward {
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.9);
}
.microsite-loyalty-banner__pill {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  background: rgba(247, 168, 41, 0.2);
  border: 1px solid rgba(247, 168, 41, 0.65);
  color: #ffd37a;
  font-size: 0.8rem;
  font-weight: 800;
  white-space: nowrap;
}
.microsite-loyalty-banner__dots {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.75rem;
}
.microsite-loyalty-banner__dot {
  font-size: 1.15rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.42);
}
.microsite-loyalty-banner__dot.is-filled {
  color: #f7a829;
  text-shadow: 0 0 10px rgba(247, 168, 41, 0.45);
}
.microsite-loyalty-banner__tagline {
  margin-top: 0.55rem;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.78);
}
.microsite-contact {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 1.5rem;
}
.microsite-contact__pill {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  background: var(--microsite-surface, #fff);
  border: 1px solid var(--microsite-border);
  color: var(--microsite-text, #1F1B24);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.microsite-contact__pill:hover {
  border-color: var(--microsite-primary, #5C308F);
  color: var(--microsite-primary, #5C308F);
}
.store-logo-slot {
  flex-shrink: 0;
  padding: 0.28rem;
  border-radius: 1.35rem;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.18);
}
.store-logo {
  width: 92px;
  height: 92px;
  object-fit: cover;
  border-radius: 0.95rem;
  border: 1px solid color-mix(in srgb, var(--microsite-primary, #5C308F) 12%, transparent);
  background: var(--microsite-surface, #fff);
  display: block;
}
.store-logo-fallback {
  width: 92px;
  height: 92px;
  border-radius: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: #fff;
  background: linear-gradient(
    145deg,
    var(--microsite-primary, #5C308F) 0%,
    color-mix(in srgb, var(--microsite-primary, #5C308F) 70%, #000 30%) 100%
  );
  border: 2px solid color-mix(in srgb, var(--microsite-primary, #5C308F) 30%, transparent);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--microsite-primary, #5C308F) 18%, transparent);
}
.object-fit-cover {
  object-fit: cover;
}
.business-microsite.microsite--dark .microsite-header {
  background:
    linear-gradient(
      165deg,
      #14091f 0%,
      color-mix(in srgb, var(--microsite-primary, #5C308F) 55%, #0C0712) 60%,
      #1A1228 100%
    );
}
.business-microsite.microsite--dark .store-logo-slot {
  background: color-mix(in srgb, var(--microsite-surface) 90%, var(--microsite-primary, #5C308F) 10%);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.28);
}
.verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--microsite-accent, #F7A829) 0%, #e09520 100%);
  color: #1A1423;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--microsite-accent, #F7A829) 35%, transparent);
}
.verified-badge-icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}
.verified-badge-text {
  white-space: nowrap;
}

.microsite-offers {
  padding: 1rem 1.25rem;
  border-radius: 16px;
  border: 1px solid var(--microsite-border);
  background: var(--microsite-surface, #fff);
}
.microsite-offers-title {
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 0.25rem;
  color: var(--microsite-text, #1F1B24);
}
.microsite-offers-hint {
  color: var(--microsite-text-muted, #6B7280);
}
.promo-chip,
.referral-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.75rem;
  border-radius: 10px;
  border: 1px dashed color-mix(in srgb, var(--microsite-primary, #5C308F) 35%, transparent);
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 8%, var(--microsite-surface, #fff));
  font-size: 0.85rem;
}
.promo-chip-code,
.referral-chip-code {
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--microsite-primary, #5C308F);
}
.promo-chip-detail {
  color: var(--microsite-text-muted, #6B7280);
}
.promo-chip-copy {
  border: none;
  border-radius: 6px;
  padding: 0.2rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--microsite-primary, #5C308F);
  color: #fff;
  cursor: pointer;
}
.promo-chip-copy:hover {
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 85%, black);
}

/* Theme toggle */
.microsite-theme-toggle {
  flex-shrink: 0;
  width: 2.65rem;
  height: 2.65rem;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.16);
  transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
}
.microsite-theme-toggle:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.22);
  transform: translateY(-1px);
}
.microsite-theme-icon {
  width: 1.35rem;
  height: 1.35rem;
}

/* Menu toolbar: search + layout */
.menu-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.25rem;
}
.menu-search-wrap {
  position: relative;
  flex: 1 1 220px;
  min-width: 200px;
  max-width: 420px;
}
.menu-search-clear {
  position: absolute;
  right: 0.45rem;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  padding: 0.2rem;
  color: var(--microsite-text-muted, #6B7280);
  cursor: pointer;
  display: flex;
  align-items: center;
}
.menu-search-clear .iconify {
  width: 1.15rem;
  height: 1.15rem;
}
.menu-advanced-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.5rem 0.75rem;
}
.menu-filter-field {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin: 0;
}
.menu-filter-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--microsite-text-muted, #6B7280);
}
.menu-filter-select {
  min-width: 10rem;
  min-height: 2.875rem;
  padding: 0.6rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--microsite-border);
  background: var(--microsite-surface, #fff);
  color: var(--microsite-text, #1F1B24);
  font-size: 1rem;
  font-weight: 500;
}
.menu-filter-clear {
  border: none;
  background: transparent;
  color: var(--kkoo-primary-text, #5C308F);
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  min-height: 2.5rem;
  padding: 0.45rem 0.35rem;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.menu-search-icon {
  position: absolute;
  left: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.2rem;
  height: 1.2rem;
  color: var(--microsite-text-muted, #6B7280);
  pointer-events: none;
}
.menu-search-input {
  width: 100%;
  min-height: 2.875rem;
  padding: 0.6rem 2.5rem 0.6rem 2.6rem;
  border: 1px solid var(--microsite-border);
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 500;
  background: var(--microsite-surface, #fff);
  color: var(--microsite-text, #1F1B24);
}
.menu-search-input::placeholder {
  color: var(--microsite-text-muted, #6B7280);
}
.menu-search-input:focus {
  outline: none;
  border-color: var(--microsite-primary, #5C308F);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--microsite-primary, #5C308F) 20%, transparent);
}
.menu-layout-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.menu-layout-label,
.menu-cols-label {
  font-size: 0.8rem;
  color: var(--microsite-text-muted, #6B7280);
  margin: 0;
}
.menu-layout-controls .btn-group .btn {
  padding: 0.4rem 0.6rem;
  color: var(--microsite-text, #1F1B24);
  border-color: var(--microsite-border);
}
.menu-layout-controls .btn-group .btn:hover {
  color: var(--microsite-primary, #5C308F);
  border-color: var(--microsite-primary, #5C308F);
}
.menu-layout-controls .btn-group .btn-primary {
  background: var(--microsite-primary, #5C308F);
  border-color: var(--microsite-primary, #5C308F);
  color: #fff;
}
.menu-layout-controls .btn-group .btn .iconify {
  width: 1.1rem;
  height: 1.1rem;
}

/* Product grid — shared marketplace card layout */
.menu-cards-grid {
  margin-top: 0.25rem;
}

/* Legacy row styles kept for detail modal qty controls */

.menu-card-qty {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.menu-card-qty-btn {
  min-width: 2.5rem;
  min-height: 2.5rem;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 999px;
  border: none;
  background: var(--kkoo-primary, #5C308F);
  color: #FFFFFF;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.menu-card-qty-btn:hover {
  filter: brightness(1.08);
}

.menu-card-qty-value {
  min-width: 1.25rem;
  text-align: center;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--microsite-text, #1f1b24);
}

.menu-card-add-btn {
  border: none;
  border-radius: 999px;
  padding: 0.55rem 1.1rem;
  background: var(--microsite-primary, #5c308f);
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  white-space: nowrap;
}

.menu-card-add-btn:hover:not(:disabled) {
  filter: brightness(1.06);
}

.menu-card-add-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.microsite-checkout-bar {
  position: sticky;
  bottom: 0.75rem;
  z-index: 30;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 2rem 0 1rem;
  padding: 1.25rem 1.35rem;
  border-radius: 1.25rem;
  background: color-mix(in srgb, var(--microsite-surface, #fff) 94%, transparent);
  border: 1px solid var(--microsite-border, rgba(0, 0, 0, 0.08));
  box-shadow: 0 10px 28px rgba(31, 27, 36, 0.12);
  backdrop-filter: blur(10px);
}

.microsite-checkout-bar__title {
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--microsite-text, #1f1b24);
}

.microsite-checkout-bar__hint {
  font-size: 0.85rem;
  color: var(--microsite-text-muted, #6b7280);
  max-width: 36rem;
}

.microsite-checkout-bar__cta {
  border-radius: 999px;
  padding-inline: 1.5rem;
}

.microsite-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.microsite-footer-apps {
  display: none !important;
}

/* Menu section (Tasty Foods style) */
.menu-section-header .menu-breadcrumb {
  font-size: 0.8rem;
  color: var(--microsite-text-muted, #6B7280);
}
.menu-section-title {
  font-size: clamp(1.65rem, 2.5vw + 1rem, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--microsite-text, #1F1B24);
}
.menu-section-title-accent {
  color: var(--microsite-primary, #5C308F);
}
.menu-section-desc {
  color: var(--microsite-text-muted, #6B7280);
}
.menu-filters-panel {
  padding: 0.85rem 1rem;
  border-radius: 1rem;
  border: 1px solid var(--microsite-border);
  background: color-mix(in srgb, var(--microsite-surface, #fff) 92%, var(--microsite-primary, #5C308F) 8%);
}
.menu-filters-head {
  display: flex;
  align-items: center;
  gap: 0.5rem 0.75rem;
  margin-bottom: 0.65rem;
  flex-wrap: wrap;
}
.menu-filters-title {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--microsite-text-muted, #6B7280);
}
.menu-filters-meta {
  font-size: 0.78rem;
  color: var(--microsite-text-muted, #6B7280);
}
.menu-filters-toggle {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.5rem;
  border: none;
  background: transparent;
  color: var(--kkoo-primary-text, #5C308F);
  font-size: 0.875rem;
  font-weight: 800;
  cursor: pointer;
}
.menu-filters-toggle .iconify {
  width: 1rem;
  height: 1rem;
}
.menu-filters-chips {
  display: flex;
  gap: 0.45rem;
  overflow-x: auto;
  padding-bottom: 0.15rem;
  scrollbar-width: thin;
  -webkit-overflow-scrolling: touch;
}
.menu-filters-chips::-webkit-scrollbar {
  height: 5px;
}
.menu-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--microsite-border);
  background: var(--microsite-surface, #fff);
  color: var(--microsite-text, #1F1B24);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
  white-space: nowrap;
}
.menu-filter-count {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 14%, var(--microsite-surface, #fff));
  color: var(--kkoo-primary-text, #5C308F);
  border: 1px solid color-mix(in srgb, var(--microsite-primary, #5C308F) 18%, transparent);
}
.menu-filter-pill.active .menu-filter-count {
  background: rgba(255, 255, 255, 0.24);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.28);
}
.menu-filter-pill--more {
  border-style: dashed;
  color: var(--microsite-primary, #5C308F);
}
.menu-filter-pill:hover {
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 10%, var(--microsite-surface));
  border-color: var(--microsite-primary, #5C308F);
  color: var(--microsite-primary, #5C308F);
}
.menu-filter-pill.active {
  background: var(--microsite-primary, #5C308F);
  border-color: var(--microsite-primary, #5C308F);
  color: #fff;
}
.menu-category-picker {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--microsite-border);
}
.menu-category-search-wrap {
  position: relative;
  margin-bottom: 0.65rem;
}
.menu-category-search-icon {
  position: absolute;
  left: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1rem;
  height: 1rem;
  color: var(--microsite-text-muted, #6B7280);
}
.menu-category-search {
  width: 100%;
  padding: 0.45rem 0.65rem 0.45rem 2.1rem;
  border-radius: 10px;
  border: 1px solid var(--microsite-border);
  background: var(--microsite-surface, #fff);
  color: var(--microsite-text, #1F1B24);
  font-size: 0.88rem;
}
.menu-category-search::placeholder {
  color: var(--microsite-text-muted, #6B7280);
}
.menu-category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
  gap: 0.45rem;
  max-height: 12rem;
  overflow-y: auto;
  padding-right: 0.15rem;
}
.menu-category-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
  padding: 0.4rem 0.55rem;
  border-radius: 8px;
  border: 1px solid var(--microsite-border);
  background: var(--microsite-surface, #fff);
  color: var(--microsite-text, #1F1B24);
  font-size: 0.8rem;
  cursor: pointer;
  text-align: left;
}
.menu-category-option.active {
  border-color: var(--microsite-primary, #5C308F);
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 12%, var(--microsite-surface));
  color: var(--microsite-primary, #5C308F);
  font-weight: 600;
}
.menu-category-option-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-category-option-count {
  flex-shrink: 0;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 12%, var(--microsite-surface, #fff));
  color: var(--kkoo-primary-text, #5C308F);
  border: 1px solid color-mix(in srgb, var(--microsite-primary, #5C308F) 16%, transparent);
}
.menu-category-option.active .menu-category-option-count {
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.25);
}

.menu-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 1.35rem;
  overflow: hidden;
  background: color-mix(in srgb, var(--microsite-surface, #fff) 88%, var(--microsite-primary, #5C308F) 12%);
  border: 1px solid color-mix(in srgb, var(--microsite-primary, #5C308F) 14%, transparent);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.65) inset,
    0 18px 40px color-mix(in srgb, var(--microsite-primary, #5C308F) 12%, transparent);
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  animation: menuCardIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--card-i, 0) * 0.05s);
}
@keyframes menuCardIn {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.menu-card:hover {
  transform: translateY(-6px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.75) inset,
    0 28px 56px color-mix(in srgb, var(--microsite-primary, #5C308F) 22%, transparent);
}
.business-microsite.microsite--dark .menu-card {
  background: color-mix(in srgb, var(--microsite-surface, #1c1822) 92%, var(--microsite-primary, #5C308F) 8%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 20px 48px rgba(0, 0, 0, 0.45);
}
.menu-card-visual {
  cursor: pointer;
}
.menu-card-image-wrap {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background:
    radial-gradient(circle at 20% 15%, color-mix(in srgb, var(--microsite-accent, #F7A829) 22%, transparent), transparent 42%),
    var(--microsite-bg, #f5f5f5);
}
.business-microsite.microsite--dark .menu-card-image-wrap {
  background:
    radial-gradient(circle at 20% 15%, color-mix(in srgb, var(--microsite-accent, #F7A829) 18%, transparent), transparent 42%),
    #252030;
}
.menu-card-image-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.02) 0%,
    rgba(0, 0, 0, 0) 35%,
    rgba(0, 0, 0, 0.55) 100%
  );
  pointer-events: none;
  transition: opacity 0.35s ease;
}
.menu-card:hover .menu-card-image-veil {
  opacity: 0.92;
}
.menu-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1.02);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.menu-card:hover .menu-card-image {
  transform: scale(1.08);
}
.menu-card-category {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 2;
  max-width: calc(100% - 1.5rem);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #fff;
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 78%, #000 22%);
  backdrop-filter: blur(8px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}
.menu-card-price-tag {
  position: absolute;
  left: 0.75rem;
  bottom: 0.75rem;
  z-index: 2;
  padding: 0.35rem 0.7rem;
  border-radius: 0.75rem;
  font-family: var(--kkoo-font-primary, 'Poppins', sans-serif);
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--microsite-primary, #5C308F);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
}
.business-microsite.microsite--dark .menu-card-price-tag {
  color: #fff;
  background: rgba(15, 8, 23, 0.82);
}
.menu-card-quick {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  z-index: 3;
  display: flex;
  gap: 0.45rem;
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.35s ease,
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.menu-card:hover .menu-card-quick,
.menu-card:focus-within .menu-card-quick {
  opacity: 1;
  transform: translateY(0);
}
.menu-card-quick-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 2.35rem;
  padding: 0 0.85rem;
  border: none;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #fff;
  background: var(--microsite-primary, #5C308F);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}
.menu-card-quick-btn:hover {
  transform: translateY(-2px);
  color: #fff;
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 85%, #000 15%);
}
.menu-card-quick-btn--ghost {
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.22);
}
.menu-card-quick-btn .iconify {
  width: 1.05rem;
  height: 1.05rem;
}
.menu-card-meta {
  padding: 0.9rem 1rem 1rem;
}
.menu-card-meta-top {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.menu-card-meta-copy {
  cursor: pointer;
  min-width: 0;
}
.menu-card-price-inline {
  flex-shrink: 0;
  font-family: var(--kkoo-font-primary, 'Poppins', sans-serif);
  font-size: 1.025rem;
  font-weight: 800;
  color: var(--kkoo-primary-text, #5C308F);
  line-height: 1.25;
  text-align: right;
}
.menu-card-row-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.45rem;
  flex-shrink: 0;
}
@media (max-width: 767px) {
  .menu-card-quick {
    opacity: 1;
    transform: none;
  }
}
/* Ensure muted/secondary text is readable in both themes */
.business-microsite .text-muted {
  color: var(--microsite-text-muted, #6B7280) !important;
}
.menu-card-image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--microsite-primary, #5C308F) 15%, var(--microsite-surface, #fff)) 0%,
    color-mix(in srgb, var(--microsite-bg) 88%, var(--microsite-surface, #fff) 12%) 100%
  );
}
.menu-card-placeholder-icon {
  width: 3rem;
  height: 3rem;
  color: var(--microsite-primary, #5C308F);
  opacity: 0.7;
}
.menu-card-rating {
  display: flex;
  gap: 2px;
  margin-bottom: 0.35rem;
}
.menu-card-star {
  width: 1rem;
  height: 1rem;
  color: #e5e7eb;
}
.menu-card-star.filled {
  color: var(--microsite-accent, #F7A829);
}
.menu-card-title {
  font-family: var(--kkoo-font-primary, 'Poppins', sans-serif);
  font-size: clamp(1rem, 0.4vw + 0.92rem, 1.12rem);
  font-weight: 800;
  margin: 0 0 0.35rem;
  line-height: 1.25;
  letter-spacing: normal;
  color: var(--microsite-text, #1F1B24);
}
.menu-card-desc {
  font-size: 0.9375rem;
  font-weight: 500;
  margin: 0;
  line-height: 1.55;
  color: var(--microsite-text-muted, #6B7280);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.microsite-results-count,
.microsite-cta-desc {
  color: var(--microsite-text-muted, #6B7280);
}

/* Product detail modal */
.microsite-detail-overlay {
  position: fixed;
  inset: 0;
  z-index: 1050;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.5);
  overflow-y: auto;
}
.microsite-detail-modal {
  position: relative;
  width: 100%;
  max-width: 560px;
  max-height: calc(100vh - 2rem);
  background: #fff;
  color: #1F1B24;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.microsite-detail-overlay.microsite--dark .microsite-detail-modal {
  background: #1c1822;
  color: #EDE9F5;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}
.microsite-detail-overlay.microsite--dark .microsite-detail-title,
.microsite-detail-overlay.microsite--dark .microsite-detail-desc {
  color: #EDE9F5;
}
.microsite-detail-overlay.microsite--dark .microsite-detail-body .text-muted {
  color: #CAC4D6 !important;
}
.microsite-detail-overlay.microsite--dark .microsite-detail-image-wrap {
  background: #252030;
}
.microsite-detail-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 2;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: none;
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.microsite-detail-close:hover {
  background: rgba(0, 0, 0, 0.6);
}
.microsite-detail-close .iconify {
  width: 1.4rem;
  height: 1.4rem;
}
.microsite-detail-content {
  overflow-y: auto;
  display: grid;
  grid-template-columns: 1fr;
}
@media (min-width: 576px) {
  .microsite-detail-content {
    grid-template-columns: 1fr 1fr;
  }
}
.microsite-detail-image-wrap {
  aspect-ratio: 1;
  background: #f5f5f5;
}
.microsite-detail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.microsite-detail-image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--microsite-primary, #5C308F) 15%, var(--microsite-surface, #fff)) 0%,
    color-mix(in srgb, var(--microsite-bg) 88%, var(--microsite-surface, #fff) 12%) 100%
  );
}
.microsite-detail-placeholder-icon {
  width: 4rem;
  height: 4rem;
  color: var(--microsite-primary, #5C308F);
  opacity: 0.7;
}
.microsite-detail-body {
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
}
.microsite-detail-title {
  font-size: 1.35rem;
  font-weight: 800;
  margin: 0 0 0.35rem 0;
  color: var(--microsite-text, #1F1B24);
  line-height: 1.25;
}
.microsite-detail-category {
  margin: 0 0 0.5rem 0;
}
.microsite-detail-rating {
  display: flex;
  gap: 2px;
}
.microsite-detail-rating .menu-card-star {
  width: 1rem;
  height: 1rem;
  color: #e5e7eb;
}
.microsite-detail-rating .menu-card-star.filled {
  color: var(--microsite-accent, #F7A829);
}
.microsite-detail-desc {
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.6;
  margin: 0 0 1rem 0;
  flex: 1;
}
.microsite-detail-price {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--kkoo-primary-text, #5C308F);
  margin-bottom: 1rem;
}
.microsite-detail-actions {
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;
  align-items: center;
}
.microsite-detail-actions .menu-card-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}
.microsite-detail-actions .menu-card-btn-order {
  background: var(--microsite-primary, #5C308F);
  color: #fff;
}
.microsite-detail-actions .menu-card-btn-view {
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 12%, var(--microsite-surface, #fff));
  color: var(--microsite-primary, #5C308F);
}

.checkout-explainer {
  padding: 1.5rem;
  border-radius: 1.75rem;
  border: 1px solid var(--microsite-border);
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--microsite-accent, #F7A829) 18%, transparent) 0%, transparent 28%),
    linear-gradient(180deg, color-mix(in srgb, var(--microsite-surface) 92%, var(--microsite-primary, #5C308F) 8%), var(--microsite-surface));
  box-shadow: 0 18px 50px rgba(26, 18, 36, 0.08);
}

.commerce-model {
  margin-bottom: 1.6rem;
}

.checkout-explainer__header {
  max-width: 42rem;
  margin-bottom: 1.25rem;
}

.checkout-explainer__eyebrow {
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-primary-text, #5C308F);
}

.checkout-explainer__title {
  font-size: clamp(1.45rem, 2vw, 2rem);
  font-weight: 800;
  line-height: 1.18;
  color: var(--microsite-text, #1F1B24);
}

.checkout-explainer__copy {
  color: var(--microsite-text-muted, #6B7280);
  line-height: 1.7;
}

.checkout-explainer__grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 768px) {
  .checkout-explainer__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.checkout-explainer__card {
  padding: 1.15rem;
  border-radius: 1.25rem;
  border: 1px solid var(--microsite-border);
  background: color-mix(in srgb, var(--microsite-surface, #fff) 92%, var(--microsite-bg) 8%);
}

.checkout-explainer__index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 18%, var(--microsite-surface, #fff));
  color: var(--microsite-primary-soft, var(--microsite-primary, #5C308F));
  font-weight: 800;
  font-size: 0.82rem;
  margin-bottom: 0.85rem;
}

.checkout-explainer__card h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: var(--microsite-text, #1F1B24);
}

.checkout-explainer__card p {
  margin: 0;
  color: var(--microsite-text-muted, #6B7280);
  line-height: 1.65;
  font-size: 0.92rem;
}

/* Microsite footer */
.microsite-footer {
  margin-top: 2rem;
  padding: 1.25rem 0 1.5rem;
  border-top: 1px solid var(--microsite-border);
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 6%, var(--microsite-bg));
}
.microsite-footer__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem 1.5rem;
}
.microsite-footer__brand {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
  min-width: 0;
}
.microsite-footer-tagline {
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--microsite-text-muted, #6B7280);
  margin: 0;
  max-width: 28rem;
}
.microsite-footer-powered {
  font-size: 0.84rem;
  color: var(--microsite-text-muted, #6B7280);
  margin: 0;
}
.microsite-footer-apps-label {
  display: block;
  width: 100%;
  margin-bottom: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--microsite-text-muted, #6B7280);
}
.microsite-footer-version {
  display: inline-flex;
  align-items: center;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--kkoo-primary-text, #5C308F);
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 10%, var(--microsite-surface, #fff));
  border: 1px solid color-mix(in srgb, var(--microsite-primary, #5C308F) 18%, transparent);
}
@media (max-width: 767px) {
  .microsite-footer__inner {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }
  .microsite-footer__brand {
    justify-content: center;
  }
}
.microsite-footer-brand {
  color: var(--microsite-text, #1F1B24);
  font-weight: 600;
}
.business-microsite.microsite--dark .microsite-footer-brand {
  color: var(--microsite-text, #EDE9F5);
}
.microsite-footer-apps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  max-width: 22rem;
}
@media (max-width: 767px) {
  .microsite-footer-apps {
    justify-content: center;
    max-width: none;
  }
  .microsite-footer-tagline {
    max-width: none;
  }
}
.microsite-footer-btn--soft {
  background: color-mix(in srgb, var(--microsite-accent, #F7A829) 10%, var(--microsite-surface, #fff));
  border-color: color-mix(in srgb, var(--microsite-accent, #F7A829) 28%, transparent);
  color: var(--microsite-text, #1F1B24);
}
.microsite-footer-btn--soft:hover {
  background: color-mix(in srgb, var(--microsite-accent, #F7A829) 18%, var(--microsite-surface));
  border-color: var(--microsite-accent, #F7A829);
  color: var(--microsite-text, #1F1B24);
}
.microsite-footer-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  background: var(--microsite-surface, #fff);
  color: var(--microsite-primary, #5C308F);
  border: 1px solid var(--microsite-border);
  transition: background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}
.microsite-footer-btn:hover {
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 14%, var(--microsite-surface));
  border-color: var(--microsite-primary, #5C308F);
  color: var(--microsite-primary, #5C308F);
}
.business-microsite.microsite--dark .microsite-footer-btn {
  background: var(--microsite-surface);
  color: var(--microsite-text, #EDE9F5);
  border-color: var(--microsite-border);
}
.business-microsite.microsite--dark .microsite-footer-btn:hover {
  background: color-mix(in srgb, var(--microsite-primary, #5C308F) 25%, var(--microsite-surface));
  border-color: var(--microsite-primary, #5C308F);
  color: var(--microsite-accent, #F7A829);
}

/* —— Dark mode: fix low-contrast text & Bootstrap controls —— */
.business-microsite.microsite--dark .btn-outline-secondary {
  color: var(--microsite-text) !important;
  border-color: color-mix(in srgb, var(--microsite-text) 30%, transparent) !important;
  background-color: color-mix(in srgb, var(--microsite-surface) 90%, transparent) !important;
}
.business-microsite.microsite--dark .btn-outline-secondary:hover,
.business-microsite.microsite--dark .btn-outline-secondary:focus {
  color: var(--microsite-text) !important;
  border-color: var(--microsite-primary-soft, var(--microsite-primary)) !important;
  background-color: color-mix(in srgb, var(--microsite-primary) 20%, var(--microsite-surface)) !important;
}
.business-microsite.microsite--dark .btn-outline-primary {
  color: var(--microsite-primary-soft, var(--microsite-primary)) !important;
  border-color: color-mix(in srgb, var(--microsite-primary) 65%, #fff) !important;
  background-color: color-mix(in srgb, var(--microsite-primary) 12%, var(--microsite-surface)) !important;
}
.business-microsite.microsite--dark .btn-outline-primary:hover {
  color: var(--microsite-text) !important;
  background-color: var(--microsite-primary) !important;
  border-color: var(--microsite-primary) !important;
}
.business-microsite.microsite--dark .menu-layout-controls .btn-group .btn-outline-secondary {
  color: var(--microsite-text) !important;
  background-color: color-mix(in srgb, var(--microsite-surface) 92%, transparent) !important;
}
.business-microsite.microsite--dark .menu-layout-controls .btn-group .btn-outline-secondary:hover {
  color: var(--microsite-primary-soft, var(--microsite-primary)) !important;
}
.business-microsite.microsite--dark .menu-filter-select,
.business-microsite.microsite--dark .menu-search-input,
.business-microsite.microsite--dark .menu-category-search {
  color-scheme: dark;
}
.business-microsite.microsite--dark .checkout-explainer {
  background:
    radial-gradient(circle at top right, color-mix(in srgb, var(--microsite-accent, #F7A829) 14%, transparent) 0%, transparent 28%),
    linear-gradient(180deg, color-mix(in srgb, var(--microsite-surface) 96%, var(--microsite-primary) 4%), var(--microsite-surface));
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
}
.business-microsite.microsite--dark .checkout-explainer__card {
  background: color-mix(in srgb, var(--microsite-surface) 94%, var(--microsite-bg) 6%);
}
.business-microsite.microsite--dark .checkout-explainer__index {
  background: color-mix(in srgb, var(--microsite-primary) 28%, var(--microsite-surface));
  color: var(--microsite-primary-soft, var(--microsite-primary));
}
.business-microsite.microsite--dark .menu-section-title-accent,
.business-microsite.microsite--dark .promo-chip-code,
.business-microsite.microsite--dark .referral-chip-code {
  color: var(--microsite-primary-soft, var(--microsite-primary));
}
.business-microsite.microsite--dark .microsite-header__kicker {
  color: color-mix(in srgb, var(--microsite-accent, #F7A829) 80%, #fff);
}
.business-microsite.microsite--dark .microsite-header__title,
.business-microsite.microsite--dark .microsite-bio {
  color: #fff;
}
.business-microsite.microsite--dark .menu-card-image-placeholder,
.business-microsite.microsite--dark .microsite-detail-image-placeholder {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--microsite-primary) 24%, var(--microsite-surface)) 0%,
    color-mix(in srgb, var(--microsite-bg) 90%, var(--microsite-surface) 10%) 100%
  );
}
.business-microsite.microsite--dark .microsite-detail-image-wrap {
  background: color-mix(in srgb, var(--microsite-surface) 88%, #000 12%);
}
.business-microsite.microsite--dark .microsite-theme-toggle {
  color: var(--microsite-text-muted);
}
.business-microsite.microsite--dark .microsite-theme-toggle:hover {
  color: var(--microsite-primary-soft, var(--microsite-primary));
}
.business-microsite.microsite--dark h1,
.business-microsite.microsite--dark h2,
.business-microsite.microsite--dark h3,
.business-microsite.microsite--dark h4 {
  color: var(--microsite-text);
}
.business-microsite.microsite--dark .menu-filter-pill:not(.active) {
  color: var(--microsite-text);
}
.business-microsite.microsite--dark .menu-filter-pill:hover:not(.active) {
  color: var(--microsite-primary-soft, var(--microsite-primary));
}
.business-microsite.microsite--dark .menu-filter-pill:not(.active) .menu-filter-count,
.business-microsite.microsite--dark .menu-category-option:not(.active) .menu-category-option-count {
  background: color-mix(in srgb, var(--microsite-primary) 24%, var(--microsite-surface));
  color: var(--microsite-text);
  border-color: color-mix(in srgb, var(--microsite-primary) 30%, transparent);
}
.business-microsite.microsite--dark .microsite-footer-btn--soft {
  color: var(--microsite-text);
}
</style>
