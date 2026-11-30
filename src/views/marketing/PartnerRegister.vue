<template>
  <MarketingLayout>
    <section class="lp-section partner-reg-hero">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <div class="partner-reg-grid">
          <div class="partner-reg-intro">
            <p class="partner-reg-eyebrow">{{ t('partners.eyebrow') }}</p>
            <h1 class="partner-reg-title">
              {{ t('partners.heroTitle') }}
              <span>{{ t('partners.heroAccent') }}</span>
            </h1>
            <p class="partner-reg-lead">{{ t('partners.heroLead') }}</p>
            <ul class="partner-reg-bullets" role="list">
              <li v-for="n in 3" :key="n">
                <Icon icon="solar:check-circle-bold" width="18" height="18" aria-hidden="true" />
                <span>{{ t(`partners.bullet${n}`) }}</span>
              </li>
            </ul>
          </div>

          <article class="partner-reg-card" aria-labelledby="partner-form-title">
            <template v-if="!submitted">
              <div class="partner-reg-card__head">
                <h2 id="partner-form-title" class="partner-reg-card__title">{{ t('partners.formTitle') }}</h2>
                <p class="partner-reg-card__step">
                  {{ t('partners.stepOf', { current: step, total: STEPS }) }}
                </p>
              </div>

              <ol class="partner-reg-progress" :aria-label="t('partners.progressLabel')">
                <li
                  v-for="s in STEPS"
                  :key="s"
                  class="partner-reg-progress__item"
                  :class="{
                    'is-active': step === s,
                    'is-done': step > s,
                  }"
                  :aria-current="step === s ? 'step' : undefined"
                >
                  <span class="partner-reg-progress__dot" aria-hidden="true">{{ s }}</span>
                  <span class="partner-reg-progress__label">{{ t(`partners.steps.${s}.label`) }}</span>
                </li>
              </ol>

              <b-form class="partner-reg-form" @submit.prevent="onPrimary">
                <!-- Step 1: Company -->
                <div v-show="step === 1" class="partner-reg-pane" role="group" :aria-label="t('partners.steps.1.label')">
                  <p class="partner-reg-pane__hint">{{ t('partners.steps.1.hint') }}</p>
                  <b-form-group :label="t('partners.fields.company')">
                    <b-form-input
                      v-model="form.company_name"
                      :placeholder="t('partners.placeholders.company')"
                      autocomplete="organization"
                      required
                    />
                  </b-form-group>
                  <b-form-group :label="t('partners.fields.website')">
                    <b-form-input
                      v-model="form.website"
                      type="url"
                      placeholder="https://"
                      autocomplete="url"
                    />
                  </b-form-group>
                  <b-form-group :label="t('partners.fields.country')">
                    <b-form-input
                      v-model="form.country"
                      :placeholder="t('partners.placeholders.country')"
                      autocomplete="country-name"
                    />
                  </b-form-group>
                </div>

                <!-- Step 2: Contact -->
                <div v-show="step === 2" class="partner-reg-pane" role="group" :aria-label="t('partners.steps.2.label')">
                  <p class="partner-reg-pane__hint">{{ t('partners.steps.2.hint') }}</p>
                  <b-form-group :label="t('partners.fields.contact')">
                    <b-form-input
                      v-model="form.contact_name"
                      :placeholder="t('partners.placeholders.contact')"
                      autocomplete="name"
                      required
                    />
                  </b-form-group>
                  <b-form-group :label="t('partners.fields.email')">
                    <b-form-input
                      v-model="form.contact_email"
                      type="email"
                      :placeholder="t('partners.placeholders.email')"
                      autocomplete="email"
                      required
                    />
                  </b-form-group>
                  <b-form-group :label="t('partners.fields.phone')">
                    <b-form-input
                      v-model="form.contact_phone"
                      type="tel"
                      :placeholder="t('partners.placeholders.phone')"
                      autocomplete="tel"
                    />
                  </b-form-group>
                </div>

                <!-- Step 3: Access -->
                <div v-show="step === 3" class="partner-reg-pane" role="group" :aria-label="t('partners.steps.3.label')">
                  <p class="partner-reg-pane__hint">{{ t('partners.steps.3.hint') }}</p>
                  <b-form-group :label="t('partners.fields.useCase')">
                    <b-form-textarea
                      v-model="form.use_case"
                      rows="4"
                      :placeholder="t('partners.placeholders.useCase')"
                      required
                    />
                  </b-form-group>

                  <fieldset class="partner-reg-scopes">
                    <legend class="partner-reg-scopes__legend">{{ t('partners.fields.scopes') }}</legend>
                    <p class="partner-reg-scopes__help">{{ t('partners.scopesHelp') }}</p>
                    <div class="partner-reg-scopes__grid" role="group">
                      <button
                        v-for="scope in availableScopes"
                        :key="scope"
                        type="button"
                        class="partner-reg-scope"
                        :class="{ 'is-selected': form.requested_scopes.includes(scope) }"
                        :aria-pressed="form.requested_scopes.includes(scope)"
                        @click="toggleScope(scope)"
                      >
                        <span class="partner-reg-scope__title">{{ scopeTitle(scope) }}</span>
                        <span class="partner-reg-scope__code">{{ scope }}</span>
                      </button>
                    </div>
                    <p v-if="scopeError" class="small text-danger mb-0">{{ scopeError }}</p>
                  </fieldset>

                  <div class="partner-reg-review">
                    <p class="partner-reg-review__label">{{ t('partners.reviewLabel') }}</p>
                    <dl class="partner-reg-review__list">
                      <div>
                        <dt>{{ t('partners.fields.company') }}</dt>
                        <dd>{{ form.company_name || '—' }}</dd>
                      </div>
                      <div>
                        <dt>{{ t('partners.fields.email') }}</dt>
                        <dd>{{ form.contact_email || '—' }}</dd>
                      </div>
                      <div>
                        <dt>{{ t('partners.fields.scopes') }}</dt>
                        <dd>{{ selectedScopeLabels || '—' }}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <p v-if="error" class="small text-danger" role="alert">{{ error }}</p>

                <div class="partner-reg-actions">
                  <b-button
                    v-if="step > 1"
                    type="button"
                    variant="outline-secondary"
                    class="partner-reg-actions__back"
                    :disabled="submitting"
                    @click="goBack"
                  >
                    {{ t('partners.back') }}
                  </b-button>
                  <b-button
                    type="submit"
                    variant="primary"
                    class="partner-reg-actions__next"
                    :disabled="submitting"
                  >
                    <template v-if="step < STEPS">{{ t('partners.continue') }}</template>
                    <template v-else>{{ submitting ? t('partners.submitting') : t('partners.submit') }}</template>
                  </b-button>
                </div>
              </b-form>
            </template>

            <div v-else class="partner-reg-success" role="status" aria-live="polite">
              <div class="partner-reg-success__mark" aria-hidden="true">
                <Icon icon="solar:check-circle-bold" width="40" height="40" />
              </div>
              <p class="partner-reg-success__eyebrow">{{ t('partners.successEyebrow') }}</p>
              <p class="partner-reg-success__title">{{ t('partners.successTitle') }}</p>
              <p class="partner-reg-success__copy">{{ t('partners.successCopy') }}</p>
              <p v-if="applicationUuid" class="partner-reg-success__id">
                <span>{{ t('partners.applicationId') }}</span>
                <code>{{ applicationUuid }}</code>
              </p>
            </div>
          </article>
        </div>
      </b-container>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import { partnersApi, type PartnerScope } from '@/api/partners'
