<template>
  <Teleport to="body">
    <div v-if="!hideOnMessages" ref="widgetRoot" class="kkoo-fsw" :class="{ 'kkoo-fsw--open': open }">
      <Transition name="kkoo-fsw-pop">
        <div
          v-if="open"
          class="kkoo-fsw__popover"
          role="dialog"
          aria-modal="false"
          aria-labelledby="kkoo-fsw-title"
        >
          <header class="kkoo-fsw__head">
            <div class="kkoo-fsw__head-copy">
              <span class="kkoo-fsw__pill">KkooApp Support</span>
              <h2 id="kkoo-fsw-title" class="kkoo-fsw__title">How can we help?</h2>
              <p class="kkoo-fsw__hours">{{ contact.support_hours }}</p>
            </div>
            <button
              type="button"
              class="kkoo-fsw__close"
              aria-label="Close support menu"
              @click="closePopover"
            >
              <Icon icon="solar:close-circle-linear" />
            </button>
          </header>

          <!-- Main actions view -->
          <div v-if="mode === 'menu'" class="kkoo-fsw__body">
            <a
              :href="contact.whatsapp_href"
              target="_blank"
              rel="noopener noreferrer"
              class="kkoo-fsw__action"
            >
              <span class="kkoo-fsw__action-icon kkoo-fsw__action-icon--wa" aria-hidden="true">
                <Icon icon="mdi:whatsapp" />
              </span>
              <span class="kkoo-fsw__action-copy">
                <strong>WhatsApp Support</strong>
                <span>{{ contact.support_phone }} · {{ contact.support_hours }}</span>
              </span>
              <Icon icon="solar:arrow-right-up-linear" class="kkoo-fsw__arrow" />
            </a>

            <button
              type="button"
              class="kkoo-fsw__action"
              :disabled="startingChat"
              @click="startLiveChat"
            >
              <span class="kkoo-fsw__action-icon kkoo-fsw__action-icon--chat" aria-hidden="true">
                <Icon icon="solar:chat-round-dots-bold" />
              </span>
              <span class="kkoo-fsw__action-copy">
                <strong>{{ startingChat ? 'Opening live chat…' : 'Live Support Chat' }}</strong>
                <span>{{ isAuthenticated ? 'Chat directly with our support team' : 'Sign in to chat with KkooApp Support' }}</span>
              </span>
              <Icon icon="solar:alt-arrow-right-linear" class="kkoo-fsw__arrow" />
            </button>

            <button
              type="button"
              class="kkoo-fsw__action"
              @click="openTicketForm"
            >
              <span class="kkoo-fsw__action-icon kkoo-fsw__action-icon--ticket" aria-hidden="true">
                <Icon icon="solar:ticket-bold" />
              </span>
              <span class="kkoo-fsw__action-copy">
                <strong>Submit a Ticket</strong>
                <span>Get a CS- tracking number for order or account help</span>
              </span>
              <Icon icon="solar:alt-arrow-right-linear" class="kkoo-fsw__arrow" />
            </button>

            <p v-if="chatError" class="kkoo-fsw__error" role="alert">{{ chatError }}</p>
          </div>

          <!-- Compact inline ticket form -->
          <div v-else class="kkoo-fsw__body">
            <button type="button" class="kkoo-fsw__back" @click="mode = 'menu'">
              <Icon icon="solar:arrow-left-linear" />
              <span>Back to support options</span>
            </button>

            <div v-if="ticketResult" class="kkoo-fsw__success" role="status" aria-live="polite">
              <div class="kkoo-fsw__success-head">
                <Icon icon="solar:check-circle-bold" />
                <span>Ticket created</span>
              </div>
              <p class="kkoo-fsw__ticket-num">{{ ticketResult.case_number }}</p>
              <p class="kkoo-fsw__success-msg">{{ ticketResult.message }}</p>
              <button type="button" class="kkoo-fsw__submit kkoo-fsw__submit--ghost" @click="resetTicket">
                Submit another ticket
              </button>
            </div>

            <form v-else class="kkoo-fsw__form" novalidate @submit.prevent="onSubmitTicket">
              <div class="kkoo-fsw__field">
                <label for="fsw-category">Topic</label>
                <select id="fsw-category" v-model="ticket.category">
                  <option value="general">General question</option>
                  <option value="order_issue">Order issue</option>
                  <option value="payment_refund">Payment or refund</option>
                  <option value="ride_issue">Ride or delivery</option>
                  <option value="account">Account help</option>
                  <option value="seller_onboarding">Selling on KkooApp</option>
                  <option value="rider_onboarding">Riding with KkooApp</option>
                  <option value="safety_report">Safety report</option>
                </select>
              </div>

              <div v-if="!isAuthenticated" class="kkoo-fsw__row">
                <div class="kkoo-fsw__field">
                  <label for="fsw-name">Name</label>
                  <input
                    id="fsw-name"
                    v-model.trim="ticket.name"
                    type="text"
                    placeholder="Your name"
                    maxlength="120"
                  />
                </div>
                <div class="kkoo-fsw__field">
                  <label for="fsw-phone">Phone or Email</label>
                  <input
                    id="fsw-phone"
                    v-model.trim="ticket.contact"
                    type="text"
                    placeholder="+255… or email"
                    maxlength="160"
                  />
                </div>
              </div>

              <div class="kkoo-fsw__field">
                <label for="fsw-subject">Subject</label>
                <input
                  id="fsw-subject"
                  v-model.trim="ticket.subject"
                  type="text"
                  placeholder="Short summary of your issue"
                  maxlength="200"
                />
              </div>

              <div class="kkoo-fsw__field">
                <label for="fsw-desc">Details</label>
                <textarea
                  id="fsw-desc"
                  v-model.trim="ticket.description"
                  rows="3"
                  placeholder="Tell us what happened (include order # if relevant)"
                />
              </div>

              <div class="kkoo-fsw__field">
                <label for="fsw-order">Order number <small>(optional)</small></label>
                <input
                  id="fsw-order"
                  v-model.trim="ticket.order_number"
                  type="text"
                  placeholder="e.g. ORD-1024"
                  maxlength="64"
                />
              </div>

              <p v-if="ticketError" class="kkoo-fsw__error" role="alert">{{ ticketError }}</p>

              <button type="submit" class="kkoo-fsw__submit" :disabled="submittingTicket">
                {{ submittingTicket ? 'Sending ticket…' : 'Send Support Ticket' }}
              </button>
            </form>
          </div>

          <footer class="kkoo-fsw__foot">
            <RouterLink to="/support" class="kkoo-fsw__foot-link" @click="closePopover">
              <Icon icon="solar:question-circle-bold" />
              <span>Help Center</span>
            </RouterLink>
            <RouterLink to="/safety" class="kkoo-fsw__foot-link" @click="closePopover">
              <Icon icon="solar:shield-check-bold" />
              <span>Safety</span>
            </RouterLink>
          </footer>
        </div>
      </Transition>

      <button
        type="button"
        class="kkoo-fsw__fab"
        :aria-expanded="open"
        :aria-label="open ? 'Close support widget' : 'Open KkooApp support'"
        @click="togglePopover"
      >
        <span class="kkoo-fsw__fab-dot" aria-hidden="true" />
        <Icon :icon="open ? 'solar:close-circle-bold' : 'solar:chat-round-line-bold'" class="kkoo-fsw__fab-icon" />
        <span class="kkoo-fsw__fab-label">{{ open ? 'Close' : 'Support' }}</span>
      </button>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { Icon } from '@iconify/vue'
