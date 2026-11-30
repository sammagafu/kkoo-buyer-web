<template>
  <MarketingLayout>
    <section class="gs">
      <div class="gs-shell">
        <div class="gs-intro">
          <p class="gs-kicker">{{ t('landingHouse.modal.eyebrow') }}</p>
          <h1 class="gs-title">{{ t('landingHouse.modal.title') }}</h1>
          <p class="gs-lead">{{ t('landingHouse.modal.hint') }}</p>
          <ul class="gs-bullets" role="list">
            <li>{{ t('landingHouse.modal.bullet1') }}</li>
            <li>{{ t('landingHouse.modal.bullet2') }}</li>
            <li>{{ t('landingHouse.modal.bullet3') }}</li>
          </ul>
        </div>

        <article class="gs-panel" aria-live="polite">
          <!-- Done -->
          <div v-if="phase === 'done'" class="gs-done">
            <p class="gs-kicker">{{ t('landingHouse.modal.successEyebrow') }}</p>
            <h2 class="gs-panel-title">{{ t('landingHouse.modal.successTitle') }}</h2>
            <p class="gs-lead">{{ t('landingHouse.modal.successHint') }}</p>
            <LhButton as="router-link" :to="buyerRoutes.marketplace" variant="primary" size="lg" with-well>
              {{ t('landingHouse.modal.successCta') }}
            </LhButton>
          </div>

          <!-- Path picker -->
          <div v-else-if="phase === 'path'" class="gs-paths">
            <h2 class="gs-panel-title">{{ t('landingHouse.modal.pathTitle') }}</h2>
            <p class="gs-panel-hint">{{ t('landingHouse.modal.pathHint') }}</p>
            <div class="gs-path-grid" role="list">
              <button
                v-for="p in paths"
                :key="p.id"
                type="button"
                class="gs-path"
                role="listitem"
                @click="choosePath(p.id)"
              >
                <span class="gs-path__icon" aria-hidden="true">
                  <Icon :icon="p.icon" width="22" height="22" />
                </span>
                <span class="gs-path__text">
                  <strong>{{ p.title }}</strong>
                  <span>{{ p.copy }}</span>
                </span>
              </button>
            </div>
            <p class="gs-alt">
              {{ t('landingHouse.modal.haveAccount') }}
              <RouterLink :to="buyerRoutes.signIn">{{ t('landingHouse.modal.signIn') }}</RouterLink>
            </p>
          </div>

          <!-- External path handoff (sell / deliver) -->
          <div v-else-if="phase === 'handoff'" class="gs-handoff">
            <button type="button" class="gs-back" @click="backToPath">← {{ t('landingHouse.modal.back') }}</button>
            <h2 class="gs-panel-title">{{ handoffTitle }}</h2>
            <p class="gs-lead">{{ handoffCopy }}</p>
            <LhButton
              v-if="path === 'sell'"
              as="a"
              :href="bizSellerRegisterUrl"
              variant="primary"
              size="lg"
              with-well
            >
              {{ t('landingHouse.modal.sellCta') }}
            </LhButton>
            <LhButton
              v-else
              as="router-link"
              :to="buyerRoutes.courier"
              variant="primary"
              size="lg"
              with-well
            >
              {{ t('landingHouse.modal.deliverCta') }}
            </LhButton>
          </div>

          <!-- Buyer wizard -->
          <form v-else class="gs-form" @submit.prevent="onPrimary">
            <div class="gs-form-head">
              <button type="button" class="gs-back" @click="goBack">← {{ t('landingHouse.modal.back') }}</button>
              <p class="gs-step">{{ t('landingHouse.modal.stepOf', { current: buyerStep, total: 3 }) }}</p>
            </div>

            <ol class="gs-progress" :aria-label="t('landingHouse.modal.progressLabel')">
              <li
                v-for="s in 3"
                :key="s"
                :class="{ 'is-active': buyerStep === s, 'is-done': buyerStep > s }"
                :aria-current="buyerStep === s ? 'step' : undefined"
              >
                <span aria-hidden="true">{{ s }}</span>
                {{ t(`landingHouse.modal.steps.${s}`) }}
              </li>
            </ol>

            <div v-show="buyerStep === 1" class="gs-pane">
              <p class="gs-panel-hint">{{ t('landingHouse.modal.profileHint') }}</p>
              <label class="lh-field">
                <span>{{ t('landingHouse.modal.name') }}</span>
                <input
                  v-model="name"
                  name="name"
                  autocomplete="name"
                  :placeholder="t('landingHouse.modal.namePlaceholder')"
                  required
                />
              </label>
              <label class="lh-field">
                <span>{{ t('landingHouse.modal.city') }}</span>
                <select v-model="region" name="region">
                  <option v-for="(key, i) in houseRegionKeys" :key="key" :value="key">
                    {{ t(`landingHouse.regions.${key}`) }}{{
                      i === 0 ? ` · ${t('landingHouse.modal.recommended')}` : ''
                    }}
                  </option>
                </select>
              </label>
            </div>

            <div v-show="buyerStep === 2" class="gs-pane">
              <p class="gs-panel-hint">{{ t('landingHouse.modal.phoneHint') }}</p>
              <label class="lh-field">
                <span>{{ t('landingHouse.modal.phone') }}</span>
                <input
                  v-model="phone"
                  name="phone"
                  type="tel"
                  inputmode="tel"
                  autocomplete="tel"
                  :placeholder="t('landingHouse.modal.phonePlaceholder')"
                  required
                />
              </label>
              <label class="gs-check">
                <input v-model="acceptTerms" type="checkbox" />
                <span>
                  {{ t('landingHouse.modal.consentBefore') }}
                  <RouterLink to="/terms-of-use">{{ t('landingHouse.modal.terms') }}</RouterLink>
                  {{ t('landingHouse.modal.consentAnd') }}
                  <RouterLink to="/privacy-policy">{{ t('landingHouse.modal.privacy') }}</RouterLink>.
                </span>
              </label>
            </div>

            <div v-show="buyerStep === 3" class="gs-pane">
              <p class="gs-panel-hint">
                {{ t('landingHouse.modal.otpHint', { phone: displayPhone }) }}
              </p>
              <label class="lh-field">
                <span>{{ t('landingHouse.modal.otp') }}</span>
                <input
                  v-model="otp"
                  name="otp"
                  inputmode="numeric"
                  autocomplete="one-time-code"
                  maxlength="8"
                  :placeholder="t('landingHouse.modal.otpPlaceholder')"
                  required
                />
              </label>
              <p v-if="debugOtp" class="gs-debug">{{ t('landingHouse.modal.testOtp', { code: debugOtp }) }}</p>
              <button type="button" class="gs-resend" :disabled="loading || resendWait > 0" @click="resendOtp">
                {{
                  resendWait > 0
                    ? t('landingHouse.modal.resendIn', { seconds: resendWait })
                    : t('landingHouse.modal.resend')
                }}
              </button>
            </div>

            <p v-if="error" class="gs-error" role="alert">{{ error }}</p>

            <LhButton type="submit" variant="primary" size="lg" with-well :disabled="loading">
              {{ primaryLabel }}
            </LhButton>
          </form>
        </article>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'
