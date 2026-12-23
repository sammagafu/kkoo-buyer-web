<template>
  <MarketingLayout>
    <section class="lp-section discover-hero">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <p class="discover-eyebrow">{{ t('discover.eyebrow') }}</p>
        <h1 class="discover-title">
          {{ t('discover.heroTitle') }}
          <span>{{ t('discover.heroAccent') }}</span>
        </h1>
        <p class="discover-lead">{{ t('discover.heroLead') }}</p>
      </b-container>
    </section>

    <!-- Active Split Bill Banner / Live Tracker (via ?split=SPLIT-XXXX or after creating a split) -->
    <section v-if="activeSplit" class="lp-section pt-0 pb-4">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <div class="discover-split-tracker">
          <div class="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-3">
            <div>
              <span class="discover-card-tag discover-card-tag--group mb-2 d-inline-block">
                Split Ticket Bill · {{ activeSplit.share_code }}
              </span>
              <h2 class="h4 fw-bold mb-1">{{ activeSplit.event?.title || 'Event Tickets' }}</h2>
              <p class="small text-muted mb-0">
                {{ activeSplit.ticket_class?.name || 'Ticket' }}
                <span v-if="activeSplit.ticket_class?.is_group_package">
                  · Group of {{ activeSplit.ticket_class.group_size || 2 }}
                </span>
                <span v-if="activeSplit.host_name"> · Hosted by {{ activeSplit.host_name }}</span>
              </p>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <b-button size="sm" variant="outline-primary" @click="copySplitLink(activeSplit)">
                Copy invite link
              </b-button>
              <a
                :href="whatsappSplitShareHref(activeSplit)"
                target="_blank"
                rel="noopener"
                class="btn btn-sm btn-success"
              >
                Share on WhatsApp
              </a>
              <b-button size="sm" variant="outline-secondary" @click="refreshActiveSplit">Refresh</b-button>
              <b-button size="sm" variant="link" class="text-muted text-decoration-none" @click="activeSplit = null">
                Close
              </b-button>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="mb-3">
            <div class="d-flex justify-content-between small fw-semibold mb-1">
              <span>
                {{ activeSplit.paid_count }} of {{ activeSplit.total_shares }} friends paid
              </span>
              <span>
                {{ formatPrice(activeSplit.amount_paid, activeSplit.currency) }} / {{ formatPrice(activeSplit.total_amount, activeSplit.currency) }}
              </span>
            </div>
            <div class="discover-progress">
              <div
                class="discover-progress__bar"
                :style="{ width: `${splitProgressPercent(activeSplit)}%` }"
              />
            </div>
          </div>

          <div
            v-if="activeSplit.status === 'completed' && activeSplit.purchase?.ticket_code"
            class="alert alert-success py-2 small mb-3"
          >
            <strong>All shares paid!</strong> Official gate ticket code:
            <code class="fw-bold ms-1">{{ activeSplit.purchase.ticket_code }}</code>
          </div>

          <p v-if="splitActionMsg" class="small text-success mb-2">{{ splitActionMsg }}</p>
          <p v-if="splitActionErr" class="small text-danger mb-2">{{ splitActionErr }}</p>

          <!-- Shares list -->
          <div class="discover-split-shares">
            <div v-for="sh in activeSplit.shares" :key="sh.id" class="discover-split-share-row">
              <div>
                <div class="fw-semibold">
                  {{ sh.name }}
                  <span v-if="sh.is_host" class="badge text-bg-light border ms-1">Host</span>
                  <span v-if="sh.is_mine" class="badge text-bg-primary ms-1">You</span>
                </div>
                <div class="small text-muted">{{ sh.phone || 'Open friend slot' }}</div>
              </div>
              <div class="d-flex align-items-center gap-2">
                <strong>{{ formatPrice(sh.amount, activeSplit.currency) }}</strong>
                <span
                  v-if="sh.status === 'paid'"
                  class="badge text-bg-success"
                >
                  Paid ✓
                </span>
                <template v-else-if="activeSplit.status !== 'completed' && activeSplit.status !== 'cancelled'">
                  <KkooAccountButton
                    v-if="!isAuthenticated"
                    variant="primary"
                    size="sm"
                    :redirect-from="`/discover?split=${activeSplit.share_code}`"
                    force-sign-in
                  />
                  <b-button
                    v-else-if="sh.is_mine || activeSplit.is_host"
                    size="sm"
                    variant="primary"
                    :disabled="payingShareId === sh.id"
                    @click="paySplitShare(sh)"
                  >
                    {{ payingShareId === sh.id ? 'Opening…' : sh.is_mine ? 'Pay my share' : 'Pay share' }}
                  </b-button>
                  <b-button
                    v-else-if="!sh.user_id"
                    size="sm"
                    variant="outline-primary"
                    :disabled="claimingShareId === sh.id"
                    @click="claimAndPayShare(activeSplit.share_code, sh)"
                  >
                    {{ claimingShareId === sh.id ? 'Claiming…' : 'Claim & pay' }}
                  </b-button>
                  <span v-else class="badge text-bg-warning">Pending</span>
                </template>
              </div>
            </div>
          </div>
        </div>
      </b-container>
    </section>

    <section class="lp-section discover-surface">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <div class="discover-toolbar">
          <div class="discover-filters">
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              class="discover-filter"
              :class="{ 'discover-filter--active': activeCategory === cat.id && !groupPackagesOnly }"
              @click="selectCategory(cat.id)"
            >
              {{ cat.label }}
            </button>
            <button
              type="button"
              class="discover-filter discover-filter--group"
              :class="{ 'discover-filter--active': groupPackagesOnly }"
              @click="toggleGroupPackagesFilter"
            >
              Group packages
            </button>
          </div>
          <p v-if="loading" class="discover-note mb-0">{{ t('discover.loading') }}</p>
          <p v-else-if="error" class="discover-note discover-note--error mb-0">{{ error }}</p>
          <p v-else class="discover-note mb-0">{{ t('discover.available', { count: events.length }) }}</p>
        </div>

        <div class="discover-grid">
          <article
            v-for="event in events"
            :key="event.uuid || event.id"
            class="discover-card"
            :class="{ 'discover-card--active': selectedEvent?.id === event.id }"
            @click="openEvent(event)"
          >
            <div class="discover-card-media">
              <img
                v-if="eventCover(event)"
                :src="eventCover(event)!"
                :alt="event.title"
                class="discover-card-cover"
                loading="lazy"
              />
              <div v-else class="discover-card-cover discover-card-cover--empty" aria-hidden="true" />
            </div>
            <div class="discover-card-body">
              <div class="discover-card-top">
                <span class="discover-card-tag">{{ categoryLabel(event.category) }}</span>
                <span v-if="event.is_featured" class="discover-card-tag discover-card-tag--featured">{{ t('discover.featured') }}</span>
                <span v-if="event.has_group_packages" class="discover-card-tag discover-card-tag--group">
                  Group packages · Split bill
                </span>
              </div>
              <h3>{{ event.title }}</h3>
              <p class="discover-card-copy">{{ event.summary || event.description }}</p>
              <div class="discover-card-meta">
                <span><Icon icon="solar:calendar-bold" /> {{ formatDate(event.starts_at) }}</span>
                <span v-if="event.venue_name"><Icon icon="solar:map-point-bold" /> {{ event.venue_name }}</span>
                <span v-if="event.min_group_price" class="text-primary fw-semibold">
                  Group packages from {{ formatPrice(event.min_group_price) }}
                </span>
              </div>
            </div>
          </article>
        </div>

        <p v-if="!loading && !error && events.length === 0" class="discover-empty">{{ t('discover.empty') }}</p>
      </b-container>
    </section>

    <section v-if="selectedEvent" class="lp-section discover-detail">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <div class="discover-detail-grid">
          <div>
            <img
              v-if="eventCover(selectedEvent)"
              :src="eventCover(selectedEvent)!"
              :alt="selectedEvent.title"
              class="discover-detail-cover mb-3"
            />
            <p class="discover-detail-kicker">{{ categoryLabel(selectedEvent.category) }}</p>
            <h2 class="discover-detail-title">{{ selectedEvent.title }}</h2>
            <p class="discover-detail-copy">{{ selectedEvent.description || selectedEvent.summary }}</p>
            <ul class="discover-detail-facts">
              <li><strong>{{ t('discover.when') }}</strong> {{ formatDateTime(selectedEvent.starts_at) }}</li>
              <li v-if="selectedEvent.venue_name"><strong>{{ t('discover.where') }}</strong> {{ selectedEvent.venue_name }}, {{ selectedEvent.city }}</li>
              <li v-if="selectedEvent.organizer_name"><strong>{{ t('discover.organizer') }}</strong> {{ selectedEvent.organizer_name }}</li>
            </ul>
          </div>

          <div class="discover-tickets">
            <h3 class="discover-tickets-title">{{ t('discover.chooseTicket') }}</h3>
            <p v-if="detailLoading" class="small text-muted">{{ t('discover.loadingTickets') }}</p>
            <article
              v-for="ticketClass in ticketClasses"
              :key="ticketClass.id"
              class="discover-ticket-card"
              :class="{ 'discover-ticket-card--active': selectedClassId === ticketClass.id, 'discover-ticket-card--disabled': !ticketClass.on_sale }"
              @click="selectTicketClass(ticketClass)"
            >
              <div class="discover-ticket-head">
                <div>
                  <h4>{{ ticketClass.name }}</h4>
                  <div class="d-flex flex-wrap gap-1 mt-1">
                    <span v-if="ticketClass.is_group_package" class="discover-card-tag discover-card-tag--group">
                      Group of {{ ticketClass.group_size || 2 }}
                    </span>
                    <span v-if="ticketClass.allow_bill_split !== false" class="discover-card-tag">
                      Split bill available
                    </span>
                  </div>
                </div>
                <div class="text-end">
                  <strong>{{ formatPrice(ticketClass.price, ticketClass.currency) }}</strong>
                  <div v-if="ticketClass.is_group_package && (ticketClass.group_size || 1) >= 2" class="small text-success fw-semibold">
                    {{ formatPrice(ticketClass.per_person_price || ticketClass.price / (ticketClass.group_size || 2), ticketClass.currency) }} / person
                  </div>
                </div>
              </div>
              <p v-if="ticketClass.package_includes" class="small text-primary mb-2">
                {{ ticketClass.package_includes }}
              </p>
              <p v-if="ticketClass.description" class="small text-muted mb-2">{{ ticketClass.description }}</p>
              <p v-if="ticketClass.gift_card_amount" class="small text-success mb-2">
                Includes {{ formatPrice(ticketClass.gift_card_amount, ticketClass.currency) }} gift card
              </p>
              <p v-if="ticketClass.attendance_bonus_points" class="small text-muted mb-2">
                +{{ ticketClass.attendance_bonus_points }} points when you check in
              </p>
              <ul v-if="ticketClass.benefits?.length" class="discover-benefits">
                <li v-for="benefit in ticketClass.benefits" :key="benefit">
                  <Icon icon="solar:check-circle-bold" />
                  <span>{{ benefit }}</span>
                </li>
              </ul>
              <p class="discover-ticket-meta small mb-0">
                <span v-if="ticketClass.on_sale">{{ t('discover.remaining', { count: ticketClass.remaining }) }}</span>
                <span v-else>{{ t('discover.soldOut') }}</span>
              </p>
            </article>

            <div v-if="selectedClass" class="discover-checkout">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <label class="small fw-semibold mb-0">
                  {{ selectedClass.is_group_package ? 'Number of packages' : t('discover.quantity') }}
                </label>
                <strong class="text-primary">{{ formatPrice(checkoutTotal, selectedClass.currency) }}</strong>
              </div>
              <b-form-input v-model.number="quantity" type="number" min="1" max="10" class="mb-3" />

              <label class="small fw-semibold">{{ t('discover.attendeeName') }}</label>
              <b-form-input v-model="attendeeName" placeholder="Your full name" class="mb-3" />

              <!-- Pay Full vs Split the Bill Toggle -->
              <div v-if="selectedClass.allow_bill_split !== false" class="discover-split-box mb-3">
                <div class="d-flex gap-2 mb-2">
                  <button
                    type="button"
                    class="discover-mode-btn"
                    :class="{ 'discover-mode-btn--active': !splitEnabled }"
                    @click="splitEnabled = false"
                  >
                    Pay full bill
                  </button>
                  <button
                    type="button"
                    class="discover-mode-btn"
                    :class="{ 'discover-mode-btn--active': splitEnabled }"
                    @click="enableSplitMode"
                  >
                    Split bill with friends
                  </button>
                </div>

                <div v-if="splitEnabled" class="pt-2 border-top">
                  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                    <div class="d-flex gap-2 small">
                      <label class="d-flex align-items-center gap-1">
                        <input v-model="splitMode" type="radio" value="equal" /> Equal split
                      </label>
                      <label class="d-flex align-items-center gap-1">
                        <input v-model="splitMode" type="radio" value="custom" @change="seedCustomParticipants" /> Custom amounts
                      </label>
                    </div>
                    <div v-if="splitMode === 'equal'" class="d-flex align-items-center gap-2 small">
                      <span>People:</span>
                      <b-form-input
                        v-model.number="splitCount"
                        type="number"
                        min="2"
                        max="12"
                        size="sm"
                        style="width: 68px;"
                      />
                    </div>
                  </div>

                  <p v-if="splitMode === 'equal'" class="small text-success fw-semibold mb-2">
                    Each person pays {{ formatPrice(equalShareAmount, selectedClass.currency) }} ({{ splitCount }} people).
                    Everyone gets a link to pay their own share!
                  </p>

                  <div v-else class="d-flex flex-column gap-2 mb-2">
                    <div v-for="(p, idx) in customParticipants" :key="idx" class="row g-1 align-items-center">
                      <div class="col-4">
                        <b-form-input v-model="p.name" size="sm" :placeholder="idx === 0 ? 'You (Host)' : `Friend ${idx}`" />
                      </div>
                      <div class="col-4">
                        <b-form-input v-model="p.phone" size="sm" placeholder="Phone (optional)" />
                      </div>
                      <div class="col-3">
                        <b-form-input v-model.number="p.amount" type="number" min="1" size="sm" placeholder="TZS" />
                      </div>
                      <div class="col-1 text-end">
                        <button
                          v-if="customParticipants.length > 2 && idx > 0"
                          type="button"
                          class="btn btn-sm btn-link text-danger p-0"
                          @click="customParticipants.splice(idx, 1)"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center small">
                      <button type="button" class="btn btn-sm btn-link p-0" @click="addCustomFriend">+ Add friend</button>
                      <span :class="Math.abs(customRemaining) <= 1 ? 'text-success fw-semibold' : 'text-danger fw-semibold'">
                        {{ Math.abs(customRemaining) <= 1 ? 'Matches total ✓' : `Remaining: ${formatPrice(customRemaining, selectedClass.currency)}` }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <KkooAccountButton
                v-if="!isAuthenticated"
                variant="primary"
                size="sm"
                :redirect-from="`/discover`"
                force-sign-in
                block
              />
              <b-button
                v-else
                variant="primary"
                class="w-100"
                :disabled="purchasing || !selectedClass.on_sale || (splitEnabled && splitMode === 'custom' && Math.abs(customRemaining) > 1)"
                @click="purchaseTickets"
              >
                {{
                  purchasing
                    ? t('discover.purchasing')
                    : splitEnabled
                      ? `Create split bill (${formatPrice(checkoutTotal, selectedClass.currency)})`
                      : t('discover.buyTickets')
                }}
              </b-button>
              <p v-if="purchaseMessage" class="small text-success mt-2 mb-0">{{ purchaseMessage }}</p>
              <p v-if="purchaseError" class="small text-danger mt-2 mb-0">{{ purchaseError }}</p>
            </div>
          </div>
        </div>
      </b-container>
    </section>

    <!-- My Split Bills -->
    <section v-if="isAuthenticated && mySplits.length" class="lp-section discover-mine pt-0">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <h2 class="discover-mine-title">My Split Ticket Bills</h2>
        <div class="discover-mine-grid">
          <article
            v-for="sp in mySplits"
            :key="sp.uuid"
            class="discover-mine-card"
            style="cursor: pointer;"
            @click="activeSplit = sp"
          >
            <div class="d-flex justify-content-between align-items-start gap-2">
              <p class="discover-mine-code mb-1">{{ sp.share_code }}</p>
              <span class="badge" :class="sp.status === 'completed' ? 'text-bg-success' : 'text-bg-warning'">
                {{ sp.paid_count }}/{{ sp.total_shares }} paid
              </span>
            </div>
            <h3>{{ sp.event?.title || 'Event Tickets' }}</h3>
            <p class="small text-muted mb-1">
              {{ sp.ticket_class?.name || 'Ticket' }} · {{ formatPrice(sp.amount_paid, sp.currency) }} / {{ formatPrice(sp.total_amount, sp.currency) }}
            </p>
            <p class="small text-primary mb-0 fw-semibold">Open split tracker →</p>
          </article>
        </div>
      </b-container>
    </section>

    <section v-if="isAuthenticated && myTickets.length" class="lp-section discover-mine">
      <b-container class="px-3 px-sm-4 px-lg-4">
        <h2 class="discover-mine-title">{{ t('discover.myTickets') }}</h2>
        <div class="discover-mine-grid">
          <article v-for="ticket in myTickets" :key="ticket.uuid" class="discover-mine-card">
            <p class="discover-mine-code">{{ ticket.ticket_code }}</p>
            <h3>{{ ticket.event?.title }}</h3>
            <p class="small text-muted mb-1">{{ ticket.ticket_class?.name }} · {{ ticket.quantity }}×</p>
            <p class="small mb-2">
              <span :class="ticket.payment_status === 'paid' ? 'text-success' : 'text-warning'">
                {{ ticket.payment_status === 'paid' ? t('discover.paid') : t('discover.pendingPayment') }}
              </span>
            </p>
            <div v-if="canTransfer(ticket)" class="d-flex gap-2">
              <b-form-input
                v-model="transferPhones[ticket.id]"
                size="sm"
                type="tel"
                :placeholder="t('discover.transferHint')"
              />
              <b-button size="sm" variant="outline-primary" :disabled="transferringId === ticket.id" @click="transferTicket(ticket)">
                {{ transferringId === ticket.id ? '…' : t('discover.transfer') }}
              </b-button>
            </div>
            <a
              v-if="ticket.event?.calendar_url"
              class="small d-inline-block mt-2"
              :href="ticket.event.calendar_url"
              target="_blank"
              rel="noopener"
            >{{ t('discover.addCalendar') }}</a>
          </article>
        </div>
      </b-container>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import { formatHumanDate, formatHumanDateTime } from '@/utils/humanDate'
import KkooAccountButton from '@/components/auth/KkooAccountButton.vue'
import {
  eventsApi,
  type EventTicketClass,
  type MyTicketRow,
  type PlatformEvent,
  type TicketSplitBill,
  type TicketSplitShare,
} from '@/api/events'
import { useAuthStore } from '@/stores/auth'
import { formatApiError } from '@/utils/formatApiError'
import { resolveAssetUrl } from '@/utils/assetUrl'

const { t } = useI18n()
const route = useRoute()
const auth = useAuthStore()

const loading = ref(false)
const detailLoading = ref(false)
const purchasing = ref(false)
const error = ref('')
const purchaseError = ref('')
const purchaseMessage = ref('')
const events = ref<PlatformEvent[]>([])
const selectedEvent = ref<PlatformEvent | null>(null)
const ticketClasses = ref<EventTicketClass[]>([])
const selectedClassId = ref<number | null>(null)
const quantity = ref(1)
const attendeeName = ref('')
const myTickets = ref<MyTicketRow[]>([])
const transferPhones = ref<Record<number, string>>({})
const transferringId = ref<number | null>(null)
const mySplits = ref<TicketSplitBill[]>([])
const activeCategory = ref('all')
const groupPackagesOnly = ref(false)

// Split bill checkout state
const splitEnabled = ref(false)
const splitMode = ref<'equal' | 'custom'>('equal')
const splitCount = ref(4)
const customParticipants = ref<Array<{ name: string; phone: string; amount: number }>>([])

// Active split tracker state
const activeSplit = ref<TicketSplitBill | null>(null)
const splitActionMsg = ref('')
const splitActionErr = ref('')
const payingShareId = ref<number | null>(null)
const claimingShareId = ref<number | null>(null)

const isAuthenticated = computed(() => auth.isAuthenticated)

function eventCover(event: PlatformEvent | null | undefined) {
  if (!event?.cover_image) return null
  return resolveAssetUrl(event.cover_image)
}
const selectedClass = computed(() => ticketClasses.value.find((tc) => tc.id === selectedClassId.value) ?? null)
const checkoutTotal = computed(() => (selectedClass.value ? selectedClass.value.price * Math.max(1, quantity.value || 1) : 0))
const equalShareAmount = computed(() => Math.ceil(checkoutTotal.value / Math.max(2, splitCount.value || 2)))
const customRemaining = computed(() => {
  const sum = customParticipants.value.reduce((acc, p) => acc + (Number(p.amount) || 0), 0)
  return checkoutTotal.value - sum
})

const categories = computed(() => [
  { id: 'all', label: t('discover.categories.all') },
  { id: 'music', label: t('discover.categories.music') },
  { id: 'sports', label: t('discover.categories.sports') },
  { id: 'food', label: t('discover.categories.food') },
  { id: 'business', label: t('discover.categories.business') },
  { id: 'arts', label: t('discover.categories.arts') },
  { id: 'community', label: t('discover.categories.community') },
])

function categoryLabel(cat?: string) {
  const key = cat && cat !== 'all' ? cat : 'community'
  return t(`discover.categories.${key}`, key)
}

function formatDate(iso: string) {
  return formatHumanDate(iso)
}

function formatDateTime(iso: string) {
  return formatHumanDateTime(iso)
}

function formatPrice(amount: number, currency = 'TZS') {
  return `${currency} ${Math.round(amount).toLocaleString()}`
}

function splitProgressPercent(sp: TicketSplitBill) {
  if (!sp.total_amount) return 0
  return Math.min(100, Math.round((sp.amount_paid / sp.total_amount) * 100))
}

function splitInviteUrl(sp: TicketSplitBill) {
  return `${window.location.origin}/discover?split=${encodeURIComponent(sp.share_code)}`
}

function whatsappSplitShareHref(sp: TicketSplitBill) {
  const text = `Join our group ticket for ${sp.event?.title || 'this event'} on KkooApp! Pay your share here: ${splitInviteUrl(sp)} (Code: ${sp.share_code})`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

async function copySplitLink(sp: TicketSplitBill) {
  splitActionMsg.value = ''
  splitActionErr.value = ''
  try {
    await navigator.clipboard.writeText(splitInviteUrl(sp))
    splitActionMsg.value = 'Invite link copied! Send it to your friends so they can pay their share.'
  } catch {
    splitActionErr.value = 'Could not copy link.'
  }
}

function selectCategory(id: string) {
  activeCategory.value = id
  groupPackagesOnly.value = false
  void loadEvents()
}

function toggleGroupPackagesFilter() {
  groupPackagesOnly.value = !groupPackagesOnly.value
  if (groupPackagesOnly.value) activeCategory.value = 'all'
  void loadEvents()
}

function selectTicketClass(tc: EventTicketClass) {
  if (!tc.on_sale) return
  selectedClassId.value = tc.id
  if (tc.is_group_package && (tc.group_size ?? 1) >= 2) {
    splitCount.value = tc.group_size ?? 4
  }
}

function enableSplitMode() {
  splitEnabled.value = true
  if (selectedClass.value?.is_group_package && (selectedClass.value.group_size ?? 0) >= 2) {
    splitCount.value = selectedClass.value.group_size ?? 4
  }
  if (splitMode.value === 'custom' && customParticipants.value.length < 2) {
    seedCustomParticipants()
  }
}

function seedCustomParticipants() {
  const n = Math.max(2, Math.min(12, splitCount.value || 2))
  const total = checkoutTotal.value
  const base = Math.floor(total / n)
  const rem = Math.round(total - base * n)
  customParticipants.value = Array.from({ length: n }, (_, i) => ({
    name: i === 0 ? attendeeName.value.trim() || 'You' : `Friend ${i}`,
    phone: '',
    amount: i === 0 ? base + rem : base,
  }))
}

function addCustomFriend() {
  if (customParticipants.value.length >= 12) return
  customParticipants.value.push({
    name: `Friend ${customParticipants.value.length}`,
    phone: '',
    amount: Math.max(0, customRemaining.value),
  })
}

async function loadEvents() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await eventsApi.list({
      category: activeCategory.value === 'all' ? undefined : activeCategory.value,
      group_packages: groupPackagesOnly.value || undefined,
    })
    events.value = data.results ?? []
  } catch (e) {
    error.value = formatApiError(e, t('discover.loadFailed'))
  } finally {
    loading.value = false
  }
}

