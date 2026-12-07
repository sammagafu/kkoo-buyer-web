<template>
  <MarketingLayout>
    <!-- 1. Help Center Hero + Direct Contact Channels -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero-shell">
          <div class="lh-ed-hero-grid">
            <div class="lh-ed-hero-copy">
              <p class="lh-ed-kicker">
                <Icon icon="solar:headphones-round-sound-bold" width="16" height="16" aria-hidden="true" />
                <span>Help Center · Dar es Salaam</span>
              </p>
              <h1 class="lh-ed-h1">How can our Dar es Salaam support desk help?</h1>
              <p class="lh-ed-lead">
                Reach a real person on WhatsApp, open Live Support Chat, call our desk, or submit a tracked support ticket —
                backed by {{ companyLegal.legalEntity }} at {{ companyLegal.officeAddress }}.
              </p>
              <div class="lh-ed-actions">
                <LhButton as="a" href="#support-ticket" variant="primary" size="lg" with-well>
                  Submit a Support Ticket
                </LhButton>
                <LhButton
                  type="button"
                  variant="secondary"
                  size="lg"
                  :disabled="openingChat"
                  @click="handleOpenLiveChat"
                >
                  {{ openingChat ? 'Opening Live Chat…' : 'Open Live Support Chat' }}
                </LhButton>
              </div>
              <p v-if="chatError" class="sh-inline-error" role="alert">{{ chatError }}</p>
              <div class="lh-ed-assurance">
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:clock-circle-bold" width="16" height="16" aria-hidden="true" />
                  {{ companyLegal.supportHours }}
                </span>
                <span class="lh-ed-assurance__item">
                  <Icon icon="solar:buildings-bold" width="16" height="16" aria-hidden="true" />
                  {{ companyLegal.officeAddress }}
                </span>
              </div>
            </div>

            <!-- Direct Contact Grid Card -->
            <div class="lh-ed-preview sh-channels" aria-label="Direct support contact channels">
              <div class="sh-channels__head">
                <span class="lh-ed-badge lh-ed-badge--gold-on-dark">Direct Channels</span>
                <span class="sh-channels__hours">{{ companyLegal.supportHours }}</span>
              </div>

              <div class="sh-channels__grid">
                <a
                  :href="companyLegal.whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sh-channel-card"
                >
                  <span class="sh-channel-card__icon" aria-hidden="true">
                    <Icon icon="mdi:whatsapp" width="22" height="22" />
                  </span>
                  <div>
                    <strong>WhatsApp Support</strong>
                    <span>{{ companyLegal.supportPhoneDisplay }}</span>
                  </div>
                </a>

                <button
                  type="button"
                  class="sh-channel-card sh-channel-card--btn"
                  :disabled="openingChat"
                  @click="handleOpenLiveChat"
                >
                  <span class="sh-channel-card__icon" aria-hidden="true">
                    <Icon icon="solar:chat-round-dots-bold" width="22" height="22" />
                  </span>
                  <div>
                    <strong>{{ openingChat ? 'Starting Chat…' : 'Live Support Chat' }}</strong>
                    <span>{{ isAuthenticated ? 'Resume in-app thread' : 'Sign in to chat live' }}</span>
                  </div>
                </button>

                <a :href="companyLegal.supportPhoneHref" class="sh-channel-card">
                  <span class="sh-channel-card__icon" aria-hidden="true">
                    <Icon icon="solar:phone-calling-bold" width="22" height="22" />
                  </span>
                  <div>
                    <strong>Call Support</strong>
                    <span>{{ companyLegal.supportPhoneDisplay }}</span>
                  </div>
                </a>

                <a :href="`mailto:${companyLegal.supportEmail}`" class="sh-channel-card">
                  <span class="sh-channel-card__icon" aria-hidden="true">
                    <Icon icon="solar:letter-bold" width="22" height="22" />
                  </span>
                  <div>
                    <strong>Email Desk</strong>
                    <span>{{ companyLegal.supportEmail }}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Quick Policy Links Bar -->
    <section class="sh-policy-strip" aria-label="Quick policy links">
      <div class="lh-ed-page">
        <div class="sh-policy-bar">
          <span class="sh-policy-bar__label">Quick Policy &amp; Safety Links</span>
          <div class="sh-policy-bar__links">
            <RouterLink
              v-for="item in quickPolicyLinks"
              :key="item.to"
              :to="item.to"
              class="sh-policy-pill"
            >
              <Icon :icon="item.icon" width="15" height="15" aria-hidden="true" />
              <span>{{ item.label }}</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Role-Based Help Guides -->
    <section class="lh-ed-section">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-ed-kicker">Guides by Role</p>
          <h2 class="lh-ed-h2">Pick your role for Dar es Salaam answers.</h2>
          <p class="lh-ed-sub">
            Step-by-step answers covering Selcom escrow, free merchant storefronts, EV fleet &amp; rider payouts, and restaurant kitchens.
          </p>
        </header>

        <div class="sh-guides-grid">
          <RouterLink
            v-for="card in audienceCards"
            :key="card.name"
            :to="{ name: card.name }"
            class="lh-ed-surface-card lh-ed-surface-card--interactive sh-guide-card"
          >
            <span class="sh-guide-card__icon" aria-hidden="true">
              <Icon :icon="card.icon" width="22" height="22" />
            </span>
            <h3>{{ t(card.titleKey) }}</h3>
            <p>{{ t(card.bodyKey) }}</p>
            <span class="sh-guide-card__cta">
              {{ t('trust.supportOpen') }}
              <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
            </span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 4. My Recent Tickets (signed-in users) -->
    <section v-if="isAuthenticated" class="lh-ed-section sh-tickets-section" aria-labelledby="my-tickets-heading">
      <div class="lh-ed-page">
        <div class="sh-tickets-head">
          <div>
            <p class="lh-ed-kicker">Your Account</p>
            <h2 id="my-tickets-heading" class="lh-ed-h2">My Recent Tickets</h2>
          </div>
          <button type="button" class="sh-refresh-btn" :disabled="loadingCases" @click="loadMyCases">
            <Icon icon="solar:refresh-linear" width="16" height="16" aria-hidden="true" />
            <span>{{ loadingCases ? 'Refreshing…' : 'Refresh' }}</span>
          </button>
        </div>

        <div v-if="loadingCases && myCases.length === 0" class="lh-ed-surface-card sh-empty">
          Loading your support tickets…
        </div>
        <div v-else-if="casesError" class="lh-ed-surface-card sh-empty sh-empty--error">
          {{ casesError }}
        </div>
        <div v-else-if="myCases.length === 0" class="lh-ed-surface-card sh-empty">
          You have not submitted any support tickets yet. Use the form below whenever you need help.
        </div>
        <div v-else class="sh-cases-grid">
          <article v-for="item in myCases" :key="item.id" class="lh-ed-surface-card sh-case-card">
            <div class="sh-case-card__top">
              <span class="sh-case-num">{{ item.case_number }}</span>
              <span class="sh-case-status" :data-status="item.status.toLowerCase()">
                {{ formatStatus(item.status) }}
              </span>
            </div>
            <h3>{{ item.subject }}</h3>
            <p class="sh-case-card__meta">
              <span>{{ formatCategory(item.category) }}</span>
              <span v-if="item.order_number">· Order {{ item.order_number }}</span>
              <span>· {{ formatDate(item.created_at) }}</span>
            </p>
            <p v-if="item.resolution_note" class="sh-case-card__note">
              <strong>Resolution:</strong> {{ item.resolution_note }}
            </p>
            <p v-else-if="item.notes && item.notes.length > 0" class="sh-case-card__note">
              <strong>Latest update:</strong> {{ item.notes[item.notes.length - 1].body }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. Inline Submit a Support Ticket Form (Dark Purple Band) -->
    <section id="support-ticket" class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band sh-ticket-band">
          <div class="sh-ticket-band__grid">
            <div class="sh-ticket-band__copy">
              <p class="lh-ed-kicker lh-ed-kicker--on-dark">Tracked Support Ticket</p>
              <h2 class="lh-ed-h2">Submit a case directly to our team.</h2>
              <p class="lh-ed-sub">
                Every submission generates an immediate <code>CS-</code> tracking number routed to our
                Dar es Salaam operations desk at {{ companyLegal.officeAddress }}.
              </p>

              <ul class="sh-ticket-points" role="list">
                <li>
                  <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                  <span>Order &amp; escrow disputes reviewed within 24 hours</span>
                </li>
                <li>
                  <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                  <span>Direct escalation to <strong>{{ companyLegal.safetyEmail }}</strong> for urgent safety reports</span>
                </li>
                <li>
                  <Icon icon="solar:check-circle-bold" width="17" height="17" aria-hidden="true" />
                  <span>Office: {{ companyLegal.officeAddress }} ({{ companyLegal.supportHours }})</span>
                </li>
              </ul>
            </div>

            <div class="sh-ticket-card">
              <div v-if="createdCase" class="sh-ticket-success" role="status" aria-live="polite">
                <span class="sh-ticket-success__icon" aria-hidden="true">
                  <Icon icon="solar:check-circle-bold" width="32" height="32" />
                </span>
                <h3>Support Ticket Received</h3>
                <p>{{ createdCase.message || 'Our Dar es Salaam support desk has logged your case and will respond shortly.' }}</p>
                <div class="sh-ticket-success__ref">
                  <span>Case Number</span>
                  <strong>{{ createdCase.case_number }}</strong>
                </div>
                <LhButton variant="on-dark" @click="resetTicketForm">
                  Submit Another Ticket
                </LhButton>
              </div>

              <form v-else class="sh-form" novalidate @submit.prevent="onSubmitTicket">
                <div class="sh-form__row">
                  <label class="sh-field">
                    <span>Your Name *</span>
                    <input
                      v-model.trim="form.name"
                      type="text"
                      required
                      placeholder="e.g. Amina Hassan"
                      class="sh-input"
                    />
                  </label>
                  <label class="sh-field">
                    <span>Category *</span>
                    <select v-model="form.category" class="sh-input">
                      <option value="order_issue">Order Issue / Missing Item</option>
                      <option value="payment_refund">Selcom Payment or Refund</option>
                      <option value="ride_issue">Ride or Delivery Issue</option>
                      <option value="seller_onboarding">Seller Storefront &amp; Point of Sale</option>
                      <option value="rider_onboarding">Rider / EV Fleet Onboarding</option>
                      <option value="safety_report">Safety or Abuse Report</option>
                      <option value="general">General Question</option>
                    </select>
                  </label>
                </div>

                <div class="sh-form__row">
                  <label class="sh-field">
                    <span>Phone / WhatsApp *</span>
                    <input
                      v-model.trim="form.phone"
                      type="tel"
                      placeholder="+255 7XX XXX XXX"
                      class="sh-input"
                    />
                  </label>
                  <label class="sh-field">
                    <span>Email Address</span>
                    <input
                      v-model.trim="form.email"
                      type="email"
                      placeholder="you@example.com"
                      class="sh-input"
                    />
                  </label>
                </div>

                <div class="sh-form__row">
                  <label class="sh-field">
                    <span>Subject *</span>
                    <input
                      v-model.trim="form.subject"
                      type="text"
                      required
                      placeholder="Short summary of your issue"
                      class="sh-input"
                    />
                  </label>
                  <label class="sh-field">
                    <span>Order / Trip Number (optional)</span>
                    <input
                      v-model.trim="form.order_number"
                      type="text"
                      placeholder="e.g. ORD-10428"
                      class="sh-input"
                    />
                  </label>
                </div>

                <label class="sh-field">
                  <span>How can we help? *</span>
                  <textarea
                    v-model.trim="form.description"
                    rows="4"
                    required
                    placeholder="Include what happened, your neighborhood or shop name, and any helpful details."
                    class="sh-input sh-input--textarea"
                  />
                </label>

                <p v-if="formError" class="sh-form__error" role="alert">
                  <Icon icon="solar:danger-circle-bold" width="16" height="16" aria-hidden="true" />
                  <span>{{ formError }}</span>
                </p>

                <LhButton
                  type="submit"
                  variant="on-dark"
                  size="lg"
                  with-well
                  :disabled="submitting"
                  class="sh-form__submit"
                >
                  {{ submitting ? 'Submitting Ticket…' : 'Submit Support Ticket' }}
                </LhButton>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { companyLegal } from '@/config/company-trust'
import { useAuthStore } from '@/stores/auth'
import {
  listMySupportCases,
  submitSupportCase,
  type MySupportCase,
  type SupportCaseCategory,
  type SupportCaseCreatedResponse,
} from '@/api/support'
import { openSupportConversation } from '@/api/chat'
import { formatApiError } from '@/utils/formatApiError'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import LhButton from '@/views/marketing/partials/house/LhButton.vue'

const { t } = useI18n()
const router = useRouter()
const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)