import { useAuthStore } from '@/stores/auth'
import { openSupportConversation } from '@/api/chat'
import {
  fetchPublicContact,
  submitSupportCase,
  type PublicContactInfo,
  type SupportCaseCreatedResponse,
} from '@/api/support'
import { formatApiError } from '@/utils/formatApiError'

const route = useRoute()
const router = useRouter()
const hideOnMessages = computed(() => String(route.path || '').startsWith('/messages'))
const auth = useAuthStore()
const { isAuthenticated, user } = storeToRefs(auth)

const widgetRoot = ref<HTMLElement | null>(null)
const open = ref(false)
const mode = ref<'menu' | 'ticket'>('menu')
const startingChat = ref(false)
const chatError = ref('')
const contactLoaded = ref(false)

const contact = reactive<Pick<PublicContactInfo, 'whatsapp_href' | 'support_phone' | 'support_hours' | 'support_email'>>({
  whatsapp_href: 'https://wa.me/255788419991',
  support_phone: '+255 788 419 991',
  support_hours: 'Mon–Sun, 07:00–22:00 EAT',
  support_email: 'info@kkooapp.co.tz',
})

const ticket = reactive({
  category: 'general',
  name: '',
  contact: '',
  subject: '',
  description: '',
  order_number: '',
})
const submittingTicket = ref(false)
const ticketError = ref('')
const ticketResult = ref<SupportCaseCreatedResponse | null>(null)