async function openEvent(event: PlatformEvent) {
  selectedEvent.value = event
  selectedClassId.value = null
  splitEnabled.value = false
  purchaseError.value = ''
  purchaseMessage.value = ''
  detailLoading.value = true
  try {
    const ref = event.slug || event.uuid || String(event.id)
    const { data } = await eventsApi.get(ref)
    selectedEvent.value = data
    ticketClasses.value = data.ticket_classes ?? []
    const firstOnSale = ticketClasses.value.find((tc) => tc.on_sale)
    if (firstOnSale) selectTicketClass(firstOnSale)
  } catch (e) {
    purchaseError.value = formatApiError(e, t('discover.loadFailed'))
  } finally {
    detailLoading.value = false
  }
}

function isEventDay(ticket: MyTicketRow) {
  const startRaw = ticket.event?.starts_at
  if (!startRaw) return false
  const start = new Date(startRaw)
  const end = ticket.event?.ends_at ? new Date(ticket.event.ends_at) : start
  if (Number.isNaN(start.getTime())) return false
  const day = (dt: Date) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime()
  const today = day(new Date())
  return today >= day(start) && today <= day(end)
}

function canTransfer(ticket: MyTicketRow) {
  return ticket.payment_status === 'paid' && ticket.status !== 'checked_in' && !isEventDay(ticket)
}

