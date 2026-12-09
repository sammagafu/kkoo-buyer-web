<template>
  <div class="kkoo-app-shell" data-kkoo-portal="buyer">
    <div class="kkoo-portal-strip" aria-hidden="true" />
    <BuyerShoppingLayout v-if="showShoppingLayout" />
    <RouterView v-else />
    <BuyerBottomNav v-if="showShell" />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useBuyerAppShell } from '@/composables/useBuyerAppShell'
import { useAutoPageTranslate } from '@/i18n/pageTranslator'

useAutoPageTranslate()

const BuyerBottomNav = defineAsyncComponent(() => import('@/components/buyer/BuyerBottomNav.vue'))
const BuyerShoppingLayout = defineAsyncComponent(() => import('@/layouts/BuyerShoppingLayout.vue'))

const route = useRoute()
const { showShell } = useBuyerAppShell()

const showShoppingLayout = computed(() =>
  route.matched.some((record) => record.meta.buyerShoppingLayout === true),
)

function detectDeviceUi(): 'ios' | 'android' {
  if (typeof navigator === 'undefined') return 'android'
  const ua = navigator.userAgent || ''
  const platform = navigator.platform || ''
  const isAppleTouch =
    /iPad|iPhone|iPod/.test(ua) ||
    (platform === 'MacIntel' && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1)
  const isMacSafari = /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)
  return isAppleTouch || isMacSafari ? 'ios' : 'android'
}

onMounted(() => {
  document.documentElement.setAttribute('data-kkoo-portal', 'buyer')
  document.documentElement.setAttribute('data-device-ui', detectDeviceUi())
})
</script>
