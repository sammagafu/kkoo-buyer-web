<template>
  <div class="buyer-xp buyer-xp--wide buyer-msg-shell" :class="{ 'buyer-msg-shell--in-thread': Boolean(activeId) }">
    <div class="buyer-msg-layout">
      <!-- Inbox / Conversation List (hidden on mobile when a thread is open) -->
      <aside class="buyer-msg-sidebar" :class="{ 'is-hidden-mobile': Boolean(activeId) }">
        <header class="buyer-msg-toolbar">
          <div class="min-w-0">
            <h1 class="buyer-msg-toolbar__title">{{ t('buyerXp.messages.title') }}</h1>
            <p class="buyer-msg-toolbar__meta">{{ t('buyerXp.messages.meta') }}</p>
          </div>
          <button
            type="button"
            class="buyer-msg-support-btn"
            :disabled="openingSupport"
            @click="startSupportChat"
          >
            <Icon icon="solar:headphones-round-sound-bold" width="16" height="16" aria-hidden="true" />
            <span>{{ openingSupport ? 'Opening…' : 'Support Chat' }}</span>
          </button>
        </header>

        <p v-if="loading" class="buyer-msg-status">{{ t('buyerXp.common.loading') }}</p>
        <p v-else-if="error && !activeId" class="buyer-xp-toast buyer-xp-toast--err">{{ error }}</p>

        <div v-else-if="conversations.length" class="buyer-msg-list">
          <button
            v-for="conv in conversations"
            :key="conv.id"
            type="button"
            class="buyer-msg-row"
            :class="{ 'is-active': conv.id === activeId }"
            @click="openThread(conv.id)"
          >
            <span class="buyer-msg-row__avatar" aria-hidden="true">
              <Icon
                :icon="isSupportConv(conv) ? 'solar:headphones-round-sound-bold' : 'solar:chat-round-dots-bold'"
                width="18"
                height="18"
              />
            </span>
            <span class="buyer-msg-row__body">
              <span class="buyer-msg-row__top">
                <strong class="buyer-msg-row__name">{{ conv.other_user_display_name || conv.title }}</strong>
                <span v-if="conv.unread_count" class="buyer-msg-row__badge">{{ conv.unread_count }}</span>
              </span>
              <span class="buyer-msg-row__preview">
                {{ conv.last_message || t('buyerXp.messages.noMessages') }}
              </span>
            </span>
          </button>
        </div>

        <div v-else class="buyer-msg-empty">
          <BuyerEmptyState
            icon="solar:chat-round-bold"
            :title="t('buyerXp.messages.emptyTitle')"
            :message="t('buyerXp.messages.emptyMessage')"
          />
          <button
            type="button"
            class="buyer-msg-support-btn buyer-msg-support-btn--full"
            :disabled="openingSupport"
            @click="startSupportChat"
          >
            <Icon icon="solar:headphones-round-sound-bold" width="18" height="18" aria-hidden="true" />
            <span>{{ openingSupport ? 'Connecting to KkooApp Support…' : 'Start Live Support Chat' }}</span>
          </button>
        </div>
      </aside>

      <!-- Active Chat Pane (full viewport on mobile, right column on desktop) -->
      <section class="buyer-chat" :class="{ 'is-hidden-mobile': !activeId }">
        <template v-if="activeId">
          <header class="buyer-chat__header">
            <button
              type="button"
              class="buyer-chat__back"
              aria-label="Back to messages"
              @click="router.push({ name: 'buyer.messages' })"
            >
              <Icon icon="solar:arrow-left-linear" width="20" height="20" />
            </button>
            <div class="buyer-chat__head-copy">
              <h2 class="buyer-chat__title">{{ threadTitle }}</h2>
              <span class="buyer-chat__status">
                <span class="buyer-chat__dot" :class="{ 'is-live': streamConnected }" aria-hidden="true" />
                {{ streamConnected ? 'Live' : 'Connected' }}
              </span>
            </div>
          </header>

          <p v-if="error" class="buyer-xp-toast buyer-xp-toast--err buyer-chat__err">{{ error }}</p>

          <div ref="scrollEl" class="buyer-chat__messages">
            <p v-if="loadingMessages" class="buyer-msg-status">{{ t('buyerXp.messages.loading') }}</p>
            <div
              v-for="msg in messages"
              :key="msg.id"
              class="buyer-chat__bubble-wrap"
              :class="{ 'is-mine': (msg.sender_user_id ?? msg.sender_id) === myUserId }"
            >
              <div
                class="buyer-chat__bubble"
                :class="{ 'buyer-chat__bubble--mine': (msg.sender_user_id ?? msg.sender_id) === myUserId }"
              >
                <div class="buyer-chat__text">{{ msg.body || msg.text }}</div>
                <span v-if="msg.created_at" class="buyer-chat__time">{{ formatTime(msg.created_at) }}</span>
              </div>
            </div>
            <p v-if="!loadingMessages && !messages.length" class="buyer-msg-status">
              Send a message to start the conversation.
            </p>
          </div>

          <form class="buyer-chat__composer" @submit.prevent="send">
            <input
              v-model="draft"
              type="text"
              enterkeyhint="send"
              autocomplete="off"
              :placeholder="t('buyerXp.messages.placeholder')"
            />
            <button type="submit" :disabled="sending || !draft.trim()">
              <Icon icon="solar:plain-2-bold" width="18" height="18" aria-hidden="true" />
              <span class="buyer-chat__send-label">{{ t('buyerXp.messages.send') }}</span>
            </button>
          </form>
        </template>

        <div v-else class="buyer-chat__placeholder">
          <Icon icon="solar:chat-round-dots-bold-duotone" width="44" height="44" aria-hidden="true" />
          <h3>Select a conversation</h3>
          <p>Pick a thread on the left or start a live chat with our Dar es Salaam support desk.</p>
          <button
            type="button"
            class="buyer-msg-support-btn"
            :disabled="openingSupport"
            @click="startSupportChat"
          >
            <Icon icon="solar:headphones-round-sound-bold" width="17" height="17" aria-hidden="true" />
            <span>{{ openingSupport ? 'Opening…' : 'Chat with Support' }}</span>
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'
import { storeToRefs } from 'pinia'
import {
  listConversations,
  listMessages,
  openSupportConversation,
  sendMessage,
  markConversationRead,
  openChatStream,
  type ChatStreamController,
} from '@/api/chat'
import type { Conversation, Message } from '@/types/chat'
import { useAuthStore } from '@/stores/auth'
import { formatApiError } from '@/utils/formatApiError'
import BuyerEmptyState from '@/components/buyer/experience/BuyerEmptyState.vue'