import { formatApiError } from '@/utils/formatApiError'

const { t, te } = useI18n()

const STEPS = 3 as const
const DEFAULT_SCOPES: PartnerScope[] = [
  'discover:read',
  'events:read',
  'hotels:read',
  'restaurants:read',
  'menu:read',
  'careers:read',
  'tickets:read',
]

const step = ref(1)
const submitting = ref(false)
const submitted = ref(false)
const error = ref('')
const scopeError = ref('')
const applicationUuid = ref('')
const availableScopes = ref<PartnerScope[]>([...DEFAULT_SCOPES])

const form = ref({
  company_name: '',
  contact_name: '',
  contact_email: '',
  contact_phone: '',
  website: '',
  country: 'Tanzania',
  use_case: '',
  requested_scopes: ['discover:read', 'events:read', 'hotels:read', 'restaurants:read', 'menu:read'] as PartnerScope[],
})

const selectedScopeLabels = computed(() =>
  form.value.requested_scopes.map((s) => scopeTitle(s)).join(', '),
)

function scopeTitle(scope: PartnerScope): string {
  const key = `partners.scopeLabels.${scope}`
  return te(key) ? t(key) : scope
}

function toggleScope(scope: PartnerScope) {
  scopeError.value = ''
  const list = form.value.requested_scopes
  const i = list.indexOf(scope)
  if (i >= 0) list.splice(i, 1)
  else list.push(scope)
}