async function transferTicket(ticket: MyTicketRow) {
  const phone = (transferPhones.value[ticket.id] || '').trim()
  if (!phone) return
  transferringId.value = ticket.id
  purchaseMessage.value = ''
  purchaseError.value = ''
  try {
    const { data } = await eventsApi.transferTicket(ticket.id, phone)
    purchaseMessage.value = data.message || t('discover.transferDone')
    transferPhones.value[ticket.id] = ''
    await loadMyTickets()
  } catch (e) {
    purchaseError.value = formatApiError(e, 'Could not transfer ticket')
  } finally {
    transferringId.value = null
  }
}

async function loadMyTickets() {
  if (!isAuthenticated.value) return
  try {
    const { data } = await eventsApi.myTickets()
    myTickets.value = data.results ?? []
  } catch {
    myTickets.value = []
  }
}

async function loadMySplits() {
  if (!isAuthenticated.value) return
  try {
    const { data } = await eventsApi.mySplits()
    mySplits.value = data.results ?? []
  } catch {
    mySplits.value = []
  }
}

async function loadSplitByCode(code: string) {
  splitActionErr.value = ''
  try {
    const { data } = await eventsApi.getSplit(code)
    activeSplit.value = data
  } catch (e) {
    splitActionErr.value = formatApiError(e, 'Could not load split bill')
  }
}

