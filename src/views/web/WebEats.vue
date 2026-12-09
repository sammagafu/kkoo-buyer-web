<template>
  <div class="buyer-xp buyer-xp--wide eats-main">
    <header v-if="viewMode === 'directory'" class="buyer-page-head">
      <div class="kkoo-page-head-row">
        <div>
          <h1 class="buyer-page-head__title">{{ t('buyerXp.eats.title') }}</h1>
          <p class="buyer-page-head__meta">{{ t('buyerXp.eats.meta') }}</p>
        </div>
        <BuyerViewModeToggle v-model="eatsLayout" />
      </div>
      <BuyerSearchBar v-model="searchTerm" :placeholder="t('buyerXp.eats.searchPlaceholder')" />
    </header>

    <header v-else class="buyer-page-head">
      <div class="buyer-page-head__row">
        <button type="button" class="buyer-page-head__back" :aria-label="t('buyerXp.eats.backToRestaurants')" @click="backToDirectory">
          <Icon icon="solar:arrow-left-linear" />
        </button>
        <div>
          <h1 class="buyer-page-head__title">{{ activeRestaurant?.business_name || t('buyerXp.common.restaurantFallback') }}</h1>
          <p v-if="activeRestaurantMeta" class="buyer-page-head__meta">{{ activeRestaurantMeta }}</p>
        </div>
      </div>
    </header>

    <BuyerFulfillmentBar
      v-if="viewMode === 'menu'"
      v-model="fulfillmentMode"
      :modes="fulfillmentModes"
      :label="t('buyerXp.eats.fulfillmentLabel')"
      :hint="fulfillmentHint"
    />

    <div v-if="viewMode === 'menu' && fulfillmentMode === 'delivery' && activeRestaurant" class="fulfillment-action">
      <Icon icon="solar:scooter-bold" class="fulfillment-action__icon" aria-hidden="true" />
      <div class="fulfillment-action__copy">
        <p class="fulfillment-action__title">{{ t('buyerXp.common.riderDeliveryTitle') }}</p>
        <p class="fulfillment-action__text">
          {{ t('buyerXp.eats.riderDeliveryCopy', { store: activeRestaurant.business_name || t('buyerXp.common.restaurantFallback') }) }}
        </p>
      </div>
      <RouterLink :to="rideLink" class="fulfillment-action__btn">{{ t('buyerXp.common.requestBoda') }}</RouterLink>
    </div>

    <BuyerTableBookingPanel
      v-if="viewMode === 'menu' && fulfillmentMode === 'dine_in' && activeRestaurant"
      :seller-user-id="activeRestaurant.user_id ?? null"
      :restaurant-name="activeRestaurant.business_name"
    />

    <section
      v-if="viewMode === 'directory'"
      class="buyer-venue-list"
      :class="{ 'buyer-venue-list--rows': eatsLayout === 'list' }"
      aria-label="Restaurants"
    >
      <p v-if="loadingRestaurants" class="shop-products__status">{{ t('buyerXp.eats.loadingRestaurants') }}</p>
      <p v-else-if="restaurantError" class="shop-products__status shop-products__status--error">{{ restaurantError }}</p>
      <BuyerEmptyState
        v-else-if="!filteredRestaurants.length"
        size="page"
        tone="eats"
        :eyebrow="t('buyerXp.eats.emptyEyebrow')"
        :title="t('buyerXp.eats.emptyTitle')"
        :message="t('buyerXp.eats.emptyMessage')"
        :hints="[t('buyerXp.eats.emptyHint1'), t('buyerXp.eats.emptyHint2'), t('buyerXp.eats.emptyHint3')]"
        icon="solar:chef-hat-bold"
      >
        <template #action>
          <RouterLink :to="{ name: 'buyer.search' }" class="buyer-empty__cta">{{ t('buyerXp.nav.search') }}</RouterLink>
          <RouterLink :to="{ name: 'buyer.grocery' }" class="buyer-empty__cta buyer-empty__cta--secondary">{{ t('buyerXp.nav.groceries') }}</RouterLink>
        </template>
      </BuyerEmptyState>
      <BuyerVenueCard
        v-for="restaurant in filteredRestaurants"
        :key="entryKey(restaurant)"
        :layout="eatsLayout"
        :name="restaurant.business_name || t('buyerXp.common.restaurantFallback')"
        :address="restaurant.business_address"
        :meta="restaurantMeta(restaurant)"
        :image-url="venueImageUrl(restaurant)"
        :image-is-logo="venueImageIsLogo(restaurant)"
        kind="restaurant"
        icon="solar:chef-hat-bold"
        :send-to="sendLink(restaurant)"
        :ride-to="rideLinkFor(restaurant)"
        :detail-to="venueDetailLink('eats', restaurant.seller_id ?? restaurant.user_id ?? '')"
      />
    </section>

    <section v-else class="shop-products" aria-label="Menu">
      <div v-if="!loadingMenu && !menuError && displayMenuItems.length" class="kkoo-catalog-toolbar">
        <span class="kkoo-catalog-toolbar__count">{{ displayMenuItems.length }} {{ displayMenuItems.length === 1 ? 'dish' : 'dishes' }}</span>
        <BuyerViewModeToggle v-model="eatsMenuLayout" compact />
      </div>
      <p v-if="loadingMenu" class="shop-products__status">{{ t('buyerXp.eats.loadingMenu') }}</p>
      <p v-else-if="menuError" class="shop-products__status shop-products__status--error">{{ menuError }}</p>
      <BuyerEmptyState
        v-else-if="!displayMenuItems.length"
        size="page"
        tone="eats"
        :title="t('buyerXp.eats.emptyMenuTitle')"
        :message="t('buyerXp.eats.emptyMenuMessage')"
        icon="solar:bowl-bold"
      >
        <template #action>
          <RouterLink :to="{ name: 'buyer.eats' }" class="buyer-empty__cta">{{ t('buyerXp.eats.backToRestaurants') }}</RouterLink>
        </template>
      </BuyerEmptyState>

      <div v-else class="shop-product-grid shop-product-grid--four" :class="{ 'shop-product-grid--list': eatsMenuLayout === 'list' }">
        <BuyerStoreProductCard
          v-for="item in displayMenuItems"
          :key="String(item.id)"
          :layout="eatsMenuLayout"
          :title="item.title"
          :description="item.description"
          :price-label="formatPrice(item.price ?? item.base_price ?? item.discount_price)"
          :image-url="menuItemImage(item)"
          :category-label="item.skus?.length ? t('buyerXp.common.ready') : undefined"
          :product-id="item.id"
          :product-slug="item.slug"
          :disabled="!item.skus?.length"
          :adding="adding"
          :allow-preorder="Boolean(item.allow_preorder)"
          :purchase-mode="item.purchase_mode"
          @add="(qty) => addToCart(item, qty)"
          @open="openProduct(item)"
        />
      </div>

      <p v-if="addMessage" class="buyer-xp-toast buyer-xp-toast--ok">{{ addMessage }}</p>
      <p v-if="addError" class="buyer-xp-toast buyer-xp-toast--err">{{ addError }}</p>
    </section>

    <footer v-if="viewMode === 'menu' && showFooterActions" class="eats-footer-actions">
      <RouterLink v-if="fulfillmentMode === 'delivery'" :to="rideLink" class="eats-footer-actions__primary">
        <Icon icon="solar:scooter-bold" aria-hidden="true" />
        {{ t('buyerXp.common.requestBodaFooter') }}
      </RouterLink>
      <RouterLink :to="checkoutLink" class="eats-footer-actions__secondary">
        <Icon icon="solar:cart-large-2-bold" aria-hidden="true" />
        {{ fulfillmentMode === 'dine_in' ? t('buyerXp.eats.preOrderCheckout') : t('buyerXp.common.checkout') }}
      </RouterLink>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import {
  superAppApi,
  type RestaurantListItem,
  type RestaurantMenuItem,
  type RestaurantMenuResponse,
} from '@/api/superApp'
import { useAddToCart } from '@/composables/useAddToCart'
import { useInShopFulfillment } from '@/composables/useInShopFulfillment'
import { buildCheckoutLink, buildRideLink } from '@/utils/fulfillmentLinks'
import BuyerFulfillmentBar from '@/components/buyer/BuyerFulfillmentBar.vue'
import BuyerTableBookingPanel from '@/components/buyer/BuyerTableBookingPanel.vue'
import BuyerStoreProductCard from '@/components/buyer/BuyerStoreProductCard.vue'
import BuyerSearchBar from '@/components/buyer/experience/BuyerSearchBar.vue'
import BuyerVenueCard from '@/components/buyer/experience/BuyerVenueCard.vue'
import BuyerEmptyState from '@/components/buyer/experience/BuyerEmptyState.vue'
import BuyerViewModeToggle from '@/components/buyer/experience/BuyerViewModeToggle.vue'
import { useCatalogViewMode } from '@/composables/useCatalogViewMode'
import { resolveAssetUrl, venueImageIsLogo, venueImageUrl } from '@/utils/assetUrl'
import { venueDetailLink } from '@/utils/buyerDetailLinks'
import { formatApiError } from '@/utils/formatApiError'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { adding, addError, addMessage, addProduct: addProductToCart } = useAddToCart()
const { viewMode: eatsLayout } = useCatalogViewMode('eats-directory', 'grid')
const { viewMode: eatsMenuLayout } = useCatalogViewMode('eats-menu', 'grid')