import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'
import { houseRegionKeys } from '@/config/landing-house'
import { buyerRoutes, bizSellerRegisterUrl } from '@/config/landing-links'
import { authApi } from '@/api'
import { BUYER_ACCOUNT_ROLE, useAuthStore } from '@/stores/auth'
import { formatApiError } from '@/utils/formatApiError'
import {
  applyPendingReferralCode,
  captureReferralRefFromQuery,
} from '@/composables/applyPendingReferral'

type PathId = 'buy' | 'sell' | 'deliver'
type Phase = 'path' | 'handoff' | 'buyer' | 'done'

const CITY_KEY = 'kkoo_preferred_city'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const phase = ref<Phase>('path')
const path = ref<PathId>('buy')
const buyerStep = ref(1)
const name = ref('')
const phone = ref('')
const region = ref<string>(houseRegionKeys[0])
const otp = ref('')
const acceptTerms = ref(false)
const loading = ref(false)
const error = ref('')
const debugOtp = ref('')
const resendWait = ref(0)
let resendTimer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  captureReferralRefFromQuery(route.query.ref)
})

const paths = computed(() => [
  {
    id: 'buy' as const,
    icon: 'solar:bag-smile-bold',
    title: t('landingHouse.modal.pathBuyTitle'),
    copy: t('landingHouse.modal.pathBuyCopy'),
  },
  {
    id: 'sell' as const,
    icon: 'solar:shop-2-bold',
    title: t('landingHouse.modal.pathSellTitle'),
    copy: t('landingHouse.modal.pathSellCopy'),
  },
  {
    id: 'deliver' as const,
    icon: 'solar:delivery-bold',
    title: t('landingHouse.modal.pathDeliverTitle'),
    copy: t('landingHouse.modal.pathDeliverCopy'),
  },
])

const displayPhone = computed(() => toE164(phone.value) || phone.value)

const primaryLabel = computed(() => {
  if (loading.value) {
    if (buyerStep.value === 3) return t('landingHouse.modal.verifying')
    if (buyerStep.value === 2) return t('landingHouse.modal.sending')
    return t('landingHouse.modal.working')
  }
  if (buyerStep.value < 3) return t('landingHouse.modal.submit')
  return t('landingHouse.modal.verify')
})