async function refreshActiveSplit() {
  if (!activeSplit.value?.share_code) return
  await loadSplitByCode(activeSplit.value.share_code)
  await loadMyTickets()
  await loadMySplits()
}

async function paySplitShare(share: TicketSplitShare) {
  if (!activeSplit.value) return
  payingShareId.value = share.id
  splitActionErr.value = ''
  try {
    const redirect = `${window.location.origin}/discover?split=${encodeURIComponent(activeSplit.value.share_code)}&paid=1`
    const cancel = `${window.location.origin}/discover?split=${encodeURIComponent(activeSplit.value.share_code)}&cancelled=1`
    const { data } = await eventsApi.initiateSplitPayment({
      split_share_id: share.id,
      redirect_url: redirect,
      cancel_url: cancel,
    })
    if (data.payment_gateway_url) {
      window.location.href = data.payment_gateway_url
      return
    }
    splitActionMsg.value = 'Payment initiated. Refresh once completed.'
    await refreshActiveSplit()
  } catch (e) {
    splitActionErr.value = formatApiError(e, 'Could not start payment for this share')
  } finally {
    payingShareId.value = null
  }
}

async function claimAndPayShare(code: string, share: TicketSplitShare) {
  claimingShareId.value = share.id
  splitActionErr.value = ''
  try {
    const { data } = await eventsApi.claimSplitShare(code, { share_id: share.id })
    activeSplit.value = data
    const claimed = data.shares.find((s) => s.id === share.id)
    if (claimed) await paySplitShare(claimed)
  } catch (e) {
    splitActionErr.value = formatApiError(e, 'Could not claim this share')
  } finally {
    claimingShareId.value = null
  }
}

