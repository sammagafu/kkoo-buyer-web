<template>
  <div class="buyer-xp">
    <header class="buyer-page-head">
      <h1 class="buyer-page-head__title">{{ t('buyerXp.settings.title') }}</h1>
      <p class="buyer-page-head__meta">{{ t('buyerXp.settings.meta') }}</p>
    </header>

    <p v-if="restrictedMessage" class="buyer-xp-toast">{{ restrictedMessage }}</p>

    <section class="buyer-hub-list">
      <BuyerHubCard
        v-for="link in links"
        :key="link.labelKey"
        :title="t(link.labelKey)"
        :subtitle="t(link.subtitleKey)"
        :icon="link.icon"
        :to="link.to"
      />
    </section>

    <section class="buyer-detail-card mt-3">
      <BuyerSectionHeader :title="t('buyerXp.settings.language')" />
      <div class="buyer-ride-field">
        <select v-model="language" @change="saveLanguage">
          <option v-for="loc in supportedLocales" :key="loc.code" :value="loc.code">{{ loc.name }}</option>
        </select>
      </div>
      <p v-if="saveMsg" class="buyer-xp-toast buyer-xp-toast--ok mt-2">{{ saveMsg }}</p>
    </section>

    <!-- Danger Zone — Self-Serve Permanent Account Deletion (App Store 5.1.1(v) / Google Play) -->
    <section id="delete-account" class="buyer-detail-card buyer-danger-zone mt-4" aria-labelledby="delete-account-title">
      <div class="buyer-danger-zone__head">
        <span class="buyer-danger-zone__badge">Danger Zone</span>
        <h2 id="delete-account-title" class="buyer-danger-zone__title">Delete Account</h2>
        <p class="buyer-danger-zone__desc">
          Permanently delete your KkooApp account and scrub personal identifiers (name, phone number, email, avatar,
          linked sign-in providers, push tokens, and backup codes). All active sessions are revoked immediately.
          Anonymized financial and order tax records are retained for 7 years solely as required by Tanzanian law.
        </p>
      </div>

      <div v-if="!showDeleteConfirm" class="buyer-danger-zone__actions">
        <button type="button" class="buyer-danger-btn" @click="openDeleteConfirm">
          <Icon icon="solar:trash-bin-trash-bold" />
          <span>Delete my account permanently</span>
        </button>
        <RouterLink to="/data-deletion" class="buyer-danger-link">
          Need partial data deletion instead?
        </RouterLink>
      </div>

      <form v-else class="buyer-danger-form" @submit.prevent="confirmPermanentDeletion">
        <div class="buyer-danger-warning" role="note">
          <strong>This action is permanent and cannot be undone.</strong>
          <ul>
            <li>Your profile, phone number, email, saved addresses, and active sessions are permanently removed.</li>
            <li>You will be signed out immediately across all devices.</li>
            <li>Anonymized order/settlement records remain preserved for 7 years per Tanzanian statutory tax law.</li>
          </ul>
        </div>

        <label class="buyer-danger-field">
          <span>Reason for leaving <small>(optional)</small></span>
          <textarea
            v-model.trim="deleteReason"
            rows="2"
            maxlength="500"
            placeholder="Help us improve KkooApp (optional)"
          />
        </label>

        <label class="buyer-danger-field">
          <span>Type <strong>DELETE</strong> to confirm permanent deletion</span>
          <input
            v-model="deleteConfirmInput"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="DELETE"
            :disabled="deleting"
          />
        </label>

        <p v-if="deleteError" class="buyer-xp-toast buyer-xp-toast--err">{{ deleteError }}</p>

        <div class="buyer-danger-form__buttons">
          <button
            type="submit"
            class="buyer-danger-btn"
            :disabled="deleting || !isConfirmValid"
          >
            <Icon icon="solar:trash-bin-trash-bold" />
            <span>{{ deleting ? 'Deleting account…' : 'Confirm Permanent Deletion' }}</span>
          </button>
          <button
            type="button"
            class="buyer-danger-cancel"
            :disabled="deleting"
            @click="cancelDeleteConfirm"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { userApi } from '@/api/user'
import { deleteMyAccountPermanently } from '@/api/support'
import { useAuthStore } from '@/stores/auth'
import { formatApiError } from '@/utils/formatApiError'
import { applyLocaleFromPreference, setLocale, supportedLocales, type LocaleCode } from '@/i18n'
import BuyerSectionHeader from '@/components/buyer/experience/BuyerSectionHeader.vue'
import BuyerHubCard from '@/components/buyer/experience/BuyerHubCard.vue'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const language = ref<LocaleCode>('en')
const saveMsg = ref('')

const showDeleteConfirm = ref(false)
const deleteReason = ref('')
const deleteConfirmInput = ref('')
const deleting = ref(false)
const deleteError = ref('')

const isConfirmValid = computed(() => deleteConfirmInput.value.trim().toUpperCase() === 'DELETE')

const restrictedMessage = computed(() => {
  const restricted = String(route.query.restricted ?? '').toLowerCase()
  switch (restricted) {
    case 'admin':
      return 'No admin access on this account.'
    case 'business':
      return 'Open the seller portal on KKOO Business to register your store.'
    default:
      return ''
  }
})

