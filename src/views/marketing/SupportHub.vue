<template>
  <MarketingLayout>
    <!-- 1. Open Editorial Hero -->
    <section class="lh-ed-section lh-ed-section--hero">
      <div class="lh-ed-page">
        <div class="lh-ed-hero lh-ed-hero--typo">
          <div class="lh-ed-hero__copy">
            <p class="lh-kicker">Help Center · Dar es Salaam</p>
            <h1 class="lh-ed-h1">How can our Dar es Salaam support desk help?</h1>
            <p class="lh-ed-lead">
              Reach a real person on WhatsApp, open Live Support Chat, call our desk, or submit a
              tracked support ticket — backed by {{ companyLegal.legalEntity }} at
              {{ companyLegal.officeAddress }}.
            </p>
            <div class="lh-ed-actions">
              <LhButton as="a" href="#support-ticket" variant="primary" size="lg" with-well>
                Submit a Support Ticket
              </LhButton>
              <LhButton
                type="button"
                variant="ghost"
                size="lg"
                :disabled="openingChat"
                @click="handleOpenLiveChat"
              >
                {{ openingChat ? 'Opening Live Chat…' : 'Open Live Support Chat' }}
              </LhButton>
            </div>
            <p v-if="chatError" class="sh-inline-error" role="alert">{{ chatError }}</p>
            <p class="lh-ed-meta-line">
              <span>{{ companyLegal.supportHours }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ companyLegal.officeAddress }}</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Direct Support Channels (Borderless Hairline Grid) -->
    <section class="lh-ed-section lh-ed-section--ruled">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Direct Channels</p>
          <h2 class="lh-ed-h2">Reach us the way that works fastest for you.</h2>
        </header>

        <ul class="sh-channel-list" role="list">
          <li class="sh-channel-row">
            <span class="sh-channel-row__label">WhatsApp Support</span>
            <a
              :href="companyLegal.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="sh-channel-row__value"
            >
              {{ companyLegal.supportPhoneDisplay }}
              <Icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" />
            </a>
            <span class="sh-channel-row__meta">Fastest reply · {{ companyLegal.supportHours }}</span>
          </li>

          <li class="sh-channel-row">
            <span class="sh-channel-row__label">Live Support Chat</span>
            <button
              type="button"
              class="sh-channel-row__value sh-channel-row__btn"
              :disabled="openingChat"
              @click="handleOpenLiveChat"
            >
              {{ openingChat ? 'Starting thread…' : isAuthenticated ? 'Open live support thread' : 'Sign in to chat live' }}
              <Icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" />
            </button>
            <span class="sh-channel-row__meta">Real-time chat inside your KkooApp account</span>
          </li>

          <li class="sh-channel-row">
            <span class="sh-channel-row__label">Phone Desk</span>
            <a :href="companyLegal.supportPhoneHref" class="sh-channel-row__value">
              {{ companyLegal.supportPhoneDisplay }}
              <Icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" />
            </a>
            <span class="sh-channel-row__meta">Call our Dar es Salaam team directly</span>
          </li>

          <li class="sh-channel-row">
            <span class="sh-channel-row__label">Email Support</span>
            <a :href="`mailto:${companyLegal.supportEmail}`" class="sh-channel-row__value">
              {{ companyLegal.supportEmail }}
              <Icon icon="solar:arrow-right-linear" width="16" height="16" aria-hidden="true" />
            </a>
            <span class="sh-channel-row__meta">Safety &amp; abuse: {{ companyLegal.safetyEmail }}</span>
          </li>
        </ul>

        <nav class="sh-policy-nav" aria-label="Quick policy links">
          <span class="sh-policy-nav__label">Policies:</span>
          <RouterLink v-for="item in quickPolicyLinks" :key="item.to" :to="item.to">
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>
    </section>

    <!-- 3. Guides by Role (Borderless Numbered Index Rail — matches LhFeatures / About) -->
    <section class="lh-ed-section lh-ed-section--ruled">
      <div class="lh-ed-page">
        <header class="lh-ed-head">
          <p class="lh-kicker">Guides by Role</p>
          <h2 class="lh-ed-h2">Pick your role for Dar es Salaam answers.</h2>
          <p class="lh-ed-sub">
            Clear answers covering buyer protection, free merchant storefronts, rider onboarding
            and payouts, and restaurant kitchens.
          </p>
        </header>

        <ul class="lh-features__rail sh-role-rail" role="list">
          <li v-for="(card, index) in audienceCards" :key="card.name" class="lh-feature-row is-in">
            <span class="lh-feature-row__index" aria-hidden="true">0{{ index + 1 }}</span>
            <span class="lh-feature-row__icon" aria-hidden="true">
              <Icon :icon="card.icon" width="22" height="22" />
            </span>
            <div class="lh-feature-row__copy">
              <h3>{{ t(card.titleKey) }}</h3>
              <p>{{ t(card.bodyKey) }}</p>
              <RouterLink :to="{ name: card.name }" class="lh-ed-text-link sh-role-rail__link">
                {{ t('trust.supportOpen') }}
                <Icon icon="solar:arrow-right-linear" width="15" height="15" aria-hidden="true" />
              </RouterLink>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 4. My Recent Tickets (signed-in users, hairline list) -->
    <section
      v-if="isAuthenticated"
      class="lh-ed-section lh-ed-section--ruled"
      aria-labelledby="my-tickets-heading"
    >
      <div class="lh-ed-page">
        <div class="sh-tickets-head">
          <div>
            <p class="lh-kicker">Your Account</p>
            <h2 id="my-tickets-heading" class="lh-ed-h2">My Recent Tickets</h2>
          </div>
          <button type="button" class="lh-ed-text-link sh-refresh-btn" :disabled="loadingCases" @click="loadMyCases">
            {{ loadingCases ? 'Refreshing…' : 'Refresh' }}
          </button>
        </div>

        <p v-if="loadingCases && myCases.length === 0" class="sh-empty">Loading your support tickets…</p>
        <p v-else-if="casesError" class="sh-empty sh-empty--error">{{ casesError }}</p>
        <p v-else-if="myCases.length === 0" class="sh-empty">
          You have not submitted any support tickets yet. Use the form below whenever you need help.
        </p>
        <ul v-else class="sh-cases-list" role="list">
          <li v-for="item in myCases" :key="item.id" class="sh-case-row">
            <div class="sh-case-row__meta">
              <strong>{{ item.case_number }}</strong>
              <span class="sh-case-row__status" :data-status="item.status.toLowerCase()">
                {{ formatStatus(item.status) }}
              </span>
            </div>
            <div class="sh-case-row__body">
              <h3>{{ item.subject }}</h3>
              <p class="sh-case-row__sub">
                {{ formatCategory(item.category) }}
                <template v-if="item.order_number"> · Order {{ item.order_number }}</template>
                · {{ formatDate(item.created_at) }}
              </p>
              <p v-if="item.resolution_note" class="sh-case-row__note">
                <strong>Resolution:</strong> {{ item.resolution_note }}
              </p>
              <p v-else-if="item.notes && item.notes.length > 0" class="sh-case-row__note">
                <strong>Latest update:</strong> {{ item.notes[item.notes.length - 1].body }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- 5. ONE Dark Purple Closing Band: Tracked Support Ticket Form -->
    <section id="support-ticket" class="lh-ed-section">
      <div class="lh-ed-page">
        <div class="lh-dark-band sh-ticket-band">
          <div class="sh-ticket-band__grid">
            <div class="sh-ticket-band__copy">
              <p class="lh-ed-kicker lh-ed-kicker--on-dark">Tracked Support Ticket</p>
              <h2 class="lh-ed-h2">Submit a case directly to our team.</h2>
              <p class="lh-ed-sub">
                Every submission generates an immediate <strong>CS-</strong> tracking number routed
                directly to our Dar es Salaam operations desk at {{ companyLegal.officeAddress }}.
              </p>
              <p class="sh-ticket-note">
                Order &amp; escrow disputes reviewed within 24 hours · Safety reports escalated to
                {{ companyLegal.safetyEmail }} · {{ companyLegal.supportHours }}
              </p>
            </div>

            <div class="sh-ticket-form-wrap">
              <div v-if="createdCase" class="sh-ticket-success" role="status" aria-live="polite">
                <p class="lh-ed-badge--gold-on-dark">Case Logged · {{ createdCase.case_number }}</p>
                <h3>Support Ticket Received</h3>
                <p>
                  {{ createdCase.message || 'Our Dar es Salaam support desk has logged your case and will respond shortly.' }}
                </p>
                <LhButton variant="on-dark" @click="resetTicketForm">
                  Submit Another Ticket
                </LhButton>
              </div>

              <form v-else class="sh-form" novalidate @submit.prevent="onSubmitTicket">
                <div class="sh-form__row">
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Your Name *</span>
                    <input
                      v-model.trim="form.name"
                      type="text"
                      required
                      placeholder="e.g. Amina Hassan"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Category *</span>
                    <select v-model="form.category" class="lh-ed-input lh-ed-input--on-dark">
                      <option value="order_issue">Order Issue / Missing Item</option>
                      <option value="payment_refund">Payment or Refund</option>
                      <option value="ride_issue">Ride or Delivery Issue</option>
                      <option value="seller_onboarding">Seller Storefront &amp; Point of Sale</option>
                      <option value="rider_onboarding">Rider &amp; Courier Onboarding</option>
                      <option value="safety_report">Safety or Abuse Report</option>
                      <option value="general">General Question</option>
                    </select>
                  </label>
                </div>

                <div class="sh-form__row">
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Phone / WhatsApp *</span>
                    <input
                      v-model.trim="form.phone"
                      type="tel"
                      placeholder="+255 7XX XXX XXX"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Email Address</span>
                    <input
                      v-model.trim="form.email"
                      type="email"
                      placeholder="you@example.com"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                </div>

                <div class="sh-form__row">
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Subject *</span>
                    <input
                      v-model.trim="form.subject"
                      type="text"
                      required
                      placeholder="Short summary of your issue"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                  <label class="lh-ed-field lh-ed-field--on-dark">
                    <span>Order / Trip Number (optional)</span>
                    <input
                      v-model.trim="form.order_number"
                      type="text"
                      placeholder="e.g. ORD-10428"
                      class="lh-ed-input lh-ed-input--on-dark"
                    />
                  </label>
                </div>

                <label class="lh-ed-field lh-ed-field--on-dark">
                  <span>How can we help? *</span>
                  <textarea
                    v-model.trim="form.description"
                    rows="4"
                    required
                    placeholder="Include what happened, your neighborhood or shop name, and any helpful details."
                    class="lh-ed-input lh-ed-input--on-dark lh-ed-input--textarea"
                  />
                </label>

                <p v-if="formError" class="sh-form__error" role="alert">{{ formError }}</p>

                <LhButton
                  type="submit"
                  variant="on-dark"
                  size="lg"
                  with-arrow
                  :disabled="submitting"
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
  { to: '/refund-policy', label: 'Refund Policy' },
  { to: '/data-deletion', label: 'Data Deletion' },
  { to: '/safety', label: 'Safety Standards' },
  { to: '/child-safety', label: 'Child Safety' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-of-use', label: 'Terms of Use' },
] as const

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
  margin: 0.75rem 0 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: #dc2626;
}

