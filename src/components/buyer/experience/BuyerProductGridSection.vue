<template>
  <div>
    <div v-if="showToggleRow" class="kkoo-catalog-toolbar">
      <span class="kkoo-catalog-toolbar__count">{{ products.length }} {{ products.length === 1 ? 'item' : 'items' }}</span>
      <BuyerViewModeToggle v-model="internalViewMode" compact />
    </div>

    <p v-if="loading" class="shop-products__status">{{ t('buyerXp.products.loading') }}</p>
    <p v-else-if="error" class="shop-products__status shop-products__status--error">{{ error }}</p>
    <BuyerEmptyState
      v-else-if="!products.length"
      :size="layout === 'popular-row' ? 'compact' : emptySize"
      :flush="layout === 'popular-row'"
      :tone="emptyTone"
      :eyebrow="emptyEyebrow"
      :title="emptyTitleResolved"
      :message="emptyMessageResolved"
      :icon="emptyIcon"
    >
      <template v-if="showEmptyAction" #action>
        <RouterLink :to="{ name: 'buyer.search' }" class="buyer-empty__cta">{{ t('buyerXp.nav.search') }}</RouterLink>
        <RouterLink :to="{ name: 'buyer.eats' }" class="buyer-empty__cta buyer-empty__cta--secondary">{{ t('buyerXp.nav.eats') }}</RouterLink>
      </template>
    </BuyerEmptyState>
    <div
      v-else
      class="shop-product-grid"
      :class="{
        'shop-product-grid--popular-row': layout === 'popular-row',
        'shop-product-grid--list': effectiveLayout === 'list',
        'shop-product-grid--four': columns === 'four',
      }"
    >
      <BuyerStoreProductCard
        v-for="prod in products"
        :key="productKey(prod)"
        :layout="effectiveLayout"
        :title="prod.title"
        :description="layout === 'popular-row' ? undefined : prod.description"
        :price-label="formatPrice(effectivePrice(prod))"
        :compare-at-label="compareAtLabel(prod)"
        :discount-percent="discountPercent(prod)"
        :image-url="productImage(prod)"
        :store-label="showStoreLabel ? prod.store_name : undefined"
        :product-id="prod.id"
        :product-slug="prod.slug"
        :disabled="!prod.skus?.length"
        :adding="adding"
        :allow-preorder="Boolean(prod.allow_preorder)"
        :purchase-mode="prod.purchase_mode"
        :rating="productRating(prod)"
        :review-count="productReviewCount(prod)"
        @add="(qty) => $emit('add', prod, qty)"
        @open="openProduct(prod)"
      />
    </div>
    <p v-if="message" class="buyer-xp-toast buyer-xp-toast--ok">{{ message }}</p>
    <p v-if="addError" class="buyer-xp-toast buyer-xp-toast--err">{{ addError }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BuyerStoreProductCard from '@/components/buyer/BuyerStoreProductCard.vue'
import BuyerEmptyState from '@/components/buyer/experience/BuyerEmptyState.vue'
import BuyerViewModeToggle from '@/components/buyer/experience/BuyerViewModeToggle.vue'
import { useCatalogViewMode, type CatalogViewMode } from '@/composables/useCatalogViewMode'
import { resolveAssetUrl } from '@/utils/assetUrl'

const router = useRouter()
const { t } = useI18n()

export type GridProduct = {
  id?: number
  slug?: string
  title?: string
  description?: string
  price?: number
  base_price?: number
  discount_price?: number
  cover_image?: string
  image_url?: string
  photos?: Array<{ url?: string; is_primary?: boolean }>
  skus?: { id?: number }[]
  store_name?: string
  store_id?: number | string
  allow_preorder?: boolean
  purchase_mode?: string
  rating?: number
  average_rating?: number
  review_count?: number
}

const props = withDefaults(
  defineProps<{
    products: GridProduct[]
    loading?: boolean
    error?: string
    message?: string
    addError?: string
    adding?: boolean
    showStoreLabel?: boolean
    layout?: 'default' | 'popular-row'
    cardLayout?: CatalogViewMode
    showViewToggle?: boolean
    viewScope?: string
    columns?: 'default' | 'four'
    emptyTitle?: string
    emptyMessage?: string
    emptyIcon?: string
    emptyTone?: 'default' | 'grocery' | 'eats' | 'search' | 'cart'
    emptySize?: 'default' | 'compact' | 'page'
    emptyEyebrow?: string
    showEmptyAction?: boolean
  }>(),
  {
    showViewToggle: true,
    viewScope: 'catalog',
    columns: 'default',
    emptyIcon: 'solar:bag-smile-bold',
    emptyTone: 'default',
    emptySize: 'default',
    showEmptyAction: true,
  },
)

defineEmits<{ add: [product: GridProduct, quantity?: number] }>()

const { viewMode: internalViewMode } = useCatalogViewMode(props.viewScope, props.cardLayout ?? 'grid')

const showToggleRow = computed(
  () =>
    props.showViewToggle &&
    props.layout !== 'popular-row' &&
    !props.cardLayout &&
    !props.loading &&
    props.products.length > 0,
)

const effectiveLayout = computed<CatalogViewMode>(() => {
  if (props.layout === 'popular-row') return 'grid'
  if (props.cardLayout) return props.cardLayout
  return internalViewMode.value
})

const emptyTitleResolved = computed(
  () => props.emptyTitle || t('buyerXp.products.emptyTitle'),
)
const emptyMessageResolved = computed(
  () => props.emptyMessage || t('buyerXp.products.emptyMessage'),
)

function productKey(prod: GridProduct) {
  return String(prod.id ?? `${prod.store_id}-${prod.title}`)
}

function effectivePrice(prod: GridProduct) {
  return prod.discount_price ?? prod.price ?? prod.base_price
}

function compareAtLabel(prod: GridProduct) {
  const sale = prod.discount_price
  const anchor = prod.base_price ?? prod.price
  if (sale == null || anchor == null || Number(anchor) <= Number(sale)) return null
  return formatPrice(anchor)
}

function discountPercent(prod: GridProduct) {
  const sale = prod.discount_price
  const anchor = prod.base_price ?? prod.price
  if (sale == null || anchor == null || Number(anchor) <= Number(sale) || Number(anchor) <= 0) return null
  return Math.round(((Number(anchor) - Number(sale)) / Number(anchor)) * 100)
}

function formatPrice(val?: number | null) {
  if (val == null) return '—'
  return new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS', maximumFractionDigits: 0 }).format(val)
}

function productRating(prod: GridProduct) {
  const raw = prod.rating ?? prod.average_rating
  return raw != null && Number(raw) > 0 ? Number(raw) : null
}

function productReviewCount(prod: GridProduct) {
  const raw = prod.review_count
  return raw != null && Number(raw) > 0 ? Number(raw) : null
}

function productImage(prod: GridProduct) {
  const photos = prod.photos
  if (Array.isArray(photos) && photos.length) {
    const primary = photos.find((p) => p?.is_primary) ?? photos[0]
    const fromPhotos = resolveAssetUrl(primary?.url)
    if (fromPhotos) return fromPhotos
  }
  return resolveAssetUrl(prod.cover_image ?? prod.image_url) ?? null
}

function openProduct(prod: GridProduct) {
  if (prod.id == null) return
  void router.push({ name: 'buyer.product', params: { id: String(prod.id) } })
}
</script>