const restaurants = ref<RestaurantListItem[]>([])
const menuItems = ref<RestaurantMenuItem[]>([])
const activeRestaurantId = ref<number | string | null>(null)
const viewMode = ref<'directory' | 'menu'>('directory')
const loadingRestaurants = ref(false)
const loadingMenu = ref(false)
const restaurantError = ref('')
const menuError = ref('')
const searchTerm = ref('')
const { fulfillmentMode } = useInShopFulfillment()
const hasCartItems = ref(false)

const fulfillmentModes = computed(() => [
  { id: 'dine_in' as const, label: t('buyerXp.eats.dineIn'), icon: 'solar:chair-2-bold' },
  { id: 'pickup' as const, label: t('buyerXp.eats.pickup'), icon: 'solar:bag-3-bold' },
  { id: 'delivery' as const, label: t('buyerXp.eats.deliver'), icon: 'solar:scooter-bold' },
])

const activeRestaurant = computed(() =>
  restaurants.value.find((r) => r.seller_id === activeRestaurantId.value) ?? null,
)

const filteredRestaurants = computed(() => {
  if (!searchTerm.value) return restaurants.value
  const term = searchTerm.value.toLowerCase()
  return restaurants.value.filter((r) => (r.business_name || '').toLowerCase().includes(term))
})