async function hydrateContact() {
  if (contactLoaded.value) return
  contactLoaded.value = true
  try {
    const data = await fetchPublicContact()
    if (data.whatsapp_href) contact.whatsapp_href = data.whatsapp_href
    if (data.support_phone) contact.support_phone = data.support_phone
    if (data.support_hours) contact.support_hours = data.support_hours
    if (data.support_email) contact.support_email = data.support_email
  } catch {
    // Keep static defaults
  }
}

function togglePopover() {
  open.value = !open.value
  if (open.value) {
    chatError.value = ''
    void hydrateContact()
  }
}

function closePopover() {
  open.value = false
}

function openTicketForm() {
  ticketError.value = ''
  mode.value = 'ticket'
}

function resetTicket() {
  ticketResult.value = null
  ticketError.value = ''
  ticket.subject = ''
  ticket.description = ''
  ticket.order_number = ''
}

async function startLiveChat() {
  chatError.value = ''
  const uid = Number(user.value?.id)
  if (!isAuthenticated.value || !Number.isFinite(uid) || uid <= 0) {
    closePopover()
    await router.push({ path: '/auth/sign-in', query: { redirect: '/messages' } })
    return
  }

  startingChat.value = true
  try {
    const conv = await openSupportConversation(uid)
    closePopover()
    if (conv?.id) {
      await router.push({ name: 'buyer.messages.thread', params: { id: String(conv.id) } })
    } else {
      await router.push('/messages')
    }
  } catch (e) {
    chatError.value = formatApiError(e, 'Could not start live support chat. Please try WhatsApp or submit a ticket.')
  } finally {
    startingChat.value = false
  }
}

async function onSubmitTicket() {
  ticketError.value = ''
  if (!ticket.subject && !ticket.description) {
    ticketError.value = 'Please enter a subject or describe how we can help.'
    return
  }

  let email: string | undefined
  let phone: string | undefined
  if (!isAuthenticated.value) {
    const raw = ticket.contact.trim()
    if (!raw) {
      ticketError.value = 'Please enter your phone number or email so we can reply.'
      return
    }
    if (raw.includes('@')) email = raw
    else phone = raw
  }

  submittingTicket.value = true
  try {
    ticketResult.value = await submitSupportCase({
      name: ticket.name || undefined,
      email,
      phone,
      category: ticket.category,
      subject: ticket.subject || undefined,
      description: ticket.description || undefined,
      order_number: ticket.order_number || undefined,
      channel: 'web',
    })
  } catch (e) {
    ticketError.value = formatApiError(e, 'Could not submit ticket. Please try again.')
  } finally {
    submittingTicket.value = false
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) closePopover()
}

