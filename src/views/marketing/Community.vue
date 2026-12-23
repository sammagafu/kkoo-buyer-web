<template>
  <MarketingLayout>
    <div class="cm-page">
      <!-- 1. Hero -->
      <section class="lp-section cm-hero">
        <div class="lh-page cm-hero__inner">
          <p class="cm-kicker">{{ t('community.eyebrow') }}</p>
          <h1 class="cm-title">
            {{ t('community.heroTitle') }}
            <span>{{ t('community.heroTitleAccent') }}</span>
          </h1>
          <p class="cm-lead">{{ t('community.heroLead') }}</p>
          <div class="cm-actions">
            <LhButton as="a" href="#ask-a-question" variant="primary" size="lg" with-well>
              {{ t('community.actions.askQuestion') }}
            </LhButton>
            <LhButton as="a" href="#request-a-feature" variant="ghost" size="lg">
              {{ t('community.actions.requestFeature') }}
            </LhButton>
          </div>
          <p v-if="boardErrorKey" class="cm-note cm-note--error">{{ messageText(boardErrorKey) }}</p>
        </div>
      </section>

      <!-- 2. Visible Community Guidelines Banner (Apple 1.2 + Child Safety) -->
      <section class="cm-guidelines-wrap" aria-label="Community Guidelines">
        <div class="lh-page">
          <aside class="cm-guidelines">
            <div class="cm-guidelines__head">
              <span class="cm-guidelines__icon" aria-hidden="true">
                <Icon icon="solar:shield-check-bold" width="24" height="24" />
              </span>
              <div class="cm-guidelines__copy">
                <p class="cm-guidelines__kicker">Safety · 24-hour review</p>
                <h2 class="cm-guidelines__title">Community Guidelines</h2>
              </div>
            </div>
            <p class="cm-guidelines__body">
              Keep discussions respectful for Buyers, Sellers, and Riders. Harassment, scams, spam, hate speech,
              and anything that endangers minors are prohibited. Flagged posts are reviewed within 24 hours —
              you can hide or block any author immediately.
            </p>
            <nav class="cm-guidelines__links" aria-label="Safety policies">
              <RouterLink :to="{ name: 'pages.acceptable-use' }" class="cm-guidelines__link">
                Acceptable Use Policy
              </RouterLink>
              <span class="cm-guidelines__sep" aria-hidden="true">·</span>
              <RouterLink :to="{ name: 'pages.child-safety' }" class="cm-guidelines__link">
                Child Safety Standards
              </RouterLink>
            </nav>
          </aside>
        </div>
      </section>

      <!-- 3. Board Pulse + Clean Posting Tips -->
      <section class="lp-section cm-band">
        <div class="lh-page">
          <div class="cm-pulse" aria-label="Board status">
            <div class="cm-pulse__item">
              <strong>{{ listeningCount }}</strong>
              <span>{{ t('community.statuses.listening') }}</span>
            </div>
            <div class="cm-pulse__item">
              <strong>{{ plannedCount }}</strong>
              <span>{{ t('community.statuses.planned') }}</span>
            </div>
            <div class="cm-pulse__item">
              <strong>{{ shippedCount }}</strong>
              <span>{{ t('community.statuses.shipped') }}</span>
            </div>
            <div class="cm-pulse__item">
              <strong>{{ visibleThreads.length }}</strong>
              <span>{{ t('community.metrics.openQuestions') }}</span>
            </div>
          </div>

          <div class="cm-tips" aria-label="Posting tips">
            <div v-for="tip in postingTips" :key="tip.title" class="cm-tip">
              <span class="cm-tip__num">{{ tip.num }}</span>
              <div>
                <strong>{{ tip.title }}</strong>
                <p>{{ tip.copy }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Composers (with mandatory Community Guidelines consent checkbox) -->
      <section class="lp-section cm-band">
        <div class="lh-page">
          <div class="cm-composers">
            <article id="ask-a-question" class="cm-panel">
              <p class="cm-kicker">{{ t('community.ask.kicker') }}</p>
              <h2 class="cm-panel__title">{{ t('community.ask.title') }}</h2>
              <p v-if="questionMessageKey" class="cm-note" :class="{ 'cm-note--error': questionMessageKey === 'questionValidation' || questionMessageKey === 'guidelinesRequired' || questionMessageKey === 'questionError' }">
                {{ messageText(questionMessageKey) }}
              </p>
              <form class="cm-form" @submit.prevent="submitQuestion">
                <div class="cm-form__row">
                  <label class="lh-field">
                    <span>{{ t('community.labels.yourName') }}</span>
                    <input v-model.trim="questionForm.name" type="text" :placeholder="t('community.placeholders.nameExample1')" />
                  </label>
                  <label class="lh-field">
                    <span>{{ t('community.labels.yourRole') }}</span>
                    <select v-model="questionForm.role">
                      <option v-for="role in roleOptions" :key="role.value" :value="role.value">{{ role.label }}</option>
                    </select>
                  </label>
                </div>
                <label class="lh-field">
                  <span>{{ t('community.labels.questionTitle') }}</span>
                  <input v-model.trim="questionForm.title" type="text" :placeholder="t('community.placeholders.questionTitle')" />
                </label>
                <label class="lh-field">
                  <span>{{ t('community.labels.details') }}</span>
                  <textarea v-model.trim="questionForm.body" rows="4" :placeholder="t('community.placeholders.questionBody')" />
                </label>
                <label class="cm-consent">
                  <input v-model="questionForm.agreed" type="checkbox" />
                  <span>
                    I agree to the
                    <RouterLink :to="{ name: 'pages.acceptable-use' }">Community Guidelines &amp; Acceptable Use Policy</RouterLink>
                    and <RouterLink :to="{ name: 'pages.child-safety' }">Child Safety Standards</RouterLink>.
                  </span>
                </label>
                <LhButton type="submit" variant="primary" size="lg" with-well :disabled="questionSubmitting">
                  {{ questionSubmitting ? t('community.actions.postingQuestion') : t('community.actions.postQuestion') }}
                </LhButton>
              </form>
            </article>

            <article id="request-a-feature" class="cm-panel">
              <p class="cm-kicker">{{ t('community.feature.kicker') }}</p>
              <h2 class="cm-panel__title">{{ t('community.feature.title') }}</h2>
              <p v-if="featureMessageKey" class="cm-note" :class="{ 'cm-note--error': featureMessageKey === 'featureValidation' || featureMessageKey === 'guidelinesRequired' || featureMessageKey === 'featureError' }">
                {{ messageText(featureMessageKey) }}
              </p>
              <form class="cm-form" @submit.prevent="submitFeature">
                <div class="cm-form__row">
                  <label class="lh-field">
                    <span>{{ t('community.labels.yourName') }}</span>
                    <input v-model.trim="featureForm.name" type="text" :placeholder="t('community.placeholders.nameExample2')" />
                  </label>
                  <label class="lh-field">
                    <span>{{ t('community.labels.area') }}</span>
                    <select v-model="featureForm.area">
                      <option v-for="area in areaOptions" :key="area.value" :value="area.value">{{ area.label }}</option>
                    </select>
                  </label>
                </div>
                <label class="lh-field">
                  <span>{{ t('community.labels.featureTitle') }}</span>
                  <input v-model.trim="featureForm.title" type="text" :placeholder="t('community.placeholders.featureTitle')" />
                </label>
                <label class="lh-field">
                  <span>{{ t('community.labels.whyItMatters') }}</span>
                  <textarea v-model.trim="featureForm.why" rows="4" :placeholder="t('community.placeholders.featureWhy')" />
                </label>
                <label class="cm-consent">
                  <input v-model="featureForm.agreed" type="checkbox" />
                  <span>
                    I agree to the
                    <RouterLink :to="{ name: 'pages.acceptable-use' }">Community Guidelines &amp; Acceptable Use Policy</RouterLink>
                    and <RouterLink :to="{ name: 'pages.child-safety' }">Child Safety Standards</RouterLink>.
                  </span>
                </label>
                <LhButton type="submit" variant="secondary" size="lg" with-well :disabled="featureSubmitting">
                  {{ featureSubmitting ? t('community.actions.savingFeature') : t('community.actions.addFeature') }}
                </LhButton>
              </form>
            </article>
          </div>
        </div>
      </section>

      <!-- 5. Open Threads (with Report/Flag + Hide/Block Author) -->
      <section class="lp-section cm-band">
        <div class="lh-page">
          <header class="cm-section-head">
            <p class="cm-kicker">{{ t('community.sections.repliesKicker') }}</p>
            <h2 class="cm-section-title">{{ t('community.sections.repliesTitle') }}</h2>
          </header>

          <div v-if="blockedAuthors.length > 0" class="cm-muted-bar" role="status">
            <span>
              <Icon icon="solar:eye-closed-bold" width="16" height="16" aria-hidden="true" />
              Muted authors ({{ blockedAuthors.length }}):
              <strong>{{ blockedAuthors.join(', ') }}</strong>
            </span>
            <button type="button" class="cm-muted-bar__btn" @click="clearBlockedAuthors">
              Unblock all
            </button>
          </div>

          <div v-if="isLoadingBoard" class="cm-empty">{{ t('community.empty.threadsLoading') }}</div>
          <div v-else-if="visibleThreads.length === 0" class="cm-empty">{{ t('community.empty.threads') }}</div>
          <div v-else class="cm-threads">
            <article v-for="thread in visibleThreads" :key="thread.id" class="cm-panel cm-thread">
              <div class="cm-thread__meta">
                <span class="cm-tag">{{ displayRole(thread.author_role) }}</span>
                <span class="cm-author">{{ thread.author_name }}</span>
                <span class="cm-age">{{ formatRelativeTime(thread.created_at) }}</span>
              </div>

              <h3 class="cm-thread__title">{{ thread.title }}</h3>
              <p class="cm-thread__body">{{ thread.body }}</p>

              <div class="cm-mod-actions cm-mod-actions--foot">
                <span
                  v-if="reportedKeys[`thread-${thread.id}`]"
                  class="cm-reported-badge"
                  role="status"
                >
                  <Icon icon="solar:check-circle-bold" width="14" height="14" aria-hidden="true" />
                  Reported — reviewed within 24 hours
                </span>
                <button
                  v-else
                  type="button"
                  class="cm-mod-btn"
                  :disabled="reportingKeys[`thread-${thread.id}`]"
                  @click="reportItem(`thread-${thread.id}`, 'Community Thread', thread.id, thread.author_name, `${thread.title}\n${thread.body}`)"
                >
                  <Icon icon="solar:flag-linear" width="14" height="14" aria-hidden="true" />
                  {{ reportingKeys[`thread-${thread.id}`] ? 'Reporting…' : 'Report / Flag' }}
                </button>

                <button
                  type="button"
                  class="cm-mod-btn"
                  @click="blockAuthor(thread.author_name)"
                >
                  <Icon icon="solar:forbidden-circle-linear" width="14" height="14" aria-hidden="true" />
                  Hide / Block Author
                </button>
              </div>

              <div v-if="visibleReplies(thread).length" class="cm-replies">
                <div v-for="reply in visibleReplies(thread)" :key="reply.id" class="cm-reply">
                  <div class="cm-reply__avatar" :class="{ 'is-team': reply.is_team_reply }" aria-hidden="true">
                    {{ replyInitial(reply.author_name) }}
                  </div>
                  <div class="cm-reply__content">
                    <div class="cm-reply__head">
                      <div class="cm-reply__meta">
                        <strong>{{ reply.author_name }}</strong>
                        <span>{{ displayRole(reply.author_role) }}</span>
                        <span v-if="reply.is_team_reply" class="cm-tag cm-tag--gold">{{ t('community.replies.teamBadge') }}</span>
                      </div>
                      <div v-if="!reply.is_team_reply" class="cm-mod-actions">
                        <span
                          v-if="reportedKeys[`reply-${reply.id}`]"
                          class="cm-reported-badge"
                          role="status"
                        >
                          <Icon icon="solar:check-circle-bold" width="13" height="13" aria-hidden="true" />
                          Reported — reviewed within 24h
                        </span>
                        <button
                          v-else
                          type="button"
                          class="cm-mod-btn"
                          :disabled="reportingKeys[`reply-${reply.id}`]"
                          @click="reportItem(`reply-${reply.id}`, 'Community Reply', reply.id, reply.author_name, reply.body)"
                        >
                          <Icon icon="solar:flag-linear" width="13" height="13" aria-hidden="true" />
                          {{ reportingKeys[`reply-${reply.id}`] ? 'Reporting…' : 'Report' }}
                        </button>
                        <button
                          type="button"
                          class="cm-mod-btn"
                          @click="blockAuthor(reply.author_name)"
                        >
                          <Icon icon="solar:forbidden-circle-linear" width="13" height="13" aria-hidden="true" />
                          Block
                        </button>
                      </div>
                    </div>
                    <p>{{ reply.body }}</p>
                  </div>
                </div>
              </div>

              <form class="cm-form cm-form--reply" @submit.prevent="submitReply(thread.id)">
                <div class="cm-form__row">
                  <label class="lh-field">
                    <span>{{ t('community.labels.yourName') }}</span>
                    <input
                      v-model.trim="replyDrafts[thread.id].name"
                      type="text"
                      :placeholder="t('community.placeholders.replyName')"
                    />
                  </label>
                  <label class="lh-field">
                    <span>{{ t('community.labels.yourRole') }}</span>
                    <select v-model="replyDrafts[thread.id].role">
                      <option v-for="role in roleOptions" :key="role.value" :value="role.value">{{ role.label }}</option>
                    </select>
                  </label>
                </div>
                <label class="lh-field">
                  <span class="visually-hidden">{{ t('community.actions.reply') }}</span>
                  <textarea
                    v-model.trim="replyDrafts[thread.id].body"
                    rows="2"
                    :placeholder="t('community.placeholders.replyBody')"
                  />
                </label>
                <label class="cm-consent">
                  <input v-model="replyDrafts[thread.id].agreed" type="checkbox" />
                  <span>
                    I agree to the
                    <RouterLink :to="{ name: 'pages.acceptable-use' }">Community Guidelines &amp; Acceptable Use Policy</RouterLink>.
                  </span>
                </label>
                <p
                  v-if="replyMessageKeys[thread.id]"
                  class="cm-note"
                  :class="{ 'cm-note--error': replyMessageKeys[thread.id] === 'replyValidation' || replyMessageKeys[thread.id] === 'guidelinesRequired' || replyMessageKeys[thread.id] === 'replyError' }"
                >
                  {{ messageText(replyMessageKeys[thread.id]) }}
                </p>
                <LhButton type="submit" variant="primary" size="md" with-well :disabled="replySubmitting[thread.id]">
                  {{ replySubmitting[thread.id] ? t('community.actions.postingReply') : t('community.actions.reply') }}
                </LhButton>
              </form>
            </article>
          </div>
        </div>
      </section>

      <!-- 6. Feature Ideas Board (with Report/Flag) -->
      <section id="feature-board" class="lp-section cm-band">
        <div class="lh-page">
          <header class="cm-section-head">
            <p class="cm-kicker">{{ t('community.sections.featureBoardKicker') }}</p>
            <h2 class="cm-section-title">{{ t('community.sections.featureBoardTitle') }}</h2>
          </header>

          <div v-if="isLoadingBoard" class="cm-empty">{{ t('community.empty.featuresLoading') }}</div>
          <div v-else-if="visibleFeatureIdeas.length === 0" class="cm-empty">{{ t('community.empty.features') }}</div>
          <div v-else class="cm-features">
            <article v-for="idea in visibleFeatureIdeas" :key="idea.id" class="cm-panel cm-feature">
              <div class="cm-feature__tags">
                <span class="cm-tag" :class="statusClass(idea.status)">{{ statusLabel(idea.status) }}</span>
                <span class="cm-age">{{ displayArea(idea.area) }}</span>
              </div>
              <h3 class="cm-feature__title">{{ idea.title }}</h3>
              <p class="cm-feature__body">{{ idea.summary }}</p>
              <div class="cm-feature__foot">
                <div class="cm-feature__support">
                  <LhButton
                    type="button"
                    variant="ghost"
                    :disabled="hasSupportedIdea(idea.id) || voteSubmitting[idea.id]"
                    @click="voteForIdea(idea.id)"
                  >
                    {{ supportLabel(idea.id) }}
                  </LhButton>
                  <span class="cm-feature__votes">{{ idea.votes }} {{ t('community.replies.supportersLabel') }}</span>
                </div>
                <div class="cm-mod-actions">
                  <span
                    v-if="reportedKeys[`feature-${idea.id}`]"
                    class="cm-reported-badge"
                    role="status"
                  >
                    <Icon icon="solar:check-circle-bold" width="13" height="13" aria-hidden="true" />
                    Reported — reviewed within 24h
                  </span>
                  <button
                    v-else
                    type="button"
                    class="cm-mod-btn"
                    :disabled="reportingKeys[`feature-${idea.id}`]"
                    @click="reportItem(`feature-${idea.id}`, 'Feature Request', idea.id, idea.author_name || 'Community member', `${idea.title}\n${idea.summary}`)"
                  >
                    <Icon icon="solar:flag-linear" width="13" height="13" aria-hidden="true" />
                    {{ reportingKeys[`feature-${idea.id}`] ? 'Reporting…' : 'Report' }}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Icon } from '@iconify/vue'

