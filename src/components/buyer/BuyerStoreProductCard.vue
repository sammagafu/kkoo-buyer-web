<template>
  <article
    class="store-product-card"
    :class="layout === 'grid' ? 'store-product-card--grid store-product-card--featured' : 'store-product-card--row'"
  >
    <!-- Clean Grid Card -->
    <template v-if="layout === 'grid'">
      <div class="store-product-card__featured-shell">
        <div class="store-product-card__featured-visual">
          <button type="button" class="store-product-card__visual" @click="emit('open')">
            <div class="store-product-card__image-wrap store-product-card__image-wrap--featured">
              <KkooMediaImg
                v-if="imageUrl && !imageError"
                :src="imageUrl"
                media-slot="card"
                :alt="title || t('buyerXp.products.productFallback')"
                img-class="store-product-card__image store-product-card__image--cover"
                @error="imageError = true"
              />
              <div v-else class="store-product-card__image store-product-card__placeholder" aria-hidden="true">
                <Icon icon="solar:bag-smile-bold-duotone" class="store-product-card__placeholder-icon" />
              </div>
            </div>
          </button>
          <span
            v-if="statusBadge"
            class="store-product-card__status-badge"
            :class="{ 'store-product-card__status-badge--discount': isDiscountBadge }"
          >
            {{ statusBadge }}
          </span>
          <button
            v-if="productId"
            type="button"
            class="store-product-card__wish"
            :class="{ 'store-product-card__wish--active': favorited }"
            :disabled="togglingFavorite"
            :aria-label="favorited ? t('buyerXp.product.removeFavorite') : t('buyerXp.product.saveFavorite')"
            @click.stop="toggleFavorite"
          >
            <Icon :icon="favorited ? 'solar:heart-bold' : 'solar:heart-linear'" aria-hidden="true" />
          </button>
        </div>

        <div class="store-product-card__body store-product-card__body--featured">
          <button type="button" class="store-product-card__copy-btn" @click="emit('open')">
            <p v-if="storeLabel" class="store-product-card__store">{{ storeLabel }}</p>
            <h3 class="store-product-card__title">{{ displayTitle }}</h3>
            <p v-if="description" class="store-product-card__desc">{{ description }}</p>
            <p v-if="ratingLine" class="store-product-card__rating">
              <Icon icon="solar:star-bold" class="store-product-card__rating-icon" aria-hidden="true" />
              <span>{{ ratingLine }}</span>
            </p>
          </button>
          <div class="store-product-card__foot">
            <div class="store-product-card__price-stack">
              <span v-if="compareAtLabel" class="store-product-card__was">{{ compareAtLabel }}</span>
              <p v-if="priceLabel" class="store-product-card__price">{{ priceLabel }}</p>
            </div>
            <button
              type="button"
              class="store-product-card__cart-btn"
              :class="{ 'store-product-card__cart-btn--bounce': cartBounce }"
              :disabled="disabled || adding"
              :aria-label="t('buyerXp.products.add')"
              @click.stop="onAddClick"
            >
              <Icon icon="solar:cart-large-2-bold" class="store-product-card__cart-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- Clean List / Row Card -->
    <template v-else>
      <div class="store-product-card__row-media">
        <button type="button" class="store-product-card__visual" @click="emit('open')">
          <div class="store-product-card__image-wrap">
            <KkooMediaImg
              v-if="imageUrl && !imageError"
              :src="imageUrl"
              media-slot="card"
              :alt="title || t('buyerXp.products.productFallback')"
              img-class="store-product-card__image store-product-card__image--cover"
              @error="imageError = true"
            />
            <div v-else class="store-product-card__image store-product-card__placeholder" aria-hidden="true">
              <Icon icon="solar:bag-smile-bold-duotone" class="store-product-card__placeholder-icon" />
            </div>
          </div>
        </button>
        <span
          v-if="statusBadge"
          class="store-product-card__status-badge store-product-card__status-badge--row"
          :class="{ 'store-product-card__status-badge--discount': isDiscountBadge }"
        >
          {{ statusBadge }}
        </span>
      </div>

      <div class="store-product-card__body store-product-card__body--row">
        <button type="button" class="store-product-card__head store-product-card__head--open" @click="emit('open')">
          <div class="store-product-card__copy">
            <p v-if="storeLabel" class="store-product-card__store">{{ storeLabel }}</p>
            <h3 class="store-product-card__title">{{ displayTitle }}</h3>
            <p v-if="description" class="store-product-card__desc">{{ description }}</p>
            <p v-if="ratingLine" class="store-product-card__rating">
              <Icon icon="solar:star-bold" class="store-product-card__rating-icon" aria-hidden="true" />
              <span>{{ ratingLine }}</span>
            </p>
          </div>
        </button>

        <div class="store-product-card__row-foot" @click.stop>
          <div class="store-product-card__price-stack">
            <span v-if="compareAtLabel" class="store-product-card__was">{{ compareAtLabel }}</span>
            <p v-if="priceLabel" class="store-product-card__price">{{ priceLabel }}</p>
          </div>
          <div class="store-product-card__actions-end">
            <button
              v-if="productId"
              type="button"
              class="store-product-card__favorite"
              :class="{ 'store-product-card__favorite--active': favorited }"
              :disabled="togglingFavorite"
              :aria-label="favorited ? t('buyerXp.product.removeFavorite') : t('buyerXp.product.saveFavorite')"
              @click="toggleFavorite"
            >
              <Icon :icon="favorited ? 'solar:heart-bold' : 'solar:heart-linear'" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="store-product-card__cart-btn store-product-card__cart-btn--row"
              :class="{ 'store-product-card__cart-btn--bounce': cartBounce }"
              :disabled="disabled || adding"
              :aria-label="t('buyerXp.products.add')"
              @click="onAddClick"
            >
              <Icon icon="solar:cart-large-2-bold" aria-hidden="true" />
              <span>{{ t('buyerXp.products.add') }}</span>
            </button>
          </div>
        </div>
      </div>
    </template>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'
