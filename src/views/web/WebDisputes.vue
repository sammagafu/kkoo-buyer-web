<template>
  <div class="buyer-xp">
    <header class="buyer-page-head">
      <h1 class="buyer-page-head__title">{{ t('buyerXp.disputes.title') }}</h1>
      <p class="buyer-page-head__meta">{{ t('buyerXp.disputes.meta') }}</p>
    </header>

    <section class="buyer-detail-card">
      <BuyerSectionHeader :title="t('buyerXp.disputes.openTitle')" :subtitle="t('buyerXp.disputes.openSubtitle')" />

      <p v-if="prefillNote" class="buyer-xp-toast buyer-xp-toast--ok mb-2">{{ prefillNote }}</p>

      <div class="buyer-ride-field">
        <label>{{ t('buyerXp.disputes.orderId') }}</label>
        <select
          v-model.number="form.order_id"
          :disabled="lockedOrder || ordersLoading"
        >
          <option :value="0" disabled>
            {{ ordersLoading ? t('buyerXp.common.loading') : orderOptions.length ? t('buyerXp.disputes.pickOrder') : t('buyerXp.disputes.noOrders') }}
          </option>
          <option v-for="o in orderOptions" :key="o.id" :value="o.id">{{ o.label }}</option>
        </select>
      </div>
      <div class="buyer-ride-field mt-2">
        <label>{{ t('buyerXp.disputes.reason') }}</label>
        <input v-model="form.reason" type="text" :placeholder="t('buyerXp.disputes.reasonPlaceholder')" />
      </div>
      <div class="buyer-ride-field mt-2">
        <label>{{ t('buyerXp.disputes.details') }}</label>
        <textarea v-model="form.description" rows="3" :placeholder="t('buyerXp.disputes.detailsPlaceholder')" />
      </div>
      <div class="buyer-btn-row buyer-form-actions buyer-dispute-actions">
        <button
          type="button"
          class="buyer-venue__chip buyer-venue__chip--primary"
          :disabled="creating || !canSubmit"
          @click="create"
        >
          {{ creating ? t('buyerXp.disputes.submitting') : t('buyerXp.disputes.submit') }}
        </button>
      </div>
      <p v-if="createMsg" class="buyer-xp-toast mt-2" :class="createOk ? 'buyer-xp-toast--ok' : 'buyer-xp-toast--err'">{{ createMsg }}</p>
    </section>

    <p v-if="loading" class="shop-products__status">{{ t('buyerXp.common.loading') }}</p>
    <p v-else-if="error" class="buyer-xp-toast buyer-xp-toast--err">{{ error }}</p>

    <section v-else-if="disputes.length" class="buyer-hub-list">
      <article v-for="d in disputes" :key="String(d.id)" class="buyer-detail-card">
        <div class="buyer-detail-row">
          <strong>#{{ d.id }}</strong>
          <span :class="orderStatusPillClass(d.status)">{{ d.status }}</span>
        </div>
        <div class="buyer-detail-row">
          <span>{{ t('buyerXp.disputes.subject') }}</span>
          <span>{{ d.subject_type }} #{{ d.order_id || d.subject_id || d.assignment_id }}</span>
        </div>
        <div class="buyer-detail-row"><span>{{ t('buyerXp.disputes.reason') }}</span><span>{{ d.reason }}</span></div>
      </article>
    </section>

    <BuyerEmptyState
      v-else-if="!loading"
      icon="solar:shield-warning-bold"
      :title="t('buyerXp.disputes.emptyTitle')"
      :message="t('buyerXp.disputes.emptyMessage')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { disputesUserApi } from '@/api/disputes'
import { ordersUserApi } from '@/api/orders'
import { formatApiError } from '@/utils/formatApiError'
import { orderStatusPillClass } from '@/utils/buyerFormat'
import BuyerSectionHeader from '@/components/buyer/experience/BuyerSectionHeader.vue'
import BuyerEmptyState from '@/components/buyer/experience/BuyerEmptyState.vue'

type DisputeRow = Record<string, unknown>

const { t } = useI18n()
const route = useRoute()
const disputes = ref<DisputeRow[]>([])
const loading = ref(false)
const error = ref('')
const creating = ref(false)
const createMsg = ref('')
const createOk = ref(true)
const ridePrefillId = ref('')
const ordersLoading = ref(false)
const orderOptions = ref<{ id: number; label: string }[]>([])

const form = reactive({
  order_id: 0,
  reason: '',
  description: '',
})

const lockedOrder = computed(() => {
  const orderId = Number(String(route.query.order_id ?? '').trim())
  return Number.isFinite(orderId) && orderId > 0
})

const canSubmit = computed(
  () => form.order_id > 0 && form.reason.trim().length > 0 && form.description.trim().length > 0,
)