import MarketingLayout from './MarketingLayout.vue'
import LhButton from './partials/house/LhButton.vue'
import {
  createCommunityFeatureRequest,
  createCommunityReply,
  createCommunityThread,
  listCommunityFeatureRequests,
  listCommunityThreads,
  supportCommunityFeatureRequest,
} from '@/api/community'
import { submitSupportCase } from '@/api/support'
import type {
  CommunityFeatureRequest,
  CommunityFeatureStatus,
  CommunityThread,
} from '@/types/community'

type ReplyDraft = {
  name: string
  role: string
  body: string
  agreed: boolean
}

type CommunityMessageCode =
  | 'boardError'
  | 'questionValidation'
  | 'questionSuccess'
  | 'questionError'
  | 'featureValidation'
  | 'featureSuccess'
  | 'featureError'
  | 'replyValidation'
  | 'replySuccess'
  | 'replyError'
  | 'supportError'
  | 'guidelinesRequired'

const SUPPORTED_IDEA_STORAGE_KEY = 'kkoo-community-supported-ideas-v1'
const BLOCKED_AUTHORS_STORAGE_KEY = 'kkoo-community-blocked-authors-v1'

const { t, locale } = useI18n()

const ROLE_VALUES = ['Buyer', 'Merchant', 'Driver', 'Partner', 'Community member'] as const
const AREA_VALUES = ['Buyer app', 'Merchant tools', 'Driver app', 'Logistics', 'Payments', 'Community'] as const