.sh-channel-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  border-top: 1px solid var(--lh-border-strong, rgba(31, 20, 46, 0.2));
}

@media (min-width: 760px) {
  .sh-channel-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sh-channel-row {
  padding: 1.4rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
}

@media (min-width: 760px) {
  .sh-channel-row:nth-child(odd) {
    padding-right: clamp(1.5rem, 3.5vw, 2.75rem);
    border-right: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  }

  .sh-channel-row:nth-child(even) {
    padding-left: clamp(1.5rem, 3.5vw, 2.75rem);
  }
}

.sh-channel-row__label {
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lh-eyebrow, #3B1A5A);
}

.sh-channel-row__value {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--lh-text, #1A1423);
  text-decoration: none;
  transition: color 150ms ease;
}

.sh-channel-row__btn {
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
  text-align: left;
}

.sh-channel-row__value:hover {
  color: var(--kkoo-primary-text, #5C308F);
}

.sh-channel-row__meta {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--lh-text-muted, #4E455C);
}

.sh-policy-nav {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.4rem;
  font-size: 0.9rem;
}

.sh-policy-nav__label {
  font-weight: 700;
  color: var(--lh-text-muted, #4E455C);
}

.sh-policy-nav a {
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: none;
  border-bottom: 1px solid color-mix(in srgb, var(--lh-accent, #F7A829) 70%, transparent);
  padding-bottom: 0.05rem;
}

.sh-role-rail__link {
  margin-top: 0.65rem;
  font-size: 0.9rem;
}

.sh-tickets-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.sh-refresh-btn {
  border-top: 0;
  border-left: 0;
  border-right: 0;
  background: transparent;
  padding-inline: 0;
  cursor: pointer;
  font-size: 0.9rem;
}

.sh-empty {
  margin: 0;
  padding: 1.25rem 0;
  border-top: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
  font-size: 0.95rem;
  color: var(--lh-text-muted, #4E455C);
}

.sh-empty--error {
  color: #dc2626;
}

.sh-cases-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--lh-border-strong, rgba(31, 20, 46, 0.2));
}

.sh-case-row {
  display: grid;
  gap: 0.5rem 1.5rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--lh-border, rgba(31, 20, 46, 0.11));
}

@media (min-width: 720px) {
  .sh-case-row {
    grid-template-columns: 12rem minmax(0, 1fr);
  }
}

.sh-case-row__meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.sh-case-row__meta strong {
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--lh-text, #1A1423);
}

.sh-case-row__status {
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--kkoo-accent-text, #945200);
}

.sh-case-row__status[data-status='resolved'],
.sh-case-row__status[data-status='closed'] {
  color: #15803d;
}

.sh-case-row__body h3 {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--lh-text, #1A1423);
}

.sh-case-row__sub {
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  color: var(--lh-text-muted, #4E455C);
}

.sh-case-row__note {
  margin: 0.45rem 0 0;
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--lh-text, #1A1423);
}

.sh-ticket-band__grid {
  display: grid;
  gap: clamp(1.75rem, 4vw, 3rem);
  align-items: start;
}

@media (min-width: 920px) {
  .sh-ticket-band__grid {
    grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  }
}

.sh-ticket-note {
  margin: 1.35rem 0 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(255, 250, 246, 0.72);
}

.sh-form {
  display: grid;
  gap: 1rem;
}

.sh-form__row {
  display: grid;
  gap: 1rem;
}

@media (min-width: 600px) {
  .sh-form__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sh-form__error {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: #fca5a5;
}

.sh-ticket-success {
  display: grid;
  gap: 0.75rem;
  justify-items: start;
}

.sh-ticket-success h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: #fffaf6;
}

.sh-ticket-success p {
  margin: 0;
  font-size: 0.975rem;
  line-height: 1.6;
  color: rgba(255, 250, 246, 0.86);
}

:global(html[data-bs-theme='dark']) .sh-policy-nav a {
  color: #F9B84A;
}

:global(html[data-bs-theme='dark']) .sh-case-row__status[data-status='resolved'],
:global(html[data-bs-theme='dark']) .sh-case-row__status[data-status='closed'] {
  color: #4ade80;
}
</style>
