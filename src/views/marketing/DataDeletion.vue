<template>
  <LegalDocumentPage doc-key="dataDeletion">
    <template #after>
      <section class="dd-card" aria-labelledby="dd-form-heading">
        <div class="dd-card__header">
          <span class="dd-card__kicker">Self-serve &amp; web requests</span>
          <h2 id="dd-form-heading" class="dd-card__title">Request account or data deletion</h2>
          <p class="dd-card__lead">
            Submit a full permanent account deletion or partial data deletion request for
            <strong>KkooApp Buyers</strong>, <strong>KkooApp Business</strong>, or
            <strong>KkooApp Riders</strong>. You will receive a <code>CS-</code> tracking number immediately.
          </p>
        </div>

        <div v-if="isAuthenticated" class="dd-instant">
          <div class="dd-instant__copy">
            <p class="dd-instant__title">Signed in? Delete your account instantly</p>
            <p class="dd-instant__text">
              Permanently scrub your profile, revoke all active sessions, and close your account immediately in
              Settings without waiting for manual verification.
            </p>
          </div>
          <RouterLink to="/settings#delete-account" class="dd-btn dd-btn--danger">
            <Icon icon="solar:trash-bin-trash-bold" />
            <span>Delete My Account Instantly</span>
          </RouterLink>
        </div>

        <div v-if="submittedResult" class="dd-success" role="status" aria-live="polite">
          <div class="dd-success__badge">
            <Icon icon="solar:check-circle-bold" />
            <span>Request received</span>
          </div>
          <h3 class="dd-success__case">{{ submittedResult.case_number }}</h3>
          <p class="dd-success__msg">{{ submittedResult.message }}</p>
          <p class="dd-success__meta">
            Scope:
            <strong>{{
              submittedResult.scope === 'partial_data'
                ? 'Partial data deletion'
                : 'Full permanent account deletion'
            }}</strong>
            · Status: <strong>{{ submittedResult.status }}</strong>
          </p>
          <button type="button" class="dd-btn dd-btn--ghost" @click="resetForm">
            Submit another request
          </button>
        </div>

        <form v-else class="dd-form" novalidate @submit.prevent="onSubmit">
          <fieldset class="dd-scope">
            <legend class="dd-label">Deletion scope</legend>
            <div class="dd-scope__grid">
              <label class="dd-radio-card" :class="{ 'dd-radio-card--active': form.scope === 'full_account' }">
                <input v-model="form.scope" type="radio" name="deletion_scope" value="full_account" />
                <span class="dd-radio-card__title">Full permanent account deletion</span>
                <span class="dd-radio-card__desc">
                  Permanently scrub personal identifiers, revoke sessions, and close the account.
                </span>
              </label>

              <label class="dd-radio-card" :class="{ 'dd-radio-card--active': form.scope === 'partial_data' }">
                <input v-model="form.scope" type="radio" name="deletion_scope" value="partial_data" />
                <span class="dd-radio-card__title">Partial data deletion</span>
                <span class="dd-radio-card__desc">
                  Keep your account open and delete specific data (saved addresses, search history, marketing prefs).
                </span>
              </label>
            </div>
          </fieldset>

          <div class="dd-grid">
            <div class="dd-field">
              <label for="dd-app" class="dd-label">KkooApp application</label>
              <select id="dd-app" v-model="form.app_name" class="dd-input">
                <option value="KkooApp Buyers">KkooApp Buyers</option>
                <option value="KkooApp Business">KkooApp Business</option>
                <option value="KkooApp Riders">KkooApp Riders</option>
              </select>
            </div>

            <div class="dd-field">
              <label for="dd-name" class="dd-label">Full name</label>
              <input
                id="dd-name"
                v-model.trim="form.name"
                type="text"
                class="dd-input"
                placeholder="e.g. Amina Juma"
                autocomplete="name"
                maxlength="120"
              />
            </div>

            <div class="dd-field">
              <label for="dd-email" class="dd-label">Email address</label>
              <input
                id="dd-email"
                v-model.trim="form.email"
                type="email"
                class="dd-input"
                placeholder="you@example.com"
                autocomplete="email"
                maxlength="160"
              />
            </div>

            <div class="dd-field">
              <label for="dd-phone" class="dd-label">Registered phone number</label>
              <input
                id="dd-phone"
                v-model.trim="form.phone"
                type="tel"
                class="dd-input"
                placeholder="+255 7XX XXX XXX"
                autocomplete="tel"
                maxlength="32"
              />
            </div>
          </div>

          <div class="dd-field">
            <label for="dd-details" class="dd-label">
              Details <span class="dd-label__opt">(optional{{ form.scope === 'partial_data' ? ' — list specific data to delete' : '' }})</span>
            </label>
            <textarea
              id="dd-details"
              v-model.trim="form.details"
              rows="3"
              class="dd-input dd-textarea"
              :placeholder="
                form.scope === 'partial_data'
                  ? 'e.g. Delete my saved delivery addresses, search history, and opt me out of promotional notifications.'
                  : 'Optional note for our Data Protection Officer.'
              "
            />
          </div>

          <p v-if="errorMsg" class="dd-error" role="alert">{{ errorMsg }}</p>

          <div class="dd-actions">
            <button type="submit" class="dd-btn dd-btn--primary" :disabled="submitting">
              <Icon icon="solar:shield-check-bold" />
              <span>{{ submitting ? 'Submitting request…' : 'Submit Data Deletion Request' }}</span>
            </button>
            <span class="dd-hint">
              Provide at least an email address or registered phone number so we can verify your request and send your confirmation.
            </span>
          </div>
        </form>
      </section>
    </template>
  </LegalDocumentPage>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { Icon } from '@iconify/vue'
