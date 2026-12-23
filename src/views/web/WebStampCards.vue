<template>
  <div class="buyer-xp">
    <header class="buyer-page-head">
      <div class="buyer-page-head__row">
        <button type="button" class="buyer-page-head__back" aria-label="Back" @click="router.back()">
          <Icon icon="solar:arrow-left-linear" />
        </button>
        <div>
          <h1 class="buyer-page-head__title">Stamp cards</h1>
          <p class="buyer-page-head__meta">Cards linked to your phone number.</p>
        </div>
      </div>
    </header>

    <p v-if="loading" class="shop-products__status">Loading…</p>
    <p v-else-if="error" class="buyer-xp-toast buyer-xp-toast--err">{{ error }}</p>
    <p v-else-if="!cards.length" class="text-muted">No stamp cards yet. Shop at a participating store with this phone number.</p>

    <section v-for="card in cards" :key="String(card.id ?? card.uuid)" class="buyer-detail-card mb-3">
      <h2 class="h6 mb-1">{{ card.business_name || card.program_name || 'Stamp card' }}</h2>
      <p class="mb-0 text-muted">
        {{ card.stamps_earned ?? 0 }} / {{ card.stamps_required ?? 0 }} stamps
        <span v-if="card.points_balance != null"> · {{ card.points_balance }} points</span>
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import client from '@/api/client'
import { formatApiError } from '@/utils/formatApiError'

const router = useRouter()
const loading = ref(true)
const error = ref('')
const cards = ref<Record<string, unknown>[]>([])

onMounted(async () => {
  try {
    const { data } = await client.get('/users/loyalty/cards/')
    const rows = Array.isArray(data?.results) ? data.results : Array.isArray(data) ? data : []
    cards.value = rows
  } catch (e: unknown) {
    error.value = formatApiError(e, 'Could not load stamp cards')
  } finally {
    loading.value = false
  }
})
</script>