const audienceCards = [
  {
    name: 'pages.support-buyers',
    titleKey: 'trust.navSupportBuyers',
    bodyKey: 'trust.supportBuyersTeaser',
    icon: 'solar:bag-smile-bold',
  },
  {
    name: 'pages.support-sellers',
    titleKey: 'trust.navSupportSellers',
    bodyKey: 'trust.supportSellersTeaser',
    icon: 'solar:shop-2-bold',
  },
  {
    name: 'pages.support-riders',
    titleKey: 'trust.navSupportRiders',
    bodyKey: 'trust.supportRidersTeaser',
    icon: 'solar:scooter-bold',
  },
  {
    name: 'pages.support-restaurants',
    titleKey: 'trust.navSupportRestaurants',
    bodyKey: 'trust.supportRestaurantsTeaser',
    icon: 'solar:chef-hat-bold',
  },
] as const

const quickPolicyLinks = [
  { to: '/refund-policy', label: 'Refund Policy', icon: 'solar:wallet-money-bold' },
  { to: '/data-deletion', label: 'Data Deletion', icon: 'solar:trash-bin-minimalistic-bold' },
  { to: '/safety', label: 'Safety Standards', icon: 'solar:shield-check-bold' },
  { to: '/child-safety', label: 'Child Safety', icon: 'solar:heart-pulse-bold' },
  { to: '/privacy-policy', label: 'Privacy Policy', icon: 'solar:lock-keyhole-bold' },
  { to: '/terms-of-use', label: 'Terms of Use', icon: 'solar:document-text-bold' },
] as const