import { useProductFavorite } from '@/composables/useProductFavorite'
import KkooMediaImg from '@/components/kkoo/KkooMediaImg.vue'

const { t } = useI18n()

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    priceLabel?: string
    compareAtLabel?: string | null
    discountPercent?: number | null
    imageUrl?: string | null
    categoryLabel?: string
    storeLabel?: string
    productId?: number
    productSlug?: string
    disabled?: boolean
    adding?: boolean
    showShareEarn?: boolean
    allowPreorder?: boolean
    purchaseMode?: string
    layout?: 'grid' | 'list'
    rating?: number | null
    reviewCount?: number | null
    badgeLabel?: string
  }>(),
  { layout: 'grid' },
)

const emit = defineEmits<{ add: [quantity: number]; open: [] }>()
const imageError = ref(false)
const cartBounce = ref(false)
let bounceTimer: ReturnType<typeof setTimeout> | null = null

function onAddClick() {
  if (props.disabled || props.adding) return
  emit('add', 1)
  cartBounce.value = false
  requestAnimationFrame(() => {
    cartBounce.value = true
  })
  if (bounceTimer) clearTimeout(bounceTimer)
  bounceTimer = setTimeout(() => {
    cartBounce.value = false
  }, 380)
}

const showPreorderBadge = computed(() => {
  const mode = (props.purchaseMode || '').trim().toLowerCase()
  return mode === 'preorder' || Boolean(props.allowPreorder)
})

const isDiscountBadge = computed(() => Boolean(props.discountPercent && props.discountPercent > 0))

const statusBadge = computed(() => {
  if (props.discountPercent && props.discountPercent > 0) {
    return `−${Math.round(props.discountPercent)}%`
  }
  const custom = String(props.badgeLabel ?? '').trim()
  if (custom) return custom
  if (showPreorderBadge.value) return t('buyerXp.products.preorder').toUpperCase()
  const cat = String(props.categoryLabel ?? '').trim()
  if (cat) return cat.toUpperCase()
  return ''
})

const ratingLine = computed(() => {
  const score = props.rating
  if (score == null || !Number.isFinite(Number(score)) || Number(score) <= 0) return ''
  const formatted = Number(score).toFixed(1)
  const count = props.reviewCount
  if (count != null && Number(count) > 0) return `${formatted} (${count})`
  return formatted
})

const displayTitle = computed(() => {
  const raw = (props.title || '').trim()
  const base = raw || t('buyerXp.products.productFallback')
  if (props.layout === 'grid' && base.length > 68) {
    return `${base.slice(0, 68)}…`
  }
  return base
})

const productIdRef = computed(() => props.productId)
const { favorited, toggling: togglingFavorite, toggleFavorite } = useProductFavorite(productIdRef)
</script>