const displayMenuItems = computed(() => {
  if (!searchTerm.value || viewMode.value === 'directory') return menuItems.value
  const term = searchTerm.value.toLowerCase()
  return menuItems.value.filter(
    (item) =>
      (item.title || '').toLowerCase().includes(term) ||
      (item.description || '').toLowerCase().includes(term),
  )
})

const activeRestaurantMeta = computed(() => {
  const r = activeRestaurant.value
  if (!r) return ''
  return restaurantMeta(r)
})

function restaurantMeta(r: RestaurantListItem) {
  const parts: string[] = []
  if (r.prep_time_minutes) parts.push(`${r.prep_time_minutes} min`)
  if (r.opening_hours) parts.push(r.opening_hours)
  if (r.average_rating) parts.push(`★ ${r.average_rating.toFixed(1)}`)
  return parts.join(' · ')
}

const fulfillmentHint = computed(() => {
  if (fulfillmentMode.value === 'dine_in') return t('buyerXp.eats.dineInHint')
  if (fulfillmentMode.value === 'delivery') return t('buyerXp.eats.deliveryHint')
  return t('buyerXp.eats.pickupHint')
})

const rideLink = computed(() =>
  buildRideLink({
    pickup: activeRestaurant.value?.business_address,
    notes: `Food delivery from ${activeRestaurant.value?.business_name || 'restaurant'}`,
    vehicleType: 'boda',
  }),
)