const props = defineProps<{ id?: string }>()
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const { t } = useI18n()
const { user, accessToken } = storeToRefs(auth)

const activeId = computed(() => {
  const raw = props.id ?? route.params.id
  if (raw == null || raw === '') return null
  return Number(raw)
})

const myUserId = computed(() => Number(user.value?.id ?? 0))
const conversations = ref<Conversation[]>([])
const messages = ref<Message[]>([])
const loading = ref(false)
const loadingMessages = ref(false)
const openingSupport = ref(false)
const streamConnected = ref(false)
const error = ref('')
const draft = ref('')
const sending = ref(false)
const scrollEl = ref<HTMLElement | null>(null)
let stream: ChatStreamController | null = null

const threadTitle = computed(() => {
  const conv = conversations.value.find((c) => c.id === activeId.value)
  return conv?.other_user_display_name || conv?.title || t('buyerXp.messages.chatFallback')
})

function isSupportConv(conv: Conversation) {
  const title = String(conv.title || conv.other_user_display_name || '').toLowerCase()
  return conv.context_type === 'support' || title.includes('support')
}

function formatTime(iso?: string) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function openThread(id: number) {
  router.push({ name: 'buyer.messages.thread', params: { id: String(id) } })
}

async function startSupportChat() {
  if (!myUserId.value) {
    await router.push({ path: '/auth/sign-in', query: { redirect: '/messages' } })
    return
  }
  openingSupport.value = true
  error.value = ''
  try {
    const conv = await openSupportConversation(myUserId.value)
    await loadConversations()
    if (conv?.id) {
      await router.push({ name: 'buyer.messages.thread', params: { id: String(conv.id) } })
    }
  } catch (e) {
    error.value = formatApiError(e, 'Could not start Support Chat. Reach us on WhatsApp at +255 788 419 991.')
  } finally {
    openingSupport.value = false
  }
}