import LegalDocumentPage from '@/views/marketing/components/LegalDocumentPage.vue'
import { useAuthStore } from '@/stores/auth'
import {
  submitDataDeletionRequest,
  type DataDeletionRequestResponse,
  type DataDeletionScope,
} from '@/api/support'
import { formatApiError } from '@/utils/formatApiError'

const auth = useAuthStore()
const { isAuthenticated, user } = storeToRefs(auth)

const form = reactive<{
  name: string
  email: string
  phone: string
  app_name: string
  scope: DataDeletionScope
  details: string
}>({
  name: '',
  email: '',
  phone: '',
  app_name: 'KkooApp Buyers',
  scope: 'full_account',
  details: '',
})

const submitting = ref(false)
const errorMsg = ref('')
const submittedResult = ref<DataDeletionRequestResponse | null>(null)

function prefillFromUser() {
  const u = user.value
  if (!u) return
  if (!form.name) {
    form.name =
      u.full_name || [u.first_name, u.last_name].filter(Boolean).join(' ').trim() || ''
  }
  if (!form.email && u.email) form.email = u.email
  if (!form.phone && u.phone_number) form.phone = u.phone_number
}

onMounted(prefillFromUser)

async function onSubmit() {
  errorMsg.value = ''
  if (!isAuthenticated.value && !form.email && !form.phone) {
    errorMsg.value = 'Please enter your email address or registered phone number.'
    return
  }

  submitting.value = true
  try {
    submittedResult.value = await submitDataDeletionRequest({
      name: form.name || undefined,
      email: form.email || undefined,
      phone: form.phone || undefined,
      app_name: form.app_name,
      scope: form.scope,
      details: form.details || undefined,
    })
  } catch (e) {
    errorMsg.value = formatApiError(e, 'Could not submit your data deletion request. Please try again.')
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  submittedResult.value = null
  errorMsg.value = ''
  form.details = ''
  prefillFromUser()
}
</script>

<style scoped>
.dd-card {
  margin-top: 2.5rem;
  padding: clamp(1.35rem, 3vw, 2rem);
  border-radius: 1.25rem;
  background: var(--lh-surface, #ffffff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.12));
  box-shadow: 0 14px 36px rgba(26, 18, 36, 0.07);
}

:global(html[data-bs-theme='dark']) .dd-card,
:global(html.theme-dark) .dd-card {
  background: var(--lp-card-bg, #18131e);
  border-color: rgba(255, 255, 255, 0.12);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.35);
}

.dd-card__header {
  margin-bottom: 1.35rem;
}

.dd-card__kicker {
  display: inline-block;
  margin-bottom: 0.4rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--kkoo-primary, #5c308f);
}

:global(html[data-bs-theme='dark']) .dd-card__kicker,
:global(html.theme-dark) .dd-card__kicker {
  color: var(--kkoo-accent, #f7a829);
}

.dd-card__title {
  margin: 0 0 0.45rem;
  font-size: clamp(1.25rem, 2.4vw, 1.55rem);
  font-weight: 700;
  color: var(--lh-text, #1a1224);
}

:global(html[data-bs-theme='dark']) .dd-card__title,
:global(html.theme-dark) .dd-card__title {
  color: #f5ede3;
}

.dd-card__lead {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.74));
}

:global(html[data-bs-theme='dark']) .dd-card__lead,
:global(html.theme-dark) .dd-card__lead {
  color: rgba(245, 237, 227, 0.76);
}

.dd-instant {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.15rem;
  margin-bottom: 1.5rem;
  border-radius: 0.95rem;
  background: color-mix(in srgb, #dc2626 8%, transparent);
  border: 1px solid color-mix(in srgb, #dc2626 28%, transparent);
}

.dd-instant__copy {
  flex: 1 1 240px;
}

.dd-instant__title {
  margin: 0 0 0.25rem;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--lh-text, #1a1224);
}

:global(html[data-bs-theme='dark']) .dd-instant__title,
:global(html.theme-dark) .dd-instant__title {
  color: #fff4e8;
}

.dd-instant__text {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.74));
}

:global(html[data-bs-theme='dark']) .dd-instant__text,
:global(html.theme-dark) .dd-instant__text {
  color: rgba(245, 237, 227, 0.75);
}

.dd-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.dd-scope {
  border: 0;
  padding: 0;
  margin: 0;
}

.dd-scope__grid {
  display: grid;
  gap: 0.75rem;
  margin-top: 0.45rem;
}

@media (min-width: 640px) {
  .dd-scope__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.dd-radio-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem 1rem;
  border-radius: 0.9rem;
  border: 1.5px solid var(--lh-border, rgba(26, 26, 26, 0.14));
  background: transparent;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dd-radio-card input {
  position: absolute;
  top: 0.95rem;
  right: 0.95rem;
  accent-color: #5c308f;
}

.dd-radio-card--active {
  border-color: #5c308f;
  background: color-mix(in srgb, #5c308f 7%, transparent);
}

:global(html[data-bs-theme='dark']) .dd-radio-card,
:global(html.theme-dark) .dd-radio-card {
  border-color: rgba(255, 255, 255, 0.14);
}

:global(html[data-bs-theme='dark']) .dd-radio-card--active,
:global(html.theme-dark) .dd-radio-card--active {
  border-color: #f7a829;
  background: rgba(247, 168, 41, 0.1);
}

.dd-radio-card__title {
  padding-right: 1.5rem;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--lh-text, #1a1224);
}

:global(html[data-bs-theme='dark']) .dd-radio-card__title,
:global(html.theme-dark) .dd-radio-card__title {
  color: #fff4e8;
}

.dd-radio-card__desc {
  font-size: 0.82rem;
  line-height: 1.45;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.7));
}

:global(html[data-bs-theme='dark']) .dd-radio-card__desc,
:global(html.theme-dark) .dd-radio-card__desc {
  color: rgba(245, 237, 227, 0.72);
}

.dd-grid {
  display: grid;
  gap: 0.9rem;
}

@media (min-width: 640px) {
  .dd-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.dd-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.dd-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--lh-text, #1a1224);
}

:global(html[data-bs-theme='dark']) .dd-label,
:global(html.theme-dark) .dd-label {
  color: #f5ede3;
}

.dd-label__opt {
  font-weight: 400;
  opacity: 0.72;
}

.dd-input {
  width: 100%;
  border-radius: 0.75rem;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.18));
  background: var(--lh-bg, #f7f5f8);
  color: var(--lh-text, #1a1224);
  padding: 0.65rem 0.85rem;
  font-size: 0.92rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.dd-input:focus {
  border-color: #5c308f;
  box-shadow: 0 0 0 3px rgba(92, 48, 143, 0.16);
}

:global(html[data-bs-theme='dark']) .dd-input,
:global(html.theme-dark) .dd-input {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.16);
  color: #f5ede3;
}

:global(html[data-bs-theme='dark']) .dd-input:focus,
:global(html.theme-dark) .dd-input:focus {
  border-color: #f7a829;
  box-shadow: 0 0 0 3px rgba(247, 168, 41, 0.18);
}

.dd-textarea {
  resize: vertical;
  min-height: 5.5rem;
}

.dd-error {
  margin: 0;
  padding: 0.7rem 0.9rem;
  border-radius: 0.75rem;
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #b91c1c;
  font-size: 0.88rem;
  font-weight: 500;
}

:global(html[data-bs-theme='dark']) .dd-error,
:global(html.theme-dark) .dd-error {
  color: #fca5a5;
}

.dd-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
}

.dd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 999px;
  border: 0;
  padding: 0.72rem 1.35rem;
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.12s ease, opacity 0.15s ease, background 0.15s ease;
}