const postingTips = [
  {
    num: '01',
    title: 'Name the screen or flow',
    copy: 'Mention whether you are a Buyer, Seller, or Rider and which step you hit.',
  },
  {
    num: '02',
    title: 'Share the real impact',
    copy: 'Tell us what slowed an order, ride, or payout so we can prioritize fast.',
  },
  {
    num: '03',
    title: 'Upvote existing ideas',
    copy: 'Support an existing thread or feature card before opening a duplicate.',
  },
] as const

const roleOptions = computed(() =>
  ROLE_VALUES.map((value) => ({
    value,
    label: displayRole(value),
  })),
)
const areaOptions = computed(() =>
  AREA_VALUES.map((value) => ({
    value,
    label: displayArea(value),
  })),
)

const questionForm = reactive({
  name: '',
  role: 'Merchant',
  title: '',
  body: '',
  agreed: false,
})

const featureForm = reactive({
  name: '',
  area: 'Merchant tools',
  title: '',
  why: '',
  agreed: false,
})

const questionMessageKey = ref<CommunityMessageCode | ''>('')
const featureMessageKey = ref<CommunityMessageCode | ''>('')
const boardErrorKey = ref<CommunityMessageCode | ''>('')
const isLoadingBoard = ref(true)
const questionSubmitting = ref(false)
const featureSubmitting = ref(false)
const supportedIdeaIds = ref<number[]>([])
const blockedAuthors = ref<string[]>([])