const checkoutLink = computed(() => buildCheckoutLink(fulfillmentMode.value))

const showFooterActions = computed(
  () => hasCartItems.value || fulfillmentMode.value === 'delivery' || fulfillmentMode.value === 'dine_in',
)

function entryKey(item: RestaurantListItem) {
  return String(item.seller_id || item.user_id || Math.random())
}

function sendLink(r: RestaurantListItem) {
  return {
    name: 'buyer.send',
    query: { store: r.business_name, seller_id: r.seller_id ?? r.user_id, category: 'food' },
  }
}

function rideLinkFor(r: RestaurantListItem) {
  return buildRideLink({
    pickup: r.business_address,
    notes: `Food from ${r.business_name || 'restaurant'}`,
    vehicleType: 'boda',
  })
}

function openProduct(item: RestaurantMenuItem) {
  if (!item.id) return
  void router.push({ name: 'buyer.product', params: { id: String(item.id) } })
}

function openRestaurant(r: RestaurantListItem) {
  const sid = r.seller_id ?? r.user_id
  if (!sid) return
  void router.push(venueDetailLink('eats', sid))
}

function backToDirectory() {
  viewMode.value = 'directory'
  activeRestaurantId.value = null
  menuItems.value = []
}

async function loadRestaurants() {
  loadingRestaurants.value = true
  restaurantError.value = ''
  try {
    const { data } = await superAppApi.getRestaurants({ limit: 24 })
    restaurants.value = data?.results ?? []
  } catch (e) {
    restaurantError.value = formatApiError(e, t('buyerXp.common.couldNotLoad'))
  } finally {
    loadingRestaurants.value = false
  }
}

async function selectRestaurant(r: RestaurantListItem) {
  activeRestaurantId.value = r.seller_id ?? r.user_id ?? null
  await loadMenu()
}

async function loadMenu() {
  if (!activeRestaurantId.value) {
    menuItems.value = []
    return
  }
  loadingMenu.value = true
  addMessage.value = ''
  addError.value = ''
  menuError.value = ''
  try {
    const { data } = await superAppApi.getRestaurantMenu(activeRestaurantId.value)
    menuItems.value = flattenMenu(data)
  } catch (e) {
    menuError.value = formatApiError(e, t('buyerXp.common.couldNotLoad'))
  } finally {
    loadingMenu.value = false
  }
}

function flattenMenu(data: RestaurantMenuResponse): RestaurantMenuItem[] {
  const items: RestaurantMenuItem[] = []
  for (const cat of data.categories ?? []) {
    for (const p of cat.products ?? []) {
      items.push({ ...p })
    }
  }
  return items
}

function formatPrice(val?: number | null) {
  if (val == null) return '—'
  return new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(val)
}

function menuItemImage(item: RestaurantMenuItem) {
  return resolveAssetUrl(item.cover_image) ?? null
}

async function addToCart(item: RestaurantMenuItem, quantity = 1) {
  const skuId = item.skus?.[0]?.id
  if (!skuId && !item.id) {
    addError.value = t('buyerXp.common.unavailable')
    return
  }
  const ok = await addProductToCart({
    id: item.id,
    title: item.title,
    base_price: item.base_price ?? item.price,
    skus: item.skus,
    primary_media_url: item.cover_image,
  }, quantity)
  if (!ok) return
  hasCartItems.value = true
}

onMounted(() => {
  const q = String(route.query.q ?? '').trim()
  if (q) searchTerm.value = q
  const mode = String(route.query.fulfillment ?? '').trim()
  if (mode === 'dine_in' || mode === 'delivery' || mode === 'pickup') {
    fulfillmentMode.value = mode
  }
  const sellerId = route.query.seller_id ?? route.query.store_id
  if (sellerId) {
    void router.replace(venueDetailLink('eats', String(sellerId), {
      ...(q ? { q } : {}),
      ...(mode ? { fulfillment: mode } : {}),
    }))
    return
  }
  void loadRestaurants()
})
</script>