// Live support chat
const openingChat = ref(false)
const chatError = ref('')

async function handleOpenLiveChat() {
  chatError.value = ''
  if (!isAuthenticated.value) {
    await router.push({ path: '/auth/sign-in', query: { redirect: '/messages' } })
    return
  }

  const userId = Number(authStore.user?.id ?? 0)
  if (!Number.isFinite(userId) || userId <= 0) {
    await router.push('/messages')
    return
  }

  openingChat.value = true
  try {
    const conv = await openSupportConversation(userId)
    if (conv?.id) {
      await router.push({ name: 'buyer.messages.thread', params: { id: String(conv.id) } })
    } else {
      await router.push('/messages')
    }
  } catch (err) {
    chatError.value = formatApiError(
      err,
      'Could not start live chat right now. You can message us on WhatsApp at +255 788 419 991 or submit a ticket below.',
    )
  } finally {
    openingChat.value = false
  }
}

// My recent tickets
const myCases = ref<MySupportCase[]>([])
const loadingCases = ref(false)
const casesError = ref('')

async function loadMyCases() {
  if (!isAuthenticated.value) return
  loadingCases.value = true
  casesError.value = ''
  try {
    const res = await listMySupportCases()
    myCases.value = Array.isArray(res?.results) ? res.results : []
  } catch (err) {
    casesError.value = formatApiError(err, 'Could not load your recent support tickets.')
  } finally {
    loadingCases.value = false
  }
}