const replyDrafts = reactive<Record<number, ReplyDraft>>({})
const replyMessageKeys = reactive<Record<number, CommunityMessageCode | ''>>({})
const replySubmitting = reactive<Record<number, boolean>>({})
const voteSubmitting = reactive<Record<number, boolean>>({})
const reportingKeys = reactive<Record<string, boolean>>({})
const reportedKeys = reactive<Record<string, boolean>>({})

const threads = ref<CommunityThread[]>([])
const featureIdeas = ref<CommunityFeatureRequest[]>([])

function normalizeAuthorKey(name: string) {
  return name.trim().toLowerCase()
}

function isAuthorBlocked(name?: string | null) {
  if (!name) return false
  const key = normalizeAuthorKey(name)
  if (!key) return false
  return blockedAuthors.value.some((entry) => normalizeAuthorKey(entry) === key)
}

const visibleThreads = computed(() =>
  threads.value.filter((thread) => !isAuthorBlocked(thread.author_name)),
)

const visibleFeatureIdeas = computed(() =>
  featureIdeas.value.filter((idea) => !isAuthorBlocked(idea.author_name)),
)

function visibleReplies(thread: CommunityThread) {
  return (thread.replies ?? []).filter((reply) => reply.is_team_reply || !isAuthorBlocked(reply.author_name))
}

