<template>
  <article class="buyer-venue" :class="layout === 'grid' ? 'buyer-venue--grid' : 'buyer-venue--row'">
    <component
      :is="detailTo ? RouterLink : 'button'"
      v-bind="detailTo ? { to: detailTo } : { type: 'button' }"
      class="buyer-venue__tap"
      :class="layout === 'grid' ? 'buyer-venue__tap--grid' : 'buyer-venue__tap--row'"
      @click="onMainClick"
    >
      <div class="buyer-venue__hero" :class="`buyer-venue__hero--${kind}`">
        <KkooMediaImg
          v-if="imageUrl && !imageError"
          :src="imageUrl"
          media-slot="card"
          :alt="name"
          :img-class="['buyer-venue__cover', imageIsLogo ? 'buyer-venue__cover--logo' : ''].join(' ')"
          @error="imageError = true"
        />
        <div v-else class="buyer-venue__cover buyer-venue__cover--placeholder" aria-hidden="true">
          <Icon :icon="icon" class="buyer-venue__cover-icon" />
        </div>
        <span
          v-if="imageUrl && !imageError"
          class="buyer-venue__kind-icon"
          aria-hidden="true"
        >
          <Icon :icon="icon" />
        </span>
      </div>
      <div class="buyer-venue__body">
        <div class="buyer-venue__copy">
          <strong class="buyer-venue__name">{{ name }}</strong>
          <span v-if="meta" class="buyer-venue__meta">{{ meta }}</span>
          <span v-if="address" class="buyer-venue__addr">{{ address }}</span>
        </div>
      </div>
    </component>
    <div
      class="buyer-venue__actions"
      :class="[
        layout === 'grid' ? 'buyer-venue__actions--grid' : 'buyer-venue__actions--row',
        showShopForMe ? 'buyer-venue__actions--triple' : 'buyer-venue__actions--pair',
      ]"
    >
      <component
        :is="detailTo ? RouterLink : 'button'"
        v-bind="detailTo ? { to: detailTo } : { type: 'button' }"
        class="buyer-venue__chip buyer-venue__chip--primary"
        @click="onViewClick"
      >
        <Icon :icon="openIcon" aria-hidden="true" />
        {{ openLabel }}
      </component>
      <RouterLink v-if="showShopForMe && sendTo" :to="sendTo" class="buyer-venue__chip">
        <Icon icon="solar:bag-heart-bold" aria-hidden="true" />
        {{ t('buyerXp.common.sendMe') }}
      </RouterLink>
      <RouterLink v-if="rideTo" :to="rideTo" class="buyer-venue__chip">
        <Icon icon="solar:map-arrow-right-bold" aria-hidden="true" />
        {{ t('buyerXp.common.ride') }}
      </RouterLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'
import KkooMediaImg from '@/components/kkoo/KkooMediaImg.vue'

const { t } = useI18n()

const props = withDefaults(
  defineProps<{
    name: string
    address?: string
    meta?: string
    icon?: string
    imageUrl?: string | null
    imageIsLogo?: boolean
    kind?: 'restaurant' | 'grocery' | 'store' | 'hotel'
    sendTo?: RouteLocationRaw
    rideTo?: RouteLocationRaw
    detailTo?: RouteLocationRaw
    layout?: 'grid' | 'list'
  }>(),
  {
    icon: 'solar:shop-bold',
    kind: 'store',
    layout: 'grid',
  },
)

const emit = defineEmits<{ view: [] }>()
const imageError = ref(false)

const showShopForMe = computed(() => Boolean(props.sendTo) && props.kind !== 'hotel')

const openLabel = computed(() => {
  switch (props.kind) {
    case 'restaurant':
      return t('buyerXp.common.openMenu')
    case 'hotel':
      return t('buyerXp.common.openStay')
    default:
      return t('buyerXp.common.openShop')
  }
})

const openIcon = computed(() => {
  switch (props.kind) {
    case 'restaurant':
      return 'solar:chef-hat-bold'
    case 'hotel':
      return 'solar:bed-bold'
    default:
      return 'solar:shop-bold'
  }
})

function onMainClick() {
  emit('view')
}

function onViewClick() {
  emit('view')
}
</script>