// Submit support ticket
const form = reactive<{
  name: string
  email: string
  phone: string
  category: SupportCaseCategory
  order_number: string
  subject: string
  description: string
}>({
  name: '',
  email: '',
  phone: '',
  category: 'order_issue',
  order_number: '',
  subject: '',
  description: '',
})

const submitting = ref(false)
const formError = ref('')
const createdCase = ref<SupportCaseCreatedResponse | null>(null)

function prefillFromAuth() {
  const u = authStore.user
  if (!u) return
  const fullName =
    u.full_name || [u.first_name, u.last_name].filter(Boolean).join(' ').trim() || u.username || ''
  if (!form.name && fullName) form.name = fullName
  if (!form.email && u.email) form.email = u.email
  if (!form.phone && u.phone_number) form.phone = u.phone_number
}

function resetTicketForm() {
  createdCase.value = null
  form.subject = ''
  form.description = ''
  form.order_number = ''
  formError.value = ''
}

async function onSubmitTicket() {
  formError.value = ''
  if (!form.name) {
    formError.value = 'Please enter your name.'
    return
  }
  if (!form.phone && !form.email) {
    formError.value = 'Please provide a phone / WhatsApp number or email address so we can reply.'
    return
  }
  if (!form.subject) {
    formError.value = 'Please add a short subject line.'
    return
  }
  if (!form.description) {
    formError.value = 'Please describe how our team can help you.'
    return
  }

  submitting.value = true
  try {
    const res = await submitSupportCase({
      name: form.name,
      email: form.email || undefined,
      phone: form.phone || undefined,
      category: form.category,
      subject: form.subject,
      description: form.description,
      order_number: form.order_number || undefined,
      channel: 'web',
    })
    createdCase.value = res
    if (isAuthenticated.value) {
      void loadMyCases()
    }
  } catch (err) {
    formError.value = formatApiError(
      err,
      'Could not submit your ticket right now. Please try again or reach us on WhatsApp at +255 788 419 991.',
    )
  } finally {
    submitting.value = false
  }
}