function onPointerDown(e: MouseEvent) {
  if (!open.value || !widgetRoot.value) return
  if (!widgetRoot.value.contains(e.target as Node)) {
    closePopover()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('mousedown', onPointerDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('mousedown', onPointerDown)
})
</script>

<style scoped>
.kkoo-fsw {
  position: fixed;
  right: 1.15rem;
  bottom: calc(1.15rem + env(safe-area-inset-bottom, 0px));
  z-index: 1055;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

@media (max-width: 991.98px) {
  .kkoo-fsw {
    right: 0.9rem;
    bottom: calc(5.15rem + env(safe-area-inset-bottom, 0px));
  }
}

.kkoo-fsw__fab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 3.1rem;
  padding: 0 1.15rem 0 0.95rem;
  border-radius: 999px;
  border: 1.5px solid rgba(247, 168, 41, 0.45);
  background: linear-gradient(135deg, #5c308f 0%, #441f70 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.88rem;
  letter-spacing: 0.01em;
  box-shadow: 0 12px 28px rgba(92, 48, 143, 0.36);
  cursor: pointer;
  transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
}

.kkoo-fsw__fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(92, 48, 143, 0.44);
}

.kkoo-fsw__fab-dot {
  position: absolute;
  top: 0.35rem;
  right: 0.35rem;
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 999px;
  background: #f7a829;
  box-shadow: 0 0 0 2px #5c308f;
}

.kkoo-fsw__fab-icon {
  font-size: 1.25rem;
  color: #f7a829;
}

@media (max-width: 479.98px) {
  .kkoo-fsw__fab {
    padding: 0 0.9rem;
    height: 2.9rem;
    font-size: 0.82rem;
  }
}

.kkoo-fsw__popover {
  width: min(23.5rem, calc(100vw - 1.8rem));
  max-height: min(78vh, 38rem);
  overflow-y: auto;
  border-radius: 1.25rem;
  background: var(--kkoo-surface, #FFFFFF);
  color: var(--kkoo-ink, #1A1423);
  border: 1px solid var(--kkoo-border, rgba(92, 48, 143, 0.16));
  box-shadow: 0 24px 60px rgba(26, 18, 36, 0.22);
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__popover,
:global(html.theme-dark) .kkoo-fsw__popover {
  background: var(--kkoo-surface-raised, #201A2C);
  color: var(--kkoo-ink, #F5F2FA);
  border-color: var(--kkoo-border-strong, rgba(247, 168, 41, 0.24));
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.52);
}

.kkoo-fsw__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1.1rem 1.15rem 1rem;
  background: linear-gradient(135deg, #5c308f 0%, #3d1c66 100%);
  color: #ffffff;
}

.kkoo-fsw__pill {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #f7a829;
  margin-bottom: 0.2rem;
}

.kkoo-fsw__title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 1.25;
  color: #ffffff;
}

.kkoo-fsw__hours {
  margin: 0.25rem 0 0;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.88);
}

.kkoo-fsw__close {
  border: 0;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-size: 1.2rem;
  cursor: pointer;
  flex-shrink: 0;
}

.kkoo-fsw__close:hover {
  background: rgba(255, 255, 255, 0.24);
}

.kkoo-fsw__body {
  padding: 0.9rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.kkoo-fsw__action {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.72rem 0.8rem;
  border-radius: 0.9rem;
  border: 1px solid rgba(26, 18, 36, 0.1);
  background: #faf8fc;
  color: inherit;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.14s ease, background 0.14s ease, transform 0.12s ease;
}

.kkoo-fsw__action:hover:not(:disabled) {
  border-color: rgba(92, 48, 143, 0.36);
  background: #f3eef9;
  transform: translateY(-1px);
}

.kkoo-fsw__action:disabled {
  opacity: 0.65;
  cursor: wait;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__action,
:global(html.theme-dark) .kkoo-fsw__action {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.1);
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__action:hover:not(:disabled),
:global(html.theme-dark) .kkoo-fsw__action:hover:not(:disabled) {
  border-color: rgba(247, 168, 41, 0.42);
  background: rgba(255, 255, 255, 0.08);
}

.kkoo-fsw__action-icon {
  width: 2.3rem;
  height: 2.3rem;
  border-radius: 0.7rem;
  display: grid;
  place-items: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.kkoo-fsw__action-icon--wa {
  background: rgba(37, 211, 102, 0.15);
  color: #16a34a;
}

.kkoo-fsw__action-icon--chat {
  background: rgba(92, 48, 143, 0.14);
  color: #5c308f;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__action-icon--chat,
:global(html.theme-dark) .kkoo-fsw__action-icon--chat {
  background: rgba(167, 118, 224, 0.2);
  color: #d6b4fc;
}

.kkoo-fsw__action-icon--ticket {
  background: rgba(247, 168, 41, 0.18);
  color: #c97c00;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__action-icon--ticket,
:global(html.theme-dark) .kkoo-fsw__action-icon--ticket {
  color: #f7a829;
}

.kkoo-fsw__action-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.kkoo-fsw__action-copy strong {
  font-size: 0.95rem;
  font-weight: 800;
  line-height: 1.28;
}

.kkoo-fsw__action-copy span {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, #4E455C);
  line-height: 1.4;
}

.kkoo-fsw__arrow {
  font-size: 1.05rem;
  opacity: 0.7;
  flex-shrink: 0;
}

.kkoo-fsw__back {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.25rem;
  border: 0;
  background: transparent;
  padding: 0;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  cursor: pointer;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__back,
:global(html.theme-dark) .kkoo-fsw__back {
  color: var(--kkoo-accent-text, #F9B84A);
}

.kkoo-fsw__form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.kkoo-fsw__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
}

.kkoo-fsw__field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.kkoo-fsw__field label {
  font-size: 0.8125rem;
  font-weight: 700;
}

.kkoo-fsw__field small {
  font-weight: 500;
  color: var(--kkoo-text-muted, #4E455C);
}

.kkoo-fsw__field input,
.kkoo-fsw__field select,
.kkoo-fsw__field textarea {
  width: 100%;
  min-height: 2.75rem;
  border-radius: 0.7rem;
  border: 1px solid var(--kkoo-border-strong, rgba(26, 18, 36, 0.18));
  background: var(--kkoo-surface-muted, #F3EEF7);
  color: inherit;
  padding: 0.65rem 0.85rem;
  font-size: 1rem;
  line-height: 1.4;
  outline: none;
}

.kkoo-fsw__field input:focus,
.kkoo-fsw__field select:focus,
.kkoo-fsw__field textarea:focus {
  border-color: #5c308f;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__field input,
:global(html[data-bs-theme='dark']) .kkoo-fsw__field select,
:global(html[data-bs-theme='dark']) .kkoo-fsw__field textarea,
:global(html.theme-dark) .kkoo-fsw__field input,
:global(html.theme-dark) .kkoo-fsw__field select,
:global(html.theme-dark) .kkoo-fsw__field textarea {
  background: var(--kkoo-surface-muted, #292238);
  border-color: var(--kkoo-border-strong, rgba(255, 255, 255, 0.18));
  color: var(--kkoo-ink, #F5F2FA);
}

.kkoo-fsw__submit {
  width: 100%;
  min-height: 2.75rem;
  border: 0;
  border-radius: 999px;
  padding: 0.65rem 1.15rem;
  background: var(--kkoo-primary, #5C308F);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9375rem;
  cursor: pointer;
}

.kkoo-fsw__submit:hover:not(:disabled) {
  background: #482472;
}

.kkoo-fsw__submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.kkoo-fsw__submit--ghost {
  background: transparent;
  color: #5c308f;
  border: 1px solid rgba(92, 48, 143, 0.35);
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__submit--ghost,
:global(html.theme-dark) .kkoo-fsw__submit--ghost {
  color: #f7a829;
  border-color: rgba(247, 168, 41, 0.4);
}

.kkoo-fsw__error {
  margin: 0;
  padding: 0.55rem 0.7rem;
  border-radius: 0.65rem;
  background: rgba(220, 38, 38, 0.1);
  color: #b91c1c;
  font-size: 0.78rem;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__error,
:global(html.theme-dark) .kkoo-fsw__error {
  color: #fca5a5;
}

.kkoo-fsw__success {
  padding: 0.85rem;
  border-radius: 0.85rem;
  background: rgba(22, 163, 74, 0.1);
  border: 1px solid rgba(22, 163, 74, 0.3);
}

.kkoo-fsw__success-head {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: #15803d;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__success-head,
:global(html.theme-dark) .kkoo-fsw__success-head {
  color: #86efac;
}

.kkoo-fsw__ticket-num {
  margin: 0.25rem 0;
  font-size: 1.1rem;
  font-weight: 800;
}

.kkoo-fsw__success-msg {
  margin: 0 0 0.75rem;
  font-size: 0.8rem;
  line-height: 1.45;
  opacity: 0.85;
}

.kkoo-fsw__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border-top: 1px solid rgba(26, 18, 36, 0.09);
  background: rgba(92, 48, 143, 0.04);
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__foot,
:global(html.theme-dark) .kkoo-fsw__foot {
  border-top-color: rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
}

.kkoo-fsw__foot-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: none;
}

.kkoo-fsw__foot-link:hover {
  text-decoration: underline;
}

:global(html[data-bs-theme='dark']) .kkoo-fsw__foot-link,
:global(html.theme-dark) .kkoo-fsw__foot-link {
  color: #f7a829;
}

.kkoo-fsw-pop-enter-active,
.kkoo-fsw-pop-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.kkoo-fsw-pop-enter-from,
.kkoo-fsw-pop-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}
</style>