async function loadConversations() {
  loading.value = true
  try {
    const data = await listConversations({ page_size: 50 })
    conversations.value = data.results ?? []
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.messages.couldNotLoad'))
  } finally {
    loading.value = false
  }
}

function scrollToBottom() {
  if (!scrollEl.value) return
  scrollEl.value.scrollTo({ top: scrollEl.value.scrollHeight, behavior: 'smooth' })
}

async function loadThread(id: number) {
  error.value = ''
  loadingMessages.value = true
  streamConnected.value = false
  try {
    const data = await listMessages(id, { page_size: 100 })
    messages.value = data.results ?? []
    await markConversationRead(id)
    await nextTick()
    if (scrollEl.value) scrollEl.value.scrollTop = scrollEl.value.scrollHeight
    startStream(id)
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.messages.couldNotLoad'))
  } finally {
    loadingMessages.value = false
  }
}

function startStream(id: number) {
  stream?.close()
  streamConnected.value = false
  const token = accessToken.value
  if (!token) return
  streamConnected.value = true
  stream = openChatStream(id, token, {
    onMessage: (msg) => {
      streamConnected.value = true
      if (!messages.value.some((m) => m.id === msg.id)) {
        messages.value.push(msg)
        nextTick(scrollToBottom)
      }
    },
    onError: () => {
      streamConnected.value = false
    },
  })
}

async function send() {
  const id = activeId.value
  if (!id || !draft.value.trim()) return
  error.value = ''
  sending.value = true
  const text = draft.value.trim()
  draft.value = ''
  try {
    const msg = await sendMessage({ conversation_id: id, body: text, text })
    if (!messages.value.some((m) => m.id === msg.id)) messages.value.push(msg)
    await nextTick()
    scrollToBottom()
  } catch (e) {
    error.value = formatApiError(e, t('buyerXp.messages.couldNotSend'))
    draft.value = text
  } finally {
    sending.value = false
  }
}

watch(activeId, (id) => {
  if (id) void loadThread(id)
  else {
    stream?.close()
    stream = null
    streamConnected.value = false
    messages.value = []
  }
})

onMounted(() => {
  void loadConversations()
  if (activeId.value) void loadThread(activeId.value)
})

onUnmounted(() => {
  stream?.close()
})
</script>

<style scoped>
.buyer-msg-shell {
  padding-bottom: 1rem;
}

.buyer-msg-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  min-height: min(74dvh, 44rem);
}

@media (min-width: 960px) {
  .buyer-msg-layout {
    grid-template-columns: minmax(18rem, 22rem) minmax(0, 1fr);
    align-items: stretch;
  }
}

@media (max-width: 959.98px) {
  .is-hidden-mobile {
    display: none !important;
  }

  .buyer-msg-shell--in-thread {
    padding-bottom: 0;
  }
}

.buyer-msg-sidebar {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  min-width: 0;
  border: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.11));
  border-radius: 1.25rem;
  background: var(--kkoo-surface, #ffffff);
  padding: 1rem;
}

.buyer-msg-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.11));
}

.buyer-msg-toolbar__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--kkoo-ink, #1a1423);
}

.buyer-msg-toolbar__meta {
  margin: 0.15rem 0 0;
  font-size: 0.875rem;
  color: var(--kkoo-text-muted, #4e455c);
}

.buyer-msg-support-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 2.5rem;
  padding: 0.45rem 0.9rem;
  border: 0;
  border-radius: 999px;
  background: var(--kkoo-primary, #5c308f);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.buyer-msg-support-btn--full {
  width: 100%;
  margin-top: 0.75rem;
}

.buyer-msg-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  overflow-y: auto;
  max-height: 62dvh;
}

.buyer-msg-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border: 1px solid transparent;
  border-radius: 0.9rem;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;
}