function formatStatus(status: string) {
  return status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function formatCategory(category: string) {
  const labels: Record<string, string> = {
    order_issue: 'Order Issue',
    payment_refund: 'Payment / Refund',
    ride_issue: 'Ride / Delivery',
    seller_onboarding: 'Seller Onboarding',
    rider_onboarding: 'Rider Onboarding',
    safety_report: 'Safety Report',
    data_deletion: 'Data Deletion',
    partial_data_deletion: 'Partial Data Deletion',
    city_waitlist: 'City Waitlist',
    ugc_report: 'Community Report',
    general: 'General',
  }
  return labels[category] || formatStatus(category)
}

function formatDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-TZ', { month: 'short', day: 'numeric', year: 'numeric' })
}

onMounted(() => {
  prefillFromAuth()
  if (isAuthenticated.value) {
    void loadMyCases()
  }
})
</script>

<style scoped>
.sh-inline-error {
  margin: 0.65rem 0 0;
  font-size: 0.86rem;
  font-weight: 600;
  color: #dc2626;
}

.sh-channels {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.sh-channels__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.sh-channels__hours {
  font-size: 0.76rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
}

.sh-channels__grid {
  display: grid;
  gap: 0.7rem;
}

@media (min-width: 520px) {
  .sh-channels__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sh-channel-card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem;
  align-items: center;
  padding: 0.85rem 0.95rem;
  border-radius: 0.9rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #ffffff;
  text-decoration: none;
  text-align: left;
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
}

.sh-channel-card--btn {
  width: 100%;
  cursor: pointer;
  font: inherit;
}

.sh-channel-card:hover:not(:disabled) {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(247, 168, 41, 0.65);
  color: #ffffff;
}

.sh-channel-card__icon {
  display: grid;
  place-items: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 0.7rem;
  background: rgba(247, 168, 41, 0.22);
  color: #f7a829;
}

.sh-channel-card div {
  display: grid;
  gap: 0.08rem;
  min-width: 0;
}

.sh-channel-card strong {
  font-size: 0.88rem;
  font-weight: 700;
  color: #ffffff;
}

.sh-channel-card span {
  font-size: 0.76rem;
  color: rgba(255, 255, 255, 0.8);
  overflow-wrap: anywhere;
}

/* Quick Policy Strip */
.sh-policy-strip {
  padding-block: 0.5rem 0;
}

.sh-policy-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.9rem 1.15rem;
  border-radius: 1rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.sh-policy-bar__label {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3b1a5a);
}

.sh-policy-bar__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.sh-policy-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.38rem 0.78rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 8%, transparent);
  color: var(--lh-text, #1a1a1a);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 180ms ease, color 180ms ease;
}

.sh-policy-pill:hover {
  background: var(--lh-primary, #5c308f);
  color: #ffffff;
}

/* Role guides */
.sh-guides-grid {
  display: grid;
  gap: 1.1rem;
}

@media (min-width: 640px) {
  .sh-guides-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .sh-guides-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.sh-guide-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  text-decoration: none;
  color: inherit;
}

.sh-guide-card__icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.8rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--lh-primary, #5c308f);
}