const listeningCount = computed(() =>
  featureIdeas.value.filter((idea) => normalizeFeatureStatus(idea.status) === 'listening').length,
)
const plannedCount = computed(() =>
  featureIdeas.value.filter((idea) => normalizeFeatureStatus(idea.status) === 'planned').length,
)
const shippedCount = computed(() =>
  featureIdeas.value.filter((idea) => normalizeFeatureStatus(idea.status) === 'shipped').length,
)

onMounted(() => {
  hydrateSupportedIdeaIds()
  hydrateBlockedAuthors()
  void loadBoard()
})

async function loadBoard() {
  isLoadingBoard.value = true
  boardErrorKey.value = ''

  try {
    const [threadResponse, featureResponse] = await Promise.all([
      listCommunityThreads(),
      listCommunityFeatureRequests(),
    ])

    threads.value = threadResponse.results.map(normalizeThread)
    featureIdeas.value = featureResponse.results
    syncReplyDrafts(threads.value)
  } catch (error) {
    console.error('[Community] Failed to load board', error)
    boardErrorKey.value = 'boardError'
  } finally {
    isLoadingBoard.value = false
  }
}

function hydrateSupportedIdeaIds() {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(SUPPORTED_IDEA_STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as unknown
    if (Array.isArray(parsed)) {
      supportedIdeaIds.value = parsed.filter((item): item is number => typeof item === 'number')
    }
  } catch (error) {
    console.warn('[Community] Failed to load supported ideas', error)
  }
}

function persistSupportedIdeaIds() {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(SUPPORTED_IDEA_STORAGE_KEY, JSON.stringify(supportedIdeaIds.value))
}

function hydrateBlockedAuthors() {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(BLOCKED_AUTHORS_STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as unknown
    if (Array.isArray(parsed)) {
      blockedAuthors.value = parsed.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    }
  } catch (error) {
    console.warn('[Community] Failed to load blocked authors', error)
  }
}

function persistBlockedAuthors() {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(BLOCKED_AUTHORS_STORAGE_KEY, JSON.stringify(blockedAuthors.value))
}

function blockAuthor(authorName: string) {
  const clean = authorName.trim()
  if (!clean || isAuthorBlocked(clean)) return
  blockedAuthors.value = [...blockedAuthors.value, clean]
  persistBlockedAuthors()
}

function clearBlockedAuthors() {
  blockedAuthors.value = []
  persistBlockedAuthors()
}

async function reportItem(
  key: string,
  itemType: string,
  itemId: number,
  authorName: string,
  excerpt: string,
) {
  if (reportingKeys[key] || reportedKeys[key]) return
  reportingKeys[key] = true
  try {
    await submitSupportCase({
      category: 'ugc_report',
      subject: `Community Report: ${itemType} #${itemId}`,
      description: `Reported ${itemType} #${itemId} by "${authorName}".\n\nContent excerpt:\n${excerpt.slice(0, 600)}`,
      channel: 'web',
    })
    reportedKeys[key] = true
  } catch (error) {
    console.error('[Community] Failed to submit abuse report', error)
    boardErrorKey.value = 'supportError'
  } finally {
    reportingKeys[key] = false
  }
}

function syncReplyDrafts(items: CommunityThread[]) {
  items.forEach((thread) => ensureReplyDraft(thread.id))
}

function ensureReplyDraft(threadId: number) {
  if (replyDrafts[threadId]) return
  replyDrafts[threadId] = {
    name: '',
    role: 'Community member',
    body: '',
    agreed: false,
  }
}

function normalizeThread(thread: CommunityThread): CommunityThread {
  return {
    ...thread,
    replies: Array.isArray(thread.replies) ? thread.replies : [],
  }
}

async function submitQuestion() {
  if (!questionForm.title || !questionForm.body) {
    questionMessageKey.value = 'questionValidation'
    return
  }
  if (!questionForm.agreed) {
    questionMessageKey.value = 'guidelinesRequired'
    return
  }

  questionSubmitting.value = true
  questionMessageKey.value = ''

  try {
    const thread = normalizeThread(
      await createCommunityThread({
        name: questionForm.name,
        role: questionForm.role,
        title: questionForm.title,
        body: questionForm.body,
      }),
    )

    threads.value = [thread, ...threads.value]
    ensureReplyDraft(thread.id)

    questionForm.name = ''
    questionForm.role = 'Merchant'
    questionForm.title = ''
    questionForm.body = ''
    questionForm.agreed = false
    questionMessageKey.value = 'questionSuccess'
  } catch (error) {
    console.error('[Community] Failed to create thread', error)
    questionMessageKey.value = 'questionError'
  } finally {
    questionSubmitting.value = false
  }
}

async function submitReply(threadId: number) {
  ensureReplyDraft(threadId)

  const draft = replyDrafts[threadId]
  const body = draft.body.trim()
  if (!body) {
    replyMessageKeys[threadId] = 'replyValidation'
    return
  }
  if (!draft.agreed) {
    replyMessageKeys[threadId] = 'guidelinesRequired'
    return
  }

  replySubmitting[threadId] = true
  replyMessageKeys[threadId] = ''

  try {
    const reply = await createCommunityReply(threadId, {
      name: draft.name,
      role: draft.role,
      body,
    })

    const thread = threads.value.find((item) => item.id === threadId)
    if (thread) {
      thread.replies = [...thread.replies, reply]
    }

    draft.name = ''
    draft.role = 'Community member'
    draft.body = ''
    draft.agreed = false
    replyMessageKeys[threadId] = 'replySuccess'
  } catch (error) {
    console.error('[Community] Failed to create reply', error)
    replyMessageKeys[threadId] = 'replyError'
  } finally {
    replySubmitting[threadId] = false
  }
}