const links = computed<Array<{ labelKey: string; subtitleKey: string; icon: string; to: RouteLocationRaw }>>(() => [
  { labelKey: 'buyerXp.settings.payments', subtitleKey: 'buyerXp.settings.paymentsSub', icon: 'solar:bill-list-bold', to: { name: 'buyer.payments' } },
  { labelKey: 'buyerXp.settings.editProfile', subtitleKey: 'buyerXp.settings.editProfileSub', icon: 'solar:user-id-bold', to: { name: 'account.profile' } },
  { labelKey: 'buyerXp.settings.notifications', subtitleKey: 'buyerXp.settings.notificationsSub', icon: 'solar:bell-bold', to: { name: 'account.notifications' } },
  { labelKey: 'buyerXp.settings.backupCodes', subtitleKey: 'buyerXp.settings.backupCodesSub', icon: 'solar:shield-keyhole-bold', to: { name: 'account.backup-codes' } },
  { labelKey: 'buyerXp.settings.disputes', subtitleKey: 'buyerXp.settings.disputesSub', icon: 'solar:shield-warning-bold', to: { name: 'buyer.disputes' } },
])

function openDeleteConfirm() {
  deleteError.value = ''
  deleteConfirmInput.value = ''
  showDeleteConfirm.value = true
}

function cancelDeleteConfirm() {
  showDeleteConfirm.value = false
  deleteError.value = ''
  deleteConfirmInput.value = ''
  deleteReason.value = ''
}

async function confirmPermanentDeletion() {
  if (!isConfirmValid.value || deleting.value) return
  deleteError.value = ''
  deleting.value = true
  try {
    const res = await deleteMyAccountPermanently({
      reason: deleteReason.value.trim() || undefined,
      confirm_text: 'DELETE',
      confirm: true,
    })
    await auth.clearSession()
    await router.replace({
      path: '/',
      query: {
        account_deleted: '1',
        ...(res.case_number ? { case: res.case_number } : {}),
      },
    })
  } catch (e) {
    deleteError.value = formatApiError(e, 'Could not delete your account. Please try again or contact support.')
  } finally {
    deleting.value = false
  }
}

async function load() {
  try {
    const { data } = await userApi.getMe()
    const u = data as { language_preference?: string }
    if (u.language_preference) {
      language.value = u.language_preference as LocaleCode
      applyLocaleFromPreference(u.language_preference)
    } else {
      language.value = locale.value as LocaleCode
    }
  } catch {
    language.value = locale.value as LocaleCode
  }
}

async function saveLanguage() {
  saveMsg.value = ''
  setLocale(language.value)
  try {
    await userApi.updateMe({ language_preference: language.value })
    saveMsg.value = t('buyerXp.settings.languageSaved')
  } catch (e) {
    saveMsg.value = formatApiError(e, t('buyerXp.settings.couldNotSave'))
  }
}

onMounted(() => {
  void load()
  if (route.hash === '#delete-account') {
    showDeleteConfirm.value = true
  }
})
</script>

<style scoped>
.buyer-ride-field select {
  width: 100%;
  border-radius: 0.75rem;
  padding: 0.65rem;
  border: 1px solid var(--buyer-border-strong);
  background: var(--buyer-input-bg);
  color: var(--buyer-ink);
}

.buyer-danger-zone {
  border: 1px solid color-mix(in srgb, #dc2626 36%, var(--buyer-border-strong, rgba(220, 38, 38, 0.35)));
  background: color-mix(in srgb, #dc2626 4%, var(--buyer-surface, #fff));
}

.buyer-danger-zone__badge {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: color-mix(in srgb, #dc2626 14%, transparent);
  color: #dc2626;
  margin-bottom: 0.45rem;
}

.buyer-danger-zone__title {
  margin: 0 0 0.4rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--buyer-ink);
}

.buyer-danger-zone__desc {
  margin: 0 0 1rem;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--bs-secondary-color, rgba(26, 26, 26, 0.72));
}

.buyer-danger-zone__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.25rem;
}

.buyer-danger-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  border: 0;
  border-radius: 999px;
  padding: 0.65rem 1.2rem;
  background: #dc2626;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: background 0.15s ease, opacity 0.15s ease;
}

.buyer-danger-btn:hover:not(:disabled) {
  background: #b91c1c;
}

.buyer-danger-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.buyer-danger-link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--kkoo-primary, #5c308f);
  text-decoration: none;
}

.buyer-danger-link:hover {
  text-decoration: underline;
}

.buyer-danger-form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.buyer-danger-warning {
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: var(--buyer-ink);
  font-size: 0.85rem;
  line-height: 1.5;
}

.buyer-danger-warning ul {
  margin: 0.45rem 0 0;
  padding-left: 1.2rem;
}

.buyer-danger-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--buyer-ink);
}

.buyer-danger-field small {
  font-weight: 400;
  opacity: 0.72;
}

.buyer-danger-field input,
.buyer-danger-field textarea {
  width: 100%;
  border-radius: 0.75rem;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--buyer-border-strong);
  background: var(--buyer-input-bg);
  color: var(--buyer-ink);
  font-size: 0.9rem;
}

.buyer-danger-form__buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.buyer-danger-cancel {
  border-radius: 999px;
  padding: 0.62rem 1.1rem;
  border: 1px solid var(--buyer-border-strong);
  background: transparent;
  color: var(--buyer-ink);
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
}
</style>