.sh-guide-card h3 {
  margin: 0.15rem 0 0;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--lh-text, #1a1a1a);
}

.sh-guide-card p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--lh-text-muted, #4a4a4a);
  flex: 1;
}

.sh-guide-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.35rem;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--lh-primary, #5c308f);
}

/* My Recent Tickets */
.sh-tickets-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.35rem;
}

.sh-refresh-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.16));
  background: var(--lh-surface, #fff);
  color: var(--lh-text, #1a1a1a);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
}

.sh-cases-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 768px) {
  .sh-cases-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sh-case-card {
  display: grid;
  gap: 0.5rem;
}

.sh-case-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.sh-case-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--lh-primary, #5c308f);
}

.sh-case-status {
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 22%, transparent);
  color: var(--lh-text, #1a1a1a);
}

.sh-case-status[data-status='resolved'],
.sh-case-status[data-status='closed'] {
  background: color-mix(in srgb, #10b981 18%, transparent);
  color: #047857;
}

.sh-case-card h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--lh-text, #1a1a1a);
}

.sh-case-card__meta {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  font-size: 0.8rem;
  color: var(--lh-text-muted, #555);
}

.sh-case-card__note {
  margin: 0.2rem 0 0;
  padding: 0.65rem 0.8rem;
  border-radius: 0.75rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 6%, transparent);
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--lh-text, #1a1a1a);
}

.sh-empty {
  text-align: center;
  color: var(--lh-text-muted, #555);
}

.sh-empty--error {
  color: #dc2626;
}

/* Ticket Dark Band */
.sh-ticket-band__grid {
  display: grid;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 920px) {
  .sh-ticket-band__grid {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 2.5rem;
  }
}

.sh-ticket-band__copy code {
  font-weight: 700;
  color: #f7a829;
}

.sh-ticket-points {
  list-style: none;
  margin: 1.35rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.sh-ticket-points li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.6rem;
  align-items: start;
  font-size: 0.88rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.88);
}

.sh-ticket-points svg {
  color: #f7a829;
  margin-top: 0.12rem;
}

.sh-ticket-card {
  padding: clamp(1.25rem, 3vw, 1.75rem);
  border-radius: 1.2rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.sh-form {
  display: grid;
  gap: 0.95rem;
}

.sh-form__row {
  display: grid;
  gap: 0.95rem;
}

@media (min-width: 600px) {
  .sh-form__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sh-field {
  display: grid;
  gap: 0.35rem;
}

.sh-field span {
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);
}

.sh-input {
  width: 100%;
  padding: 0.68rem 0.85rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(18, 8, 30, 0.55);
  color: #ffffff;
  font: inherit;
  font-size: 0.9rem;
}

.sh-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.sh-input:focus {
  outline: 2px solid #f7a829;
  outline-offset: 1px;
}

.sh-input--textarea {
  resize: vertical;
  min-height: 5.5rem;
}

.sh-form__error {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: #fca5a5;
}

.sh-form__submit {
  width: 100%;
}

.sh-ticket-success {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 0.85rem;
  padding: 1rem 0.5rem;
  color: #ffffff;
}

.sh-ticket-success__icon {
  display: grid;
  place-items: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.22);
  color: #6ee7b7;
}

.sh-ticket-success h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
}

.sh-ticket-success p {
  margin: 0;
  max-width: 28rem;
  color: rgba(255, 255, 255, 0.86);
  line-height: 1.5;
}

.sh-ticket-success__ref {
  display: grid;
  gap: 0.2rem;
  padding: 0.75rem 1.4rem;
  border-radius: 0.85rem;
  background: rgba(247, 168, 41, 0.16);
  border: 1px solid rgba(247, 168, 41, 0.45);
}

.sh-ticket-success__ref span {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.75);
}

.sh-ticket-success__ref strong {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 1.15rem;
  color: #f7a829;
}

/* Dark mode tweaks */
:global([data-bs-theme='dark']) .sh-guide-card__icon {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 16%, transparent);
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .sh-guide-card__cta,
:global([data-bs-theme='dark']) .sh-case-num {
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .sh-case-status[data-status='resolved'],
:global([data-bs-theme='dark']) .sh-case-status[data-status='closed'] {
  color: #6ee7b7;
}
</style>