.dd-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.dd-btn--primary {
  background: #5c308f;
  color: #ffffff;
}

.dd-btn--primary:hover:not(:disabled) {
  background: #4b2577;
}

.dd-btn--danger {
  background: #dc2626;
  color: #ffffff;
}

.dd-btn--danger:hover {
  background: #b91c1c;
  color: #ffffff;
}

.dd-btn--ghost {
  background: transparent;
  color: #5c308f;
  border: 1px solid color-mix(in srgb, #5c308f 35%, transparent);
}

:global(html[data-bs-theme='dark']) .dd-btn--ghost,
:global(html.theme-dark) .dd-btn--ghost {
  color: #f7a829;
  border-color: rgba(247, 168, 41, 0.35);
}

.dd-hint {
  font-size: 0.8rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.65));
}

:global(html[data-bs-theme='dark']) .dd-hint,
:global(html.theme-dark) .dd-hint {
  color: rgba(245, 237, 227, 0.65);
}

.dd-success {
  padding: 1.25rem;
  border-radius: 1rem;
  background: color-mix(in srgb, #16a34a 9%, transparent);
  border: 1px solid color-mix(in srgb, #16a34a 32%, transparent);
}

.dd-success__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: #15803d;
  margin-bottom: 0.4rem;
}

:global(html[data-bs-theme='dark']) .dd-success__badge,
:global(html.theme-dark) .dd-success__badge {
  color: #86efac;
}

.dd-success__case {
  margin: 0 0 0.45rem;
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: var(--lh-text, #1a1224);
}

:global(html[data-bs-theme='dark']) .dd-success__case,
:global(html.theme-dark) .dd-success__case {
  color: #fff4e8;
}

.dd-success__msg,
.dd-success__meta {
  margin: 0 0 0.65rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.8));
}

:global(html[data-bs-theme='dark']) .dd-success__msg,
:global(html[data-bs-theme='dark']) .dd-success__meta,
:global(html.theme-dark) .dd-success__msg,
:global(html.theme-dark) .dd-success__meta {
  color: rgba(245, 237, 227, 0.82);
}
</style>