async function purchaseTickets() {
  if (!selectedEvent.value || !selectedClassId.value) return
  purchasing.value = true
  purchaseError.value = ''
  purchaseMessage.value = ''
  try {
    const ref = selectedEvent.value.slug || selectedEvent.value.uuid || String(selectedEvent.value.id)
    const { data: purchase } = await eventsApi.purchase(ref, {
      ticket_class_id: selectedClassId.value,
      quantity: quantity.value,
      attendee_name: attendeeName.value.trim() || undefined,
      ...(splitEnabled.value
        ? {
            split_bill: true,
            split_mode: splitMode.value,
            split_count: splitMode.value === 'equal' ? splitCount.value : customParticipants.value.length,
            ...(splitMode.value === 'custom' ? { participants: customParticipants.value } : {}),
          }
        : {}),
    })

    if (splitEnabled.value && purchase.split) {
      activeSplit.value = purchase.split
      purchaseMessage.value = purchase.message || 'Split bill created! Share the invite link or pay your share above.'
      await loadMySplits()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const redirect = `${window.location.origin}/discover?paid=1`
    const cancel = `${window.location.origin}/discover?cancelled=1`
    const { data: payment } = await eventsApi.initiatePayment({
      event_ticket_purchase_id: purchase.purchase_id,
      amount: purchase.total_amount,
      redirect_url: redirect,
      cancel_url: cancel,
    })
    if (payment.payment_gateway_url) {
      window.location.href = payment.payment_gateway_url
      return
    }
    purchaseMessage.value = t('discover.purchaseCreated', { code: purchase.ticket_code ?? '' })
    await loadMyTickets()
    await openEvent(selectedEvent.value)
  } catch (e) {
    purchaseError.value = formatApiError(e, t('discover.purchaseFailed'))
  } finally {
    purchasing.value = false
  }
}

onMounted(async () => {
  const splitQuery = String(route.query.split ?? '').trim()
  await Promise.all([
    loadEvents(),
    loadMyTickets(),
    loadMySplits(),
    ...(splitQuery ? [loadSplitByCode(splitQuery)] : []),
  ])
})
</script>

<style scoped>
.discover-hero {
  padding-block: clamp(2.5rem, 6vw, 4rem);
}
.discover-eyebrow { margin: 0 0 0.5rem; }
.discover-title { margin: 0; }
.discover-lead { margin: 0.75rem 0 0; }
.discover-toolbar { display: grid; gap: 1rem; margin-bottom: 1.25rem; }
.discover-filters { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.discover-filter {
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  background: var(--lh-surface, #fff);
  color: var(--lh-text, #1a1a1a);
  border-radius: 999px;
  padding: 0.45rem 0.9rem;
  font-size: 0.88rem;
  font-weight: 600;
}
.discover-filter--group { border-color: var(--kkoo-primary, #5c308f); color: var(--kkoo-primary, #5c308f); }
.discover-filter--active { background: var(--lh-text, #1a1a1a); color: #fff; border-color: var(--lh-text, #1a1a1a); }
.discover-note { font-size: 0.92rem; color: var(--lh-text-muted, rgba(26, 26, 26, 0.62)); }
.discover-note--error { color: #b42318; }
.discover-grid { display: grid; gap: 0.85rem; }
@media (min-width: 768px) { .discover-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .discover-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.discover-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--buyer-border);
  border-radius: 1rem;
  padding: 0;
  background: var(--buyer-surface);
  color: var(--buyer-ink);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.discover-card:hover, .discover-card--active {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px var(--buyer-shadow-color);
  border-color: var(--buyer-border-strong);
}
.discover-card-media {
  width: 100%;
  aspect-ratio: 1920 / 786;
  background: var(--buyer-chip-bg, #eef0f3);
}
.discover-card-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.discover-card-cover--empty {
  width: 100%;
  height: 100%;
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--kkoo-primary) 18%, transparent), transparent 60%),
    var(--buyer-chip-bg, #e8ebf0);
}
.discover-card-body { padding: 0.9rem 1rem 1rem; }
.discover-detail-cover {
  width: 100%;
  max-height: 22rem;
  object-fit: cover;
  border-radius: 1rem;
  border: 1px solid var(--buyer-border);
}
.discover-card-top { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.5rem; }
.discover-card-tag {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--kkoo-primary);
  background: var(--buyer-chip-bg);
  border-radius: 999px;
  padding: 0.2rem 0.55rem;
}
.discover-card-tag--featured { color: #f7a829; background: rgba(247, 168, 41, 0.16); }
.discover-card-tag--group { color: #047857; background: rgba(16, 185, 129, 0.14); }
.discover-card h3 { font-size: 1.1rem; font-weight: 800; margin-bottom: 0.35rem; }
.discover-card-copy { font-size: 0.92rem; color: var(--buyer-muted); margin-bottom: 0.75rem; }
.discover-card-meta { display: grid; gap: 0.25rem; font-size: 0.82rem; color: var(--buyer-muted); }
.discover-card-meta span { display: inline-flex; align-items: center; gap: 0.35rem; }
.discover-empty { text-align: center; color: var(--buyer-muted); padding: 2rem 0; }
.discover-detail-grid {
  display: grid;
  gap: 1.5rem;
  align-items: start;
}
@media (min-width: 992px) { .discover-detail-grid { grid-template-columns: minmax(0, 1fr) minmax(320px, 0.9fr); } }
.discover-detail-kicker {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--kkoo-primary);
}
.discover-detail-title { font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800; margin-bottom: 0.75rem; color: var(--buyer-ink); }
.discover-detail-copy { color: var(--buyer-muted); }
.discover-detail-facts { padding-left: 1rem; margin: 1rem 0 0; display: grid; gap: 0.35rem; color: var(--buyer-muted); }
.discover-tickets-title { font-size: 1.15rem; font-weight: 800; margin-bottom: 0.75rem; color: var(--buyer-ink); }
.discover-ticket-card {
  border: 1px solid var(--buyer-border);
  border-radius: 1rem;
  padding: 0.9rem;
  background: var(--buyer-surface);
  color: var(--buyer-ink);
  margin-bottom: 0.65rem;
  cursor: pointer;
}
.discover-ticket-card--active { border-color: var(--kkoo-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--kkoo-primary) 20%, transparent); }
.discover-ticket-card--disabled { opacity: 0.55; cursor: not-allowed; }
.discover-ticket-head { display: flex; justify-content: space-between; gap: 0.75rem; align-items: flex-start; margin-bottom: 0.35rem; }
.discover-ticket-head h4 { font-size: 1rem; font-weight: 800; margin: 0; }
.discover-benefits { list-style: none; padding: 0; margin: 0 0 0.5rem; display: grid; gap: 0.35rem; }
.discover-benefits li { display: flex; gap: 0.4rem; align-items: flex-start; font-size: 0.88rem; }
.discover-benefits :deep(svg) { width: 1rem; height: 1rem; color: #059669; flex-shrink: 0; margin-top: 0.1rem; }
.discover-checkout {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--buyer-border);
}
.discover-split-box {
  border: 1px solid var(--buyer-border);
  border-radius: 0.85rem;
  padding: 0.75rem;
  background: var(--buyer-surface);
}
.discover-mode-btn {
  flex: 1;
  border: 1px solid var(--buyer-border);
  background: transparent;
  color: var(--buyer-ink);
  border-radius: 0.65rem;
  padding: 0.45rem 0.65rem;
  font-size: 0.84rem;
  font-weight: 700;
}
.discover-mode-btn--active {
  background: var(--kkoo-primary, #5c308f);
  border-color: var(--kkoo-primary, #5c308f);
  color: #fff;
}
.discover-split-tracker {
  border: 1px solid var(--buyer-border-strong, #cbd5e1);
  border-radius: 1.25rem;
  padding: 1.25rem;
  background: var(--buyer-surface, #fff);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
}
.discover-progress {
  height: 10px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.08);
  overflow: hidden;
}
.discover-progress__bar {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #5c308f, #10b981);
  transition: width 0.25s ease;
}
.discover-split-shares {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.discover-split-share-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  border: 1px solid var(--buyer-border, #e5e7eb);
}
.discover-mine-title { font-size: 1.35rem; font-weight: 800; margin-bottom: 1rem; color: var(--buyer-ink); }
.discover-mine-grid { display: grid; gap: 0.75rem; }
@media (min-width: 768px) { .discover-mine-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.discover-mine-card {
  border-radius: 1rem;
  border: 1px dashed var(--buyer-border-strong);
  padding: 1rem;
  background: var(--buyer-surface);
  color: var(--buyer-ink);
}
.discover-mine-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 800;
  color: var(--kkoo-primary);
  margin-bottom: 0.35rem;
}
</style>
