<template>
  <MarketingLayout>
    <div class="offer-landing py-5">
      <b-container>
        <p class="small text-uppercase text-muted fw-semibold mb-2">KkooApp offer</p>
        <img
          v-if="imageUrl"
          :src="imageUrl"
          alt="KkooApp offer"
          class="img-fluid rounded mb-3"
          style="max-width: 720px"
        />
        <h1 class="h3 mb-3">{{ title }}</h1>
        <p class="lead mb-2">{{ lead }}</p>
        <p v-if="validUntil" class="text-muted mb-4">Valid until {{ validUntil }}</p>
        <p v-if="error" class="text-muted mb-4">{{ error }}</p>
        <div class="d-flex flex-wrap gap-2">
          <router-link class="btn btn-primary btn-lg" :to="shopTo">Shop now</router-link>
          <router-link class="btn btn-outline-secondary btn-lg" :to="{ path: '/' }">Home</router-link>
        </div>
      </b-container>
    </div>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import MarketingLayout from './MarketingLayout.vue'
import { BUYER_DASHBOARD_PATH } from '@/constants/buyerDashboard'
import { resolveApiBaseUrl } from '@/utils/apiBaseUrl'

const route = useRoute()
const offerText = ref('')
const validUntil = ref('')
const imageUrl = ref('')
const error = ref('')
const code = computed(() => String(route.params.code || '').trim())
const title = computed(() => offerText.value || 'Special offer on KkooApp')
const lead = computed(() =>
  offerText.value || 'This offer may have ended. You can still shop on KkooApp.',
)
const shopTo = computed(() => ({
  path: BUYER_DASHBOARD_PATH,
  query: code.value ? { promo: code.value } : undefined,
}))

onMounted(async () => {
  if (!code.value) {
    error.value = 'Missing offer code.'
    return
  }
  try {
    const base = resolveApiBaseUrl().replace(/\/$/, '')
    const res = await fetch(`${base}/public/offers/${encodeURIComponent(code.value)}/`)
    if (!res.ok) {
      error.value = 'This offer is not available.'
      return
    }
    const data = (await res.json()) as { offer_text?: string; valid_until?: string; image_url?: string }
    offerText.value = String(data.offer_text || '')
    validUntil.value = String(data.valid_until || '')
    imageUrl.value = String(data.image_url || '')
  } catch {
    error.value = 'Could not load this offer.'
  }
})
</script>