function goBack() {
  error.value = ''
  scopeError.value = ''
  if (step.value > 1) step.value -= 1
}

function validateStep(current: number): boolean {
  error.value = ''
  scopeError.value = ''
  if (current === 1) {
    if (!form.value.company_name.trim()) {
      error.value = t('partners.validation.company')
      return false
    }
    return true
  }
  if (current === 2) {
    if (!form.value.contact_name.trim()) {
      error.value = t('partners.validation.contact')
      return false
    }
    const email = form.value.contact_email.trim()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error.value = t('partners.validation.email')
      return false
    }
    return true
  }
  if (current === 3) {
    if (!form.value.use_case.trim()) {
      error.value = t('partners.validation.useCase')
      return false
    }
    if (!form.value.requested_scopes.length) {
      scopeError.value = t('partners.validation.scopes')
      return false
    }
    return true
  }
  return true
}

async function onPrimary() {
  if (!validateStep(step.value)) return
  if (step.value < STEPS) {
    step.value += 1
    return
  }
  await submit()
}

async function loadScopes() {
  try {
    const { data } = await partnersApi.listScopes()
    const results = (data.results ?? []).filter(Boolean) as PartnerScope[]
    if (results.length) {
      availableScopes.value = results
      form.value.requested_scopes = results.filter((s) => s !== 'tickets:read')
    }
  } catch {
    availableScopes.value = [...DEFAULT_SCOPES]
  }
}

async function submit() {
  submitting.value = true
  error.value = ''
  try {
    const payload = {
      ...form.value,
      company_name: form.value.company_name.trim(),
      contact_name: form.value.contact_name.trim(),
      contact_email: form.value.contact_email.trim(),
      contact_phone: form.value.contact_phone.trim() || undefined,
      website: form.value.website.trim() || undefined,
      country: form.value.country.trim() || undefined,
      use_case: form.value.use_case.trim() || undefined,
      requested_scopes: form.value.requested_scopes.length ? form.value.requested_scopes : undefined,
    }
    const { data } = await partnersApi.register(payload)
    applicationUuid.value = data.application_uuid || ''
    submitted.value = true
  } catch (e) {
    error.value = formatApiError(e, t('partners.submitFailed'))
  } finally {
    submitting.value = false
  }
}

onMounted(loadScopes)
</script>

<style scoped>
.partner-reg-hero {
  padding-block: clamp(2.5rem, 6vw, 4rem);
}

.partner-reg-grid {
  display: grid;
  gap: 1.75rem;
  align-items: start;
}

@media (min-width: 992px) {
  .partner-reg-grid {
    grid-template-columns: minmax(0, 1fr) minmax(360px, 0.95fr);
    gap: 2.5rem;
  }
}

.partner-reg-bullets {
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.partner-reg-bullets li {
  display: flex;
  gap: 0.55rem;
  align-items: flex-start;
  font-size: 0.95rem;
  line-height: 1.4;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.72));
}