const prefillNote = computed(() => {
  if (form.order_id > 0 && ridePrefillId.value) {
    return t('buyerXp.disputes.prefillOrderAndRide', { order: form.order_id, ride: ridePrefillId.value })
  }
  if (form.order_id > 0) {
    return t('buyerXp.disputes.prefillOrder', { order: form.order_id })
  }
  if (ridePrefillId.value) {
    return t('buyerXp.disputes.prefillRide', { ride: ridePrefillId.value })
  }
  return ''
})

function asRows(data: unknown): Record<string, unknown>[] {
  if (Array.isArray(data)) return data as Record<string, unknown>[]
  if (data && typeof data === 'object') {
    const results = (data as { results?: unknown }).results
    if (Array.isArray(results)) return results as Record<string, unknown>[]
  }
  return []
}

function orderLabel(row: Record<string, unknown>) {
  const id = Number(row.id)
  const number = String(row.order_number ?? row.id ?? '')
  const status = String(row.status ?? '').replace(/_/g, ' ').trim()
  return status ? `#${number} · ${status}` : `#${number || id}`
}

function clickedOrderId() {
  const orderId = Number(String(route.query.order_id ?? '').trim())
  return Number.isFinite(orderId) && orderId > 0 ? orderId : 0
}

function pickDefaultOrder(rows: Record<string, unknown>[]) {
  const done = new Set(['delivered', 'completed', 'cancelled', 'refunded'])
  const current = rows.find((row) => !done.has(String(row.status ?? '').toLowerCase()))
  const chosen = current ?? rows[0]
  return chosen ? Number(chosen.id) : 0
}

function ensureOption(id: number, label: string) {
  if (!orderOptions.value.some((o) => o.id === id)) {
    orderOptions.value = [{ id, label }, ...orderOptions.value]
  }
}

function applyOrderSelection(rows: Record<string, unknown>[]) {
  const clicked = clickedOrderId()
  if (clicked) {
    form.order_id = clicked
    const match = rows.find((row) => Number(row.id) === clicked)
    ensureOption(clicked, match ? orderLabel(match) : `#${clicked}`)
    return
  }
  if (String(route.query.ride_id ?? '').trim()) return
  const stillListed = orderOptions.value.some((o) => o.id === form.order_id)
  if (form.order_id > 0 && stillListed) return
  const next = pickDefaultOrder(rows)
  if (next > 0) form.order_id = next
}

function applyRidePrefill() {
  const rideRaw = String(route.query.ride_id ?? '').trim()
  ridePrefillId.value = rideRaw
  if (!rideRaw) return
  const rideNote = t('buyerXp.disputes.rideContext', { ride: rideRaw })
  if (!form.description.includes(rideNote)) {
    form.description = form.description.trim()
      ? `${form.description.trim()}\n\n${rideNote}`
      : rideNote
  }
}

async function loadOrders() {
  ordersLoading.value = true
  try {
    const { data } = await ordersUserApi.list({ page_size: 50 })
    const rows = asRows(data)
    orderOptions.value = rows
      .map((row) => ({ id: Number(row.id), label: orderLabel(row) }))
      .filter((row) => row.id > 0)
    const clicked = clickedOrderId()
    if (clicked && !orderOptions.value.some((o) => o.id === clicked)) {
      try {
        const { data: one } = await ordersUserApi.get(clicked)
        const row = (one && typeof one === 'object' ? one : {}) as Record<string, unknown>
        const id = Number(row.id) || clicked
        ensureOption(id, orderLabel({ ...row, id }))
      } catch {
        ensureOption(clicked, `#${clicked}`)
      }
    }
    applyOrderSelection(rows)
  } catch {
    const clicked = clickedOrderId()
    if (clicked) ensureOption(clicked, `#${clicked}`)
    applyOrderSelection([])
  } finally {
    ordersLoading.value = false
  }
}

async function load() {
  loading.value = true
  try {
    const { data } = await disputesUserApi.list()
    disputes.value = ((data as { results?: DisputeRow[] })?.results ?? []) as DisputeRow[]
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.common.couldNotLoad'))
  } finally {
    loading.value = false
  }
}

async function create() {
  if (!canSubmit.value) return
  creating.value = true
  createMsg.value = ''
  try {
    await disputesUserApi.create({
      order_id: form.order_id,
      reason: form.reason.trim(),
      description: form.description.trim(),
    })
    createMsg.value = t('buyerXp.disputes.submitted')
    createOk.value = true
    form.reason = ''
    form.description = ''
    if (!lockedOrder.value) {
      ridePrefillId.value = ''
    } else {
      applyRidePrefill()
    }
    await load()
  } catch (e) {
    createMsg.value = formatApiError(e, t('buyerXp.common.couldNotLoad'))
    createOk.value = false
  } finally {
    creating.value = false
  }
}

watch(
  () => [route.query.order_id, route.query.ride_id],
  () => {
    applyRidePrefill()
    applyOrderSelection([])
  },
)

onMounted(() => {
  applyRidePrefill()
  void loadOrders()
  void load()
})
</script>
