<template>
  <div ref="rootRef" class="lh-root" data-theme="light">
    <LhHeader />
    <div v-if="showAccountDeletedNotice" class="lh-account-deleted-toast" role="status" aria-live="polite">
      <div class="lh-account-deleted-toast__inner">
        <span>
          Your KkooApp account has been permanently deleted and personal data anonymized.
          <template v-if="deletedCaseNumber">
            Reference: <strong>{{ deletedCaseNumber }}</strong>.
          </template>
        </span>
        <button
          type="button"
          class="lh-account-deleted-toast__close"
          aria-label="Dismiss notice"
          @click="dismissDeletedNotice"
        >
          Dismiss
        </button>
      </div>
    </div>
    <main>
      <LhHero />
      <LhServices />
      <LhFeatures />
      <LhTrust />
      <LhRoles />
      <LhDownload />
      <LhCta />
    </main>
    <LhFooter />
    <LhCookieConsent />
    <FloatingSupportWidget />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import LhHeader from '@/views/marketing/partials/house/LhHeader.vue'
import LhHero from '@/views/marketing/partials/house/LhHero.vue'
import LhFooter from '@/views/marketing/partials/house/LhFooter.vue'
import LhCookieConsent from '@/views/marketing/partials/house/LhCookieConsent.vue'
import FloatingSupportWidget from '@/components/support/FloatingSupportWidget.vue'
import '@/assets/scss/pages/_landing-house-below.scss'

const LhServices = defineAsyncComponent(() => import('@/views/marketing/partials/house/LhServices.vue'))
const LhFeatures = defineAsyncComponent(() => import('@/views/marketing/partials/house/LhFeatures.vue'))
const LhTrust = defineAsyncComponent(() => import('@/views/marketing/partials/house/LhTrust.vue'))
const LhRoles = defineAsyncComponent(() => import('@/views/marketing/partials/house/LhRoles.vue'))
const LhDownload = defineAsyncComponent(() => import('@/views/marketing/partials/house/LhDownload.vue'))
const LhCta = defineAsyncComponent(() => import('@/views/marketing/partials/house/LhCta.vue'))

const rootRef = ref<HTMLElement | null>(null)
const route = useRoute()
const router = useRouter()
const dismissedDeletedNotice = ref(false)

const showAccountDeletedNotice = computed(
  () => !dismissedDeletedNotice.value && route.query.account_deleted === '1',
)
const deletedCaseNumber = computed(() => {
  const raw = route.query.case
  return typeof raw === 'string' && raw.trim() ? raw.trim() : ''
})

function dismissDeletedNotice() {
  dismissedDeletedNotice.value = true
  const nextQuery = { ...route.query }
  delete nextQuery.account_deleted
  delete nextQuery.case
  void router.replace({ query: nextQuery })
}
</script>

<style scoped>
.lh-account-deleted-toast {
  position: fixed;
  top: 5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1060;
  width: min(36rem, calc(100vw - 2rem));
}

.lh-account-deleted-toast__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  border-radius: 0.9rem;
  background: #1a1224;
  color: #ffffff;
  font-size: 0.86rem;
  line-height: 1.45;
  box-shadow: 0 18px 40px rgba(26, 18, 36, 0.28);
  border: 1px solid rgba(247, 168, 41, 0.45);
}

.lh-account-deleted-toast__close {
  flex-shrink: 0;
  border: 0;
  border-radius: 999px;
  padding: 0.32rem 0.75rem;
  background: rgba(247, 168, 41, 0.2);
  color: #f7a829;
  font-weight: 700;
  font-size: 0.78rem;
  cursor: pointer;
}
</style>