const handoffTitle = computed(() =>
  path.value === 'sell' ? t('landingHouse.modal.sellTitle') : t('landingHouse.modal.deliverTitle'),
)
const handoffCopy = computed(() =>
  path.value === 'sell' ? t('landingHouse.modal.sellHint') : t('landingHouse.modal.deliverHint'),
)

function toE164(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('255') && digits.length >= 12) return `+${digits}`
  if (digits.startsWith('0') && digits.length >= 10) return `+255${digits.slice(1)}`
  if (digits.length === 9) return `+255${digits}`
  if (raw.trim().startsWith('+') && digits.length >= 10) return `+${digits}`
  return digits.length >= 9 ? `+255${digits.replace(/^255/, '')}` : ''
}

function splitName(full: string) {
  const parts = full.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return { first: '', last: '' }
  if (parts.length === 1) return { first: parts[0], last: '' }
  return { first: parts[0], last: parts.slice(1).join(' ') }
}

function persistCity() {
  try {
    localStorage.setItem(CITY_KEY, region.value)
  } catch {
    /* ignore */
  }
}

function choosePath(id: PathId) {
  path.value = id
  error.value = ''
  if (id === 'buy') {
    phase.value = 'buyer'
    buyerStep.value = 1
    return
  }
  phase.value = 'handoff'
}

function backToPath() {
  phase.value = 'path'
  error.value = ''
}

function goBack() {
  error.value = ''
  if (buyerStep.value <= 1) {
    backToPath()
    return
  }
  buyerStep.value -= 1
}

function startResendCooldown(seconds = 30) {
  resendWait.value = seconds
  if (resendTimer) clearInterval(resendTimer)
  resendTimer = setInterval(() => {
    resendWait.value -= 1
    if (resendWait.value <= 0 && resendTimer) {
      clearInterval(resendTimer)
      resendTimer = null
    }
  }, 1000)
}

async function sendOtp() {
  const e164 = toE164(phone.value)
  const { data } = await authApi.requestOtp(e164)
  debugOtp.value = data.debug_otp ? String(data.debug_otp) : ''
  if (data.debug_otp) otp.value = String(data.debug_otp)
  startResendCooldown(Math.max(20, Number(data.cooldown_seconds) || 30))
}

async function resendOtp() {
  if (loading.value || resendWait.value > 0) return
  error.value = ''
  loading.value = true
  try {
    await sendOtp()
  } catch (e) {
    error.value = formatApiError(e, t('landingHouse.modal.otpFailed'))
  } finally {
    loading.value = false
  }
}

function validateBuyerStep(step: number) {
  error.value = ''
  if (step === 1) {
    if (!name.value.trim()) {
      error.value = t('landingHouse.modal.validationName')
      return false
    }
    return true
  }
  if (step === 2) {
    if (!toE164(phone.value)) {
      error.value = t('landingHouse.modal.validationPhone')
      return false
    }
    if (!acceptTerms.value) {
      error.value = t('landingHouse.modal.validationTerms')
      return false
    }
    return true
  }
  if (step === 3) {
    if (!otp.value.trim()) {
      error.value = t('landingHouse.modal.validationOtp')
      return false
    }
    return true
  }
  return true
}

async function finishAuth() {
  persistCity()
  auth.setActiveAccountRole(BUYER_ACCOUNT_ROLE)
  captureReferralRefFromQuery(route.query.ref)
  await applyPendingReferralCode({ keepOnFailure: true })
  phase.value = 'done'
  await router.replace(buyerRoutes.marketplace)
}

async function onPrimary() {
  if (!validateBuyerStep(buyerStep.value)) return

  if (buyerStep.value === 1) {
    buyerStep.value = 2
    return
  }

  if (buyerStep.value === 2) {
    loading.value = true
    error.value = ''
    try {
      await sendOtp()
      buyerStep.value = 3
    } catch (e) {
      error.value = formatApiError(e, t('landingHouse.modal.otpFailed'))
    } finally {
      loading.value = false
    }
    return
  }

  loading.value = true
  error.value = ''
  const e164 = toE164(phone.value)
  const { first, last } = splitName(name.value)
  try {
    await auth.loginWithOtp(e164, otp.value.trim(), {
      first_name: first || undefined,
      last_name: last || undefined,
    })
    await finishAuth()
  } catch (e) {
    error.value = formatApiError(e, t('landingHouse.modal.otpInvalid'))
  } finally {
    loading.value = false
  }
}

onBeforeUnmount(() => {
  if (resendTimer) clearInterval(resendTimer)
})
</script>