async function submitFeature() {
  if (!featureForm.title || !featureForm.why) {
    featureMessageKey.value = 'featureValidation'
    return
  }
  if (!featureForm.agreed) {
    featureMessageKey.value = 'guidelinesRequired'
    return
  }

  featureSubmitting.value = true
  featureMessageKey.value = ''

  try {
    const idea = await createCommunityFeatureRequest({
      name: featureForm.name,
      area: featureForm.area,
      title: featureForm.title,
      summary: featureForm.why,
    })

    featureIdeas.value = [idea, ...featureIdeas.value]
    markIdeaSupported(idea.id)

    featureForm.name = ''
    featureForm.area = 'Merchant tools'
    featureForm.title = ''
    featureForm.why = ''
    featureForm.agreed = false
    featureMessageKey.value = 'featureSuccess'
  } catch (error) {
    console.error('[Community] Failed to create feature request', error)
    featureMessageKey.value = 'featureError'
  } finally {
    featureSubmitting.value = false
  }
}

async function voteForIdea(id: number) {
  if (hasSupportedIdea(id) || voteSubmitting[id]) return

  voteSubmitting[id] = true

  try {
    const updatedIdea = await supportCommunityFeatureRequest(id)
    featureIdeas.value = featureIdeas.value.map((idea) => (idea.id === id ? updatedIdea : idea))
    markIdeaSupported(id)
  } catch (error) {
    console.error('[Community] Failed to support idea', error)
    boardErrorKey.value = 'supportError'
  } finally {
    voteSubmitting[id] = false
  }
}

function markIdeaSupported(id: number) {
  if (hasSupportedIdea(id)) return
  supportedIdeaIds.value = [...supportedIdeaIds.value, id]
  persistSupportedIdeaIds()
}

function hasSupportedIdea(id: number) {
  return supportedIdeaIds.value.includes(id)
}

function supportLabel(id: number) {
  if (voteSubmitting[id]) return t('community.actions.savingSupport')
  if (hasSupportedIdea(id)) return t('community.actions.supported')
  return t('community.actions.supportThis')
}

function normalizeFeatureStatus(status: string): CommunityFeatureStatus {
  const normalized = status.trim().toLowerCase()
  if (normalized === 'planned' || normalized === 'shipped') {
    return normalized
  }
  return 'listening'
}

function statusClass(status: string) {
  const normalized = normalizeFeatureStatus(status)
  if (normalized === 'planned') return 'cm-tag--planned'
  if (normalized === 'shipped') return 'cm-tag--shipped'
  return 'cm-tag--listening'
}

function statusLabel(status: string) {
  const normalized = normalizeFeatureStatus(status)
  if (normalized === 'planned') return t('community.statuses.planned')
  if (normalized === 'shipped') return t('community.statuses.shipped')
  return t('community.statuses.listening')
}

function messageText(code: CommunityMessageCode | '') {
  switch (code) {
    case 'boardError':
      return t('community.messages.boardError')
    case 'questionValidation':
      return t('community.messages.questionValidation')
    case 'questionSuccess':
      return t('community.messages.questionSuccess')
    case 'questionError':
      return t('community.messages.questionError')
    case 'featureValidation':
      return t('community.messages.featureValidation')
    case 'featureSuccess':
      return t('community.messages.featureSuccess')
    case 'featureError':
      return t('community.messages.featureError')
    case 'replyValidation':
      return t('community.messages.replyValidation')
    case 'replySuccess':
      return t('community.messages.replySuccess')
    case 'replyError':
      return t('community.messages.replyError')
    case 'supportError':
      return t('community.messages.supportError')
    case 'guidelinesRequired':
      return 'Please agree to the Community Guidelines & Acceptable Use Policy before posting.'
    default:
      return ''
  }
}

function displayRole(value: string) {
  switch (value.trim().toLowerCase()) {
    case 'buyer':
      return t('community.roles.buyer')
    case 'merchant':
    case 'seller':
      return t('community.roles.merchant')
    case 'driver':
    case 'rider':
      return t('community.roles.driver')
    case 'partner':
      return t('community.roles.partner')
    case 'community':
    case 'community member':
      return t('community.roles.communityMember')
    default:
      return value
  }
}

function displayArea(value: string) {
  switch (value.trim().toLowerCase()) {
    case 'buyer app':
      return t('community.areas.buyerApp')
    case 'merchant tools':
    case 'seller tools':
      return t('community.areas.merchantTools')
    case 'driver app':
    case 'rider app':
      return t('community.areas.driverApp')
    case 'logistics':
      return t('community.areas.logistics')
    case 'payments':
      return t('community.areas.payments')
    case 'community':
      return t('community.areas.community')
    default:
      return value
  }
}

function replyInitial(name: string) {
  const initial = name.trim().charAt(0)
  return initial ? initial.toUpperCase() : 'K'
}

function currentIntlLocale() {
  if (locale.value === 'sw') return 'sw-TZ'
  if (locale.value === 'fr') return 'fr-FR'
  return 'en'
}

function formatRelativeTime(value: string) {
  const createdAt = new Date(value)
  if (Number.isNaN(createdAt.getTime())) return t('community.time.recently')

  const diffMs = Date.now() - createdAt.getTime()
  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour
  const week = 7 * day
  const rtf = new Intl.RelativeTimeFormat(currentIntlLocale(), { numeric: 'auto' })

  if (diffMs < minute) return t('community.time.justNow')
  if (diffMs < hour) return rtf.format(-Math.max(1, Math.round(diffMs / minute)), 'minute')
  if (diffMs < day) return rtf.format(-Math.max(1, Math.round(diffMs / hour)), 'hour')
  if (diffMs < week) return rtf.format(-Math.max(1, Math.round(diffMs / day)), 'day')

  return createdAt.toLocaleDateString(currentIntlLocale(), {
    month: 'short',
    day: 'numeric',
    year: createdAt.getFullYear() === new Date().getFullYear() ? undefined : 'numeric',
  })
}
</script>

