<template>
  <div class="buyer-xp buyer-search-page">
    <header class="buyer-search-page__hero">
      <p class="buyer-home-hero__overline">{{ t('buyerXp.search.overline') }}</p>
      <h1 class="buyer-search-page__title">{{ t('buyerXp.search.title') }}</h1>
      <BuyerSearchBar
        v-model="query"
        :placeholder="t('buyerXp.search.placeholder')"
        @submit="runSearch"
      />
    </header>

    <div v-if="showSuggest && suggestions.length" class="buyer-search-suggest" role="listbox">
      <button
        v-for="(item, i) in suggestions"
        :key="`${item.type}-${item.label}-${i}`"
        type="button"
        class="buyer-search-suggest__item"
        role="option"
        @click="pickSuggestion(item.label)"
      >
        <Icon :icon="suggestIcon(item.type)" aria-hidden="true" />
        <span>{{ item.label }}</span>
      </button>
    </div>

    <section v-if="!hasResults && !searching">
      <BuyerSectionHeader v-if="history.length" :title="t('buyerXp.search.recent')" />
      <div v-if="history.length" class="buyer-search-chips mb-3">
        <button
          v-for="term in history"
          :key="term"
          type="button"
          class="buyer-search-chip"
          @click="pickSuggestion(term)"
        >
          <Icon icon="solar:history-linear" aria-hidden="true" />
          {{ term }}
        </button>
        <button type="button" class="buyer-search-chip buyer-search-chip--clear" @click="clearHistory">
          {{ t('buyerXp.search.clear') }}
        </button>
      </div>

      <BuyerSectionHeader :title="t('buyerXp.search.popular')" />
      <div class="buyer-search-chips">
        <button
          v-for="term in popular"
          :key="term"
          type="button"
          class="buyer-search-chip"
          @click="pickSuggestion(term)"
        >
          {{ term }}
        </button>
      </div>

      <div class="buyer-search-chips mt-3">
        <RouterLink :to="{ name: 'buyer.eats' }" class="buyer-search-chip">{{ t('buyerXp.search.browseRestaurants') }}</RouterLink>
        <RouterLink :to="{ name: 'buyer.grocery' }" class="buyer-search-chip">{{ t('buyerXp.search.groceryStores') }}</RouterLink>
        <RouterLink :to="{ name: 'buyer.ride' }" class="buyer-search-chip">{{ t('buyerXp.search.bookRide') }}</RouterLink>
      </div>
    </section>

    <section v-if="searching" class="buyer-surface">
      <p class="shop-products__status">{{ t('buyerXp.search.searching') }}</p>
    </section>

    <section v-else-if="hasResults" class="buyer-surface" aria-label="Search results">
      <div class="kkoo-catalog-toolbar kkoo-catalog-toolbar--header">
        <BuyerSectionHeader
          :title="t('buyerXp.search.results', { count: results.length })"
          :subtitle="t('buyerXp.search.resultsFor', { query: query })"
        />
        <BuyerViewModeToggle v-if="results.length" v-model="viewMode" compact />
      </div>
      <div v-if="results.length" class="shop-product-grid" :class="{ 'shop-product-grid--list': viewMode === 'list' }">
        <BuyerStoreProductCard
          v-for="prod in results"
          :key="String(prod.id)"
          :layout="viewMode"
          :title="prod.title"
          :description="prod.description"
          :price-label="formatPrice(prod.price ?? prod.base_price)"
          :image-url="productImage(prod)"
          :product-id="prod.id"
          :product-slug="prod.slug"
          :disabled="!prod.skus?.length"
          :adding="addingId === prod.id"
          :allow-preorder="Boolean(prod.allow_preorder)"
          :purchase-mode="prod.purchase_mode"
          :rating="productRating(prod)"
          :review-count="productReviewCount(prod)"
          @add="(qty) => addProduct(prod, qty)"
          @open="openProduct(prod)"
        />
      </div>
      <BuyerEmptyState
        v-else
        size="page"
        tone="search"
        :title="t('buyerXp.search.emptyTitle')"
        :message="t('buyerXp.search.emptyMessage')"
        icon="solar:magnifer-bold"
      >
        <template #action>
          <RouterLink :to="{ name: 'buyer.eats', query: { q: query } }" class="buyer-empty__cta">
            {{ t('buyerXp.search.searchInEats') }}
          </RouterLink>
          <RouterLink :to="{ name: 'buyer.grocery', query: { q: query } }" class="buyer-empty__cta buyer-empty__cta--secondary">
            {{ t('buyerXp.search.searchInGroceries') }}
          </RouterLink>
        </template>
      </BuyerEmptyState>
      <div v-if="results.length" class="buyer-search-chips mt-3">
        <RouterLink :to="{ name: 'buyer.eats', query: { q: query } }" class="buyer-search-chip">
          {{ t('buyerXp.search.searchInEats') }}
        </RouterLink>
        <RouterLink :to="{ name: 'buyer.grocery', query: { q: query } }" class="buyer-search-chip">
          {{ t('buyerXp.search.searchInGroceries') }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { catalogPublicApi, catalogSearchApi } from '@/api/catalog'
import { useAuthStore } from '@/stores/auth'
import { useAddToCart } from '@/composables/useAddToCart'
import { useCatalogViewMode } from '@/composables/useCatalogViewMode'
import BuyerViewModeToggle from '@/components/buyer/experience/BuyerViewModeToggle.vue'
import BuyerSearchBar from '@/components/buyer/experience/BuyerSearchBar.vue'
import BuyerSectionHeader from '@/components/buyer/experience/BuyerSectionHeader.vue'
import BuyerEmptyState from '@/components/buyer/experience/BuyerEmptyState.vue'
import BuyerStoreProductCard from '@/components/buyer/BuyerStoreProductCard.vue'
import { resolveAssetUrl } from '@/utils/assetUrl'
import { productDetailLink } from '@/utils/buyerDetailLinks'

type Product = {
  id?: number
  slug?: string
  title?: string
  description?: string
  price?: number
  base_price?: number
  cover_image?: string
  image_url?: string
  skus?: { id?: number }[]
  allow_preorder?: boolean
  purchase_mode?: string
  rating?: number
  average_rating?: number
  review_count?: number
}

type SuggestItem = { label: string; type: string }

const { t } = useI18n()
const auth = useAuthStore()
const router = useRouter()
const { viewMode } = useCatalogViewMode('search', 'grid')
const { addProduct: addProductToCart } = useAddToCart()
const query = ref('')
const results = ref<Product[]>([])
const suggestions = ref<SuggestItem[]>([])
const popular = ref<string[]>(['Rice', 'Chicken', 'Bread', 'Milk', 'Phone charger'])
const history = ref<string[]>([])
const searching = ref(false)
const hasSearched = ref(false)
const showSuggest = ref(false)
const addingId = ref<number | null>(null)
let suggestTimer: ReturnType<typeof setTimeout> | null = null

const hasResults = computed(() => hasSearched.value && query.value.trim().length > 0 && !searching.value)

function suggestIcon(type: string) {
  if (type === 'category') return 'solar:widget-4-bold'
  if (type === 'brand') return 'solar:tag-bold'
  return 'solar:box-bold'
}

function formatPrice(val?: number | null) {
  if (val == null) return '—'
  return `TZS ${Math.round(Number(val) || 0).toLocaleString('en-US')}`
}

function productImage(prod: Product) {
  return resolveAssetUrl(prod.cover_image ?? prod.image_url) ?? null
}

function productRating(prod: Product) {
  const raw = prod.rating ?? prod.average_rating
  return raw != null && Number(raw) > 0 ? Number(raw) : null
}

function productReviewCount(prod: Product) {
  const raw = prod.review_count
  return raw != null && Number(raw) > 0 ? Number(raw) : null
}

async function loadPopular() {
  try {
    const { data } = await catalogSearchApi.popular()
    if (data?.popular_searches?.length) popular.value = data.popular_searches.slice(0, 8)
  } catch {
    // keep defaults
  }
}

async function loadHistory() {
  if (!auth.isAuthenticated) return
  try {
    const { data } = await catalogSearchApi.getHistory()
    const seen = new Set<string>()
    const cleaned: string[] = []
    for (const raw of data?.search_history ?? []) {
      const term =
        typeof raw === 'string'
          ? raw.trim()
          : typeof raw === 'object' && raw != null && 'query' in (raw as Record<string, unknown>)
            ? String((raw as Record<string, unknown>).query ?? '').trim()
            : ''
      if (term.length < 2) continue
      const key = term.toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      cleaned.push(term)
      if (cleaned.length >= 8) break
    }
    history.value = cleaned
  } catch {
    history.value = []
  }
}

async function clearHistory() {
  try {
    await catalogSearchApi.clearHistory()
    history.value = []
  } catch {
    history.value = []
  }
}

async function fetchSuggestions(q: string) {
  if (q.length < 2) {
    suggestions.value = []
    showSuggest.value = false
    return
  }
  try {
    const { data } = await catalogSearchApi.autocomplete({ q, limit: 8 })
    const items: SuggestItem[] = []
    for (const p of (data?.products as { title?: string }[]) ?? []) {
      if (p.title) items.push({ label: p.title, type: 'product' })
    }
    for (const c of (data?.categories as { name?: string }[]) ?? []) {
      if (c.name) items.push({ label: c.name, type: 'category' })
    }
    for (const b of (data?.brands as { name?: string }[]) ?? []) {
      if (b.name) items.push({ label: b.name, type: 'brand' })
    }
    suggestions.value = items.slice(0, 8)
    showSuggest.value = items.length > 0
  } catch {
    suggestions.value = []
    showSuggest.value = false
  }
}

async function runSearch() {
  const q = query.value.trim()
  if (!q) return
  showSuggest.value = false
  searching.value = true
  hasSearched.value = true
  results.value = []
  try {
    if (auth.isAuthenticated && q.length >= 2) {
      try {
        await catalogSearchApi.saveHistory(q)
        await loadHistory()
      } catch {
        // ignore
      }
    }
    const { data } = await catalogPublicApi.listProducts({ search: q, page_size: 24 })
    results.value = (data?.results as Product[]) ?? []
  } finally {
    searching.value = false
  }
}

function pickSuggestion(term: string) {
  query.value = term
  showSuggest.value = false
  void runSearch()
}

function openProduct(prod: Product) {
  if (!prod.id) return
  void router.push(productDetailLink(prod.id))
}

async function addProduct(prod: Product, quantity = 1) {
  if (!prod.id) return
  addingId.value = prod.id
  try {
    await addProductToCart(prod, quantity)
  } finally {
    addingId.value = null
  }
}

watch(query, (q) => {
  if (suggestTimer) clearTimeout(suggestTimer)
  if (!q.trim()) {
    hasSearched.value = false
    results.value = []
    suggestions.value = []
    showSuggest.value = false
    return
  }
  suggestTimer = setTimeout(() => void fetchSuggestions(q.trim()), 280)
})

onMounted(() => {
  void loadPopular()
  void loadHistory()
})
</script>