<style scoped>
.gs {
  --gs-pad: clamp(1.25rem, 4vw, 2.75rem);
  padding-block: clamp(2rem, 6vw, 4rem) clamp(3rem, 8vw, 5rem);
  color: var(--lh-text, #1a1a1a);
  background:
    radial-gradient(90% 60% at 100% 0%, color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent), transparent 55%),
    var(--lh-bg, #f2f2f2);
}

.gs-shell {
  width: min(100% - var(--gs-pad) * 2, 70rem);
  margin-inline: auto;
  display: grid;
  gap: clamp(1.5rem, 4vw, 2.5rem);
  align-items: start;
}

@media (min-width: 960px) {
  .gs-shell {
    grid-template-columns: minmax(0, 1fr) minmax(20rem, 24.5rem);
  }
}

.gs-kicker {
  margin: 0 0 0.55rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
}

.gs-title {
  margin: 0 0 0.75rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.9rem, 4vw, 2.85rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.08;
  color: var(--lh-text, #1a1a1a);
}

.gs-lead,
.gs-panel-hint {
  margin: 0;
  color: var(--lh-text-muted, #3d3d3d);
  line-height: 1.5;
}

.gs-bullets {
  list-style: none;
  margin: 1.35rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.55rem;
}

.gs-bullets li {
  position: relative;
  padding-left: 1.15rem;
  color: var(--lh-text-muted, #3d3d3d);
  font-size: 0.95rem;
  line-height: 1.4;
}

.gs-bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.45rem;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--lh-accent, #f7a829);
}

.gs-panel {
  padding: clamp(1.15rem, 3vw, 1.5rem);
  border-radius: var(--lh-radius-xl, 2rem);
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  color: var(--lh-text, #1a1a1a);
  box-shadow: var(--lh-shadow-soft, 0 10px 30px rgba(0, 0, 0, 0.05));
}

.gs-panel-title {
  margin: 0 0 0.45rem;
  font-size: 1.25rem;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.gs-path-grid {
  display: grid;
  gap: 0.65rem;
  margin-top: 1rem;
}

.gs-path {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: center;
  text-align: left;
  padding: 0.9rem 1rem;
  border-radius: 1rem;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  background: color-mix(in srgb, var(--lh-bg, #f2f2f2) 65%, var(--lh-surface, #fff));
  color: inherit;
  cursor: pointer;
  transition: border-color 160ms ease, transform 160ms ease;
}

.gs-path:hover {
  border-color: color-mix(in srgb, var(--lh-primary, #5c308f) 45%, transparent);
  transform: translateY(-1px);
}

.gs-path__icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--lh-primary, #5c308f);
}

.gs-path__text {
  display: grid;
  gap: 0.15rem;
}

.gs-path__text strong {
  font-size: 0.98rem;
}

.gs-path__text span {
  font-size: 0.85rem;
  color: var(--lh-text-muted, #3d3d3d);
  line-height: 1.35;
}

.gs-alt {
  margin: 1.1rem 0 0;
  font-size: 0.9rem;
  color: var(--lh-text-muted, #3d3d3d);
}

.gs-alt a {
  color: var(--lh-primary, #5c308f);
  font-weight: 700;
  text-decoration: none;
}

.gs-form,
.gs-done,
.gs-handoff,
.gs-paths {
  display: grid;
  gap: 0.85rem;
}

.gs-form-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.gs-back {
  border: 0;
  background: transparent;
  color: var(--lh-primary, #5c308f);
  font: inherit;
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0;
  cursor: pointer;
  text-align: left;
}

.gs-step {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--lh-text-muted, #3d3d3d);
}

.gs-progress {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.4rem;
}

.gs-progress li {
  display: grid;
  gap: 0.3rem;
  font-size: 0.68rem;
  font-weight: 650;
  color: var(--lh-text-muted, #3d3d3d);
}

.gs-progress li span {
  width: 1.45rem;
  height: 1.45rem;
  border-radius: 999px;
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  font-size: 0.72rem;
}

.gs-progress li.is-active,
.gs-progress li.is-done {
  color: var(--lh-text, #1a1a1a);
}

.gs-progress li.is-active span,
.gs-progress li.is-done span {
  background: var(--lh-primary, #5c308f);
  border-color: var(--lh-primary, #5c308f);
  color: #fff;
}

.gs-pane {
  display: grid;
  gap: 0.85rem;
}

.gs-check {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.65rem;
  align-items: start;
  font-size: 0.86rem;
  line-height: 1.4;
  color: var(--lh-text-muted, #3d3d3d);
}

.gs-check a {
  color: var(--lh-primary, #5c308f);
  font-weight: 650;
}

.gs-check input {
  margin-top: 0.2rem;
}

.gs-error {
  margin: 0;
  color: var(--lh-danger, #ef4444);
  font-size: 0.88rem;
}

.gs-debug {
  margin: 0;
  font-size: 0.85rem;
  font-weight: 650;
  color: var(--lh-primary, #5c308f);
}

.gs-resend {
  justify-self: start;
  border: 0;
  background: transparent;
  color: var(--lh-primary, #5c308f);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  padding: 0;
  cursor: pointer;
}

.gs-resend:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