<style scoped>
.cm-page {
  color: var(--lh-text, #1a1a1a);
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
}

.cm-page .lp-section.cm-hero {
  padding-block: clamp(3rem, 7vw, 5rem) clamp(1.75rem, 4vw, 2.75rem);
}

.cm-hero__inner {
  max-width: 44rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
}

.cm-kicker {
  margin: 0 0 0.85rem;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-primary-text, var(--lh-eyebrow, #5C308F));
}

.cm-title {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.9rem, 4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.025em;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  max-width: 18ch;
}

.cm-title span {
  display: block;
  color: var(--kkoo-primary-text, var(--lh-eyebrow, #5C308F));
}

.cm-lead {
  margin: 1.15rem 0 0;
  max-width: 44ch;
  font-size: clamp(1rem, 1.6vw, 1.125rem);
  font-weight: 500;
  line-height: 1.62;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.cm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 1.65rem;
}

/* Guidelines Banner — stacked hierarchy: kicker → title → body → links */
.cm-guidelines-wrap {
  padding-bottom: 0.5rem;
}

.cm-guidelines {
  display: grid;
  gap: 0.85rem;
  max-width: 46rem;
  padding: 1.35rem 1.4rem 1.25rem;
  border-radius: 1.15rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.1));
  border-left: 3px solid var(--lh-primary, #5c308f);
}

.cm-guidelines__head {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.9rem;
  align-items: start;
}

.cm-guidelines__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--lh-primary, #5c308f) 12%, transparent);
  color: var(--lh-primary, #5c308f);
  flex-shrink: 0;
}

.cm-guidelines__kicker {
  margin: 0 0 0.2rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.cm-guidelines__title {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.2rem, 2vw, 1.45rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.cm-guidelines__body {
  margin: 0;
  max-width: 52ch;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.6;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.cm-guidelines__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.55rem;
  padding-top: 0.15rem;
}

.cm-guidelines__sep {
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  opacity: 0.55;
  font-weight: 600;
}

.cm-guidelines__link {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: underline;
  text-underline-offset: 0.18em;
  text-decoration-thickness: 1px;
}

.cm-guidelines__link:hover {
  text-decoration-thickness: 2px;
}

.cm-note {
  margin: 0.85rem 0 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.68));
}

.cm-note--error {
  color: #dc2626;
}

.cm-page .lp-section.cm-band {
  padding-block: clamp(2rem, 4.5vw, 3.5rem);
}

.cm-page .lp-section.cm-band + .lp-section.cm-band {
  padding-top: clamp(1.25rem, 2.5vw, 2.25rem);
}

.cm-pulse {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

@media (min-width: 768px) {
  .cm-pulse {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.15rem;
  }
}

.cm-pulse__item {
  display: grid;
  gap: 0.45rem;
  padding: 1.2rem 1.25rem;
  border-radius: 1.1rem;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  background: var(--lh-surface, #fff);
}

.cm-pulse__item strong {
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: clamp(1.55rem, 2.4vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 0.95;
  color: var(--lh-text, #1a1a1a);
}

.cm-pulse__item span {
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.01em;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

/* Clean Posting Tips — grid cards: number meta → title → body */
.cm-tips {
  display: grid;
  gap: 1rem;
  margin-top: 1.35rem;
}

@media (min-width: 768px) {
  .cm-tips {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.cm-tip {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
  height: 100%;
  padding: 1.2rem 1.25rem;
  border-radius: 1rem;
  background: var(--kkoo-surface, var(--lh-surface, #fff));
  border: 1px solid var(--kkoo-border, var(--lh-border, rgba(26, 26, 26, 0.08)));
}

.cm-tip__num {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  padding-top: 0.35rem;
}

.cm-tip strong {
  display: block;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  margin-bottom: 0.4rem;
}

.cm-tip p {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.55;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.cm-composers,
.cm-features {
  display: grid;
  gap: 1.35rem;
}

@media (min-width: 960px) {
  .cm-composers,
  .cm-features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    align-items: start;
  }
}

.cm-panel {
  padding: clamp(1.35rem, 2.5vw, 1.75rem);
  border-radius: 1.25rem;
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  background: var(--lh-surface, #fff);
}

.cm-panel__title,
.cm-section-title,
.cm-thread__title {
  margin: 0;
  font-family: var(--lh-font-display, 'Poppins', sans-serif);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--lh-text, #1a1a1a);
}

.cm-panel__title {
  font-size: clamp(1.2rem, 1.8vw, 1.5rem);
  margin-top: 0.15rem;
  margin-bottom: 0.25rem;
  line-height: 1.2;
}

.cm-section-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
  margin-bottom: clamp(1.25rem, 2.5vw, 1.75rem);
  max-width: 36rem;
}

.cm-section-head .cm-kicker {
  margin-bottom: 0;
}

.cm-section-title {
  font-size: clamp(1.35rem, 2.4vw, 1.85rem);
  max-width: 18ch;
  line-height: 1.15;
}

.cm-form {
  display: grid;
  gap: 1rem;
  margin-top: 1.15rem;
}

.cm-form :deep(.lh-field) {
  gap: 0.45rem;
}

.cm-form__row {
  display: grid;
  gap: 1rem;
}

@media (min-width: 640px) {
  .cm-form__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.cm-form :deep(.lh-field textarea) {
  min-height: 6rem;
  resize: vertical;
  padding: 0.7rem 0.95rem;
  border: 1px solid var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  border-radius: var(--lh-radius-sm, 0.75rem);
  background: var(--lh-surface, #fff);
  color: var(--lh-text, #1a1a1a);
  font: inherit;
  line-height: 1.45;
}

.cm-form :deep(.lh-field textarea:focus-visible) {
  outline: 2px solid var(--lh-focus, #5c308f);
  outline-offset: 2px;
}

.cm-consent {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.65rem;
  align-items: start;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  cursor: pointer;
}

.cm-consent input {
  margin-top: 0.25rem;
  accent-color: var(--lh-primary, #5c308f);
}

.cm-consent a {
  font-weight: 700;
  color: var(--kkoo-primary-text, #5C308F);
  text-decoration: underline;
}

/* Muted authors notice */
.cm-muted-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 14%, var(--lh-surface, #fff));
  border: 1px solid color-mix(in srgb, var(--lh-accent, #f7a829) 35%, transparent);
  font-size: 0.84rem;
}

.cm-muted-bar span {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.cm-muted-bar__btn {
  border: 0;
  background: transparent;
  color: var(--lh-primary, #5c308f);
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  text-decoration: underline;
}

/* Thread list & feature grid — meta → title → body → actions */
.cm-threads {
  display: grid;
  gap: 1.25rem;
}

.cm-reply__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
}

.cm-thread__meta,
.cm-feature__tags,
.cm-feature__foot,
.cm-feature__support,
.cm-reply__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.cm-thread__meta,
.cm-feature__tags {
  margin-bottom: 0.55rem;
}

.cm-thread,
.cm-feature {
  display: grid;
  align-content: start;
}

.cm-mod-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.cm-mod-actions--foot {
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.cm-mod-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.2rem 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 0.16em;
  transition: color 160ms ease;
}

.cm-mod-btn:hover:not(:disabled) {
  color: #dc2626;
}

.cm-reported-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: #047857;
  font-size: 0.8125rem;
  font-weight: 700;
}

.cm-thread__title,
.cm-feature__title {
  font-size: clamp(1.2rem, 1.6vw, 1.4rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  margin: 0 0 0.55rem;
  line-height: 1.22;
}

.cm-thread__body,
.cm-feature__body {
  margin: 0;
  max-width: 62ch;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.6;
}

.cm-feature__foot {
  justify-content: space-between;
  gap: 0.75rem 1rem;
  margin-top: 1.1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.cm-feature__votes {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.cm-tag {
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  background: color-mix(in srgb, var(--lh-text, #1a1a1a) 8%, transparent);
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.cm-tag--listening {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 22%, transparent);
  color: #92400e;
}

.cm-tag--planned {
  background: color-mix(in srgb, var(--lh-text, #1a1a1a) 10%, transparent);
  color: var(--lh-text, #1a1a1a);
}

.cm-tag--shipped {
  background: color-mix(in srgb, #0d9488 18%, transparent);
  color: #0f766e;
}

.cm-tag--gold {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 22%, transparent);
  color: #92400e;
}

.cm-author {
  font-weight: 700;
}

.cm-age {
  font-size: 0.85rem;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

.cm-replies {
  display: grid;
  gap: 0.85rem;
  margin-top: 1.15rem;
}

.cm-reply {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  padding: 0.95rem 1rem;
  border-radius: 1rem;
  background: color-mix(in srgb, var(--lh-text, #1a1a1a) 4%, transparent);
}

.cm-reply__content {
  min-width: 0;
}

.cm-reply__avatar {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-weight: 800;
  background: color-mix(in srgb, var(--lh-text, #1a1a1a) 10%, transparent);
  color: var(--lh-text, #1a1a1a);
}

.cm-reply__avatar.is-team {
  background: var(--lh-inverse, #3b1a5a);
  color: #fff;
}

.cm-reply p {
  margin: 0.4rem 0 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
  line-height: 1.6;
}

.cm-form--reply {
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
}

.cm-empty {
  padding: 1.75rem 1.5rem;
  border-radius: 1.1rem;
  border: 1px dashed var(--lh-border-strong, rgba(26, 26, 26, 0.14));
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
  text-align: center;
  line-height: 1.5;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Dark mode polish */
:global([data-bs-theme='dark']) .cm-guidelines {
  background: color-mix(in srgb, var(--lh-surface, #1a1423) 92%, #000);
  border-color: color-mix(in srgb, var(--lh-border, rgba(255, 255, 255, 0.12)) 100%, transparent);
  border-left-color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .cm-guidelines__icon {
  background: color-mix(in srgb, var(--lh-accent, #f7a829) 18%, transparent);
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .cm-guidelines__link,
:global([data-bs-theme='dark']) .cm-consent a,
:global([data-bs-theme='dark']) .cm-muted-bar__btn {
  color: var(--lh-accent, #f7a829);
}

:global([data-bs-theme='dark']) .cm-reported-badge {
  color: #6ee7b7;
}

:global([data-bs-theme='dark']) .cm-tag--listening,
:global([data-bs-theme='dark']) .cm-tag--gold {
  color: #fcd34d;
}

:global([data-bs-theme='dark']) .cm-tag--shipped {
  color: #5eead4;
}
</style>