.partner-reg-bullets :deep(svg) {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: var(--lh-eyebrow, #3b1a5a);
}

.partner-reg-card {
  padding: clamp(1.15rem, 2.5vw, 1.5rem);
}

.partner-reg-card__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.partner-reg-card__title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}

.partner-reg-card__step {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
  white-space: nowrap;
}

.partner-reg-progress {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

.partner-reg-progress__item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  align-items: flex-start;
  min-width: 0;
}

.partner-reg-progress__dot {
  width: 1.6rem;
  height: 1.6rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.12));
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
  background: transparent;
}

.partner-reg-progress__label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.5));
  line-height: 1.2;
}

.partner-reg-progress__item.is-active .partner-reg-progress__dot,
.partner-reg-progress__item.is-done .partner-reg-progress__dot {
  background: var(--lh-eyebrow, #3b1a5a);
  border-color: var(--lh-eyebrow, #3b1a5a);
  color: #fff;
}

.partner-reg-progress__item.is-active .partner-reg-progress__label {
  color: var(--lh-text, #1a1a1a);
}

.partner-reg-pane__hint {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  line-height: 1.45;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

.partner-reg-scopes {
  margin: 0 0 1rem;
  padding: 0;
  border: 0;
}

.partner-reg-scopes__legend {
  margin: 0 0 0.35rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.partner-reg-scopes__help {
  margin: 0 0 0.75rem;
  font-size: 0.8rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
}

.partner-reg-scopes__grid {
  display: grid;
  gap: 0.5rem;
  grid-template-columns: 1fr;
}

@media (min-width: 480px) {
  .partner-reg-scopes__grid {
    grid-template-columns: 1fr 1fr;
  }
}

.partner-reg-scope {
  text-align: left;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.12));
  border-radius: 0.85rem;
  background: var(--lh-surface, #fff);
  padding: 0.7rem 0.8rem;
  display: grid;
  gap: 0.15rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.partner-reg-scope:hover {
  border-color: rgba(59, 26, 90, 0.35);
}

.partner-reg-scope.is-selected {
  border-color: var(--lh-eyebrow, #3b1a5a);
  background: rgba(59, 26, 90, 0.06);
}

.partner-reg-scope__title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
}

.partner-reg-scope__code {
  font-size: 0.7rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.5));
}

.partner-reg-review {
  margin: 0.25rem 0 1rem;
  padding: 0.85rem 0.95rem;
  border-radius: 0.9rem;
  background: rgba(0, 0, 0, 0.03);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.partner-reg-review__label {
  margin: 0 0 0.55rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
}

.partner-reg-review__list {
  margin: 0;
  display: grid;
  gap: 0.45rem;
}

.partner-reg-review__list div {
  display: grid;
  gap: 0.1rem;
}

.partner-reg-review__list dt {
  font-size: 0.72rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.5));
}

.partner-reg-review__list dd {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  word-break: break-word;
}

.partner-reg-actions {
  display: flex;
  gap: 0.65rem;
  margin-top: 0.5rem;
}

.partner-reg-actions__back {
  flex: 0 0 auto;
}

.partner-reg-actions__next {
  flex: 1 1 auto;
}

.partner-reg-success {
  padding: 1rem 0.25rem 0.5rem;
  text-align: center;
}

.partner-reg-success__mark {
  color: var(--lh-eyebrow, #3b1a5a);
  margin-bottom: 0.75rem;
}

.partner-reg-success__eyebrow {
  margin: 0 0 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.55));
}

.partner-reg-success__title {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
  font-weight: 700;
}

.partner-reg-success__copy {
  margin: 0 0 1rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.65));
}

.partner-reg-success__id {
  margin: 0;
  font-size: 0.85rem;
  display: grid;
  gap: 0.25rem;
}

.partner-reg-success__id code {
  font-size: 0.8rem;
  word-break: break-all;
}
</style>