.buyer-msg-row:hover {
  background: var(--kkoo-surface-muted, #f3eef7);
}

.buyer-msg-row.is-active {
  background: var(--kkoo-surface-muted, #f3eef7);
  border-color: var(--kkoo-primary, #5c308f);
}

.buyer-msg-row__avatar {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: rgba(92, 48, 143, 0.12);
  color: var(--kkoo-primary-text, #5c308f);
}

.buyer-msg-row__body {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
  gap: 0.15rem;
}

.buyer-msg-row__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.buyer-msg-row__name {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--kkoo-ink, #1a1423);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.buyer-msg-row__badge {
  min-width: 1.35rem;
  height: 1.35rem;
  padding: 0 0.35rem;
  border-radius: 999px;
  background: var(--kkoo-primary, #5c308f);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.buyer-msg-row__preview {
  font-size: 0.875rem;
  color: var(--kkoo-text-muted, #4e455c);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.buyer-msg-status {
  margin: 0;
  padding: 1.5rem 0.5rem;
  text-align: center;
  font-size: 0.9375rem;
  color: var(--kkoo-text-muted, #4e455c);
}

.buyer-chat {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: min(74dvh, 44rem);
  border: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.11));
  border-radius: 1.25rem;
  background: var(--kkoo-surface, #ffffff);
  overflow: hidden;
}

@media (max-width: 959.98px) {
  .buyer-chat {
    height: calc(100dvh - 10.5rem - env(safe-area-inset-bottom, 0px));
    min-height: 24rem;
    border-radius: 1rem;
  }
}

.buyer-chat__header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.11));
  background: var(--kkoo-surface, #ffffff);
  flex-shrink: 0;
}

.buyer-chat__back {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 999px;
  border: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.14));
  background: transparent;
  color: var(--kkoo-ink, #1a1423);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

@media (min-width: 960px) {
  .buyer-chat__back {
    display: none;
  }
}

.buyer-chat__head-copy {
  min-width: 0;
  flex: 1;
}

.buyer-chat__title {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 800;
  color: var(--kkoo-ink, #1a1423);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.buyer-chat__status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--kkoo-text-muted, #4e455c);
}

.buyer-chat__dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: #9ca3af;
}

.buyer-chat__dot.is-live {
  background: #16a34a;
}

.buyer-chat__err {
  margin: 0.5rem 1rem 0;
}

.buyer-chat__messages {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1rem;
  background: var(--kkoo-canvas, #f7f3ee);
}

.buyer-chat__bubble-wrap {
  display: flex;
  justify-content: flex-start;
  min-width: 0;
}

.buyer-chat__bubble-wrap.is-mine {
  justify-content: flex-end;
}

.buyer-chat__bubble {
  max-width: min(86%, 32rem);
  padding: 0.7rem 0.95rem;
  border-radius: 1rem 1rem 1rem 0.3rem;
  background: var(--kkoo-surface, #ffffff);
  border: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.1));
  color: var(--kkoo-ink, #1a1423);
  font-size: 0.95rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.buyer-chat__bubble--mine {
  border-radius: 1rem 1rem 0.3rem 1rem;
  background: var(--kkoo-primary, #5c308f);
  border-color: transparent;
  color: #ffffff;
}

.buyer-chat__text {
  white-space: pre-wrap;
}

.buyer-chat__time {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.75rem;
  opacity: 0.72;
  text-align: right;
}

.buyer-chat__composer {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 0.9rem calc(0.75rem + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid var(--kkoo-border, rgba(31, 20, 46, 0.11));
  background: var(--kkoo-surface, #ffffff);
  flex-shrink: 0;
}

.buyer-chat__composer input {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 2.85rem;
  border-radius: 999px;
  border: 1px solid var(--kkoo-border-strong, rgba(31, 20, 46, 0.22));
  background: var(--kkoo-surface-muted, #f3eef7);
  color: var(--kkoo-ink, #1a1423);
  font-size: 1rem;
  padding: 0.6rem 1rem;
}

.buyer-chat__composer button {
  min-height: 2.85rem;
  min-width: 2.85rem;
  border: 0;
  border-radius: 999px;
  padding: 0.6rem 1.05rem;
  background: var(--kkoo-primary, #5c308f);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9375rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  flex-shrink: 0;
  cursor: pointer;
}

.buyer-chat__composer button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

@media (max-width: 479.98px) {
  .buyer-chat__send-label {
    display: none;
  }
}

.buyer-chat__placeholder {
  margin: auto;
  padding: 2rem;
  text-align: center;
  max-width: 24rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  color: var(--kkoo-text-muted, #4e455c);
}

.buyer-chat__placeholder h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--kkoo-ink, #1a1423);
}

.buyer-chat__placeholder p {
  margin: 0 0 0.5rem;
  font-size: 0.9375rem;
  line-height: 1.55;
}
</style>
