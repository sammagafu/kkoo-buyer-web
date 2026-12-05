<template>
  <div class="gamification-hub">
    <!-- Header -->
    <div class="hub-header d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
      <div>
        <h2 class="mb-1">🎮 Gamification Hub</h2>
        <p class="text-muted mb-0">Track XP, streaks, achievements, and scratch rewards</p>
      </div>
      <button
        v-if="!loading"
        type="button"
        class="checkin-pill"
        :class="{ 'checkin-pill--done': checkedInToday }"
        :disabled="checkingIn || checkedInToday"
        @click="handleDailyCheckin"
      >
        <span class="checkin-pill__icon" aria-hidden="true">{{ checkedInToday ? '✓' : '✨' }}</span>
        <span v-if="checkingIn">Checking in…</span>
        <span v-else-if="checkedInToday">Checked in ✓</span>
        <span v-else>+5 XP Check-in</span>
      </button>
    </div>

    <!-- Daily Check-in & Scratch Feedback Banner -->
    <div
      v-if="feedbackBanner"
      class="gamif-banner mb-4"
      :class="`gamif-banner--${feedbackBanner.variant}`"
      role="status"
    >
      <div class="gamif-banner__body">
        <strong v-if="feedbackBanner.title" class="d-block">{{ feedbackBanner.title }}</strong>
        <span>{{ feedbackBanner.message }}</span>
      </div>
      <button
        type="button"
        class="gamif-banner__close"
        aria-label="Dismiss"
        @click="feedbackBanner = null"
      >
        ×
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else class="row">
      <!-- XP & Level Card -->
      <div class="col-lg-4 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-3">Your Level</h5>
            <div class="text-center mb-4">
              <div class="display-4 text-primary fw-bold">{{ xp?.level || 1 }}</div>
              <p class="text-muted">{{ xp?.level_name || 'Explorer' }}</p>
            </div>
            <div class="mb-3">
              <div class="progress" style="height: 8px">
                <div
                  class="progress-bar bg-success"
                  :style="{ width: xpProgress + '%' }"
                ></div>
              </div>
              <small class="text-muted">{{ xp?.total_xp || 0 }} / {{ nextLevelXP }} XP</small>
            </div>
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 text-sm">
              <span>
                🔥 Streak: <strong>{{ streak?.current_streak || 0 }}</strong>
                <span v-if="streak?.longest_streak" class="text-muted ms-1">
                  (best {{ streak.longest_streak }})
                </span>
              </span>
              <div class="d-flex align-items-center gap-2">
                <button
                  type="button"
                  class="btn btn-sm"
                  :class="checkedInToday ? 'btn-outline-success' : 'btn-primary'"
                  :disabled="checkingIn || checkedInToday"
                  @click="handleDailyCheckin"
                >
                  {{ checkedInToday ? 'Checked in ✓' : checkingIn ? '…' : '+5 XP Check-in' }}
                </button>
                <button
                  v-if="canUseFreeze"
                  type="button"
                  class="btn btn-sm btn-outline-primary"
                  @click="freezeStreak"
                >
                  Use freeze
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Achievements Card -->
      <div class="col-lg-4 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-3">Achievements</h5>
            <div class="achievements-list" style="max-height: 300px; overflow-y: auto">
              <div
                v-for="ach in myAchievements"
                :key="ach.id"
                class="d-flex align-items-center mb-2 p-2 rounded"
                :class="achievementRowClass(ach)"
              >
                <div class="flex-shrink-0 achievement-badge">{{ achievementBadge(ach) }}</div>
                <div class="flex-grow-1 ms-2">
                  <small class="d-block fw-bold">{{ ach.title }}</small>
                  <small class="text-muted">{{ ach.description || 'Achievement unlocked' }}</small>
                </div>
                <small class="badge bg-success">Unlocked</small>
              </div>
            </div>
            <div class="mt-3">
              <small class="text-muted">{{ myAchievements.length || 0 }} unlocked</small>
            </div>
          </div>
        </div>
      </div>

      <!-- Scratch Cards Card -->
      <div class="col-lg-4 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-3">Scratch Cards</h5>
            <p v-if="!scratchCards.length" class="text-muted small mb-0">
              Complete orders, rides, or hit a 7-day check-in streak to unlock scratch cards.
            </p>
            <div v-else class="row g-2">
              <div
                v-for="card in scratchCards"
                :key="card.id"
                class="col-6"
              >
                <div
                  class="scratch-card text-center p-3 rounded h-100 d-flex flex-column justify-content-between"
                  :class="scratchCardClass(card)"
                  @click="handleScratchCard(card)"
                >
                  <div>
                    <div style="font-size: 28px" class="mb-1">
                      {{ card.is_scratched ? (card.is_used ? '✓' : '🎁') : '🎫' }}
                    </div>
                    <div class="fw-bold small scratch-card__reward">
                      {{ card.is_scratched ? formatScratchReward(card) : 'Scratch!' }}
                    </div>
                  </div>
                  <div v-if="card.is_scratched" class="scratch-card__meta mt-2">
                    <div v-for="rule in scratchCardRules(card)" :key="rule" class="scratch-card__rule">
                      {{ rule }}
                    </div>
                    <div v-if="card.code" class="scratch-card__code-row mt-1">
                      <code class="scratch-card__code">{{ card.code }}</code>
                      <button
                        v-if="!card.is_used"
                        type="button"
                        class="scratch-card__copy"
                        @click.stop="copyCode(card.code)"
                      >
                        {{ copiedCode === card.code ? 'Copied' : 'Copy' }}
                      </button>
                    </div>
                    <span v-if="card.is_used" class="badge bg-secondary mt-1">Used</span>
                  </div>
                  <small v-else class="opacity-75 mt-1">Tap to reveal</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Leaderboard -->
      <div class="col-12 mb-4">
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-3">🏆 Top Leaderboard</h5>
            <div class="table-responsive">
              <table class="table table-sm table-hover mb-0">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>User</th>
                    <th>Level</th>
                    <th>XP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(user, idx) in leaderboard" :key="user.user_id">
                    <td>
                      <strong>{{ idx + 1 }}</strong>
                      <span v-if="idx === 0">🥇</span>
                      <span v-else-if="idx === 1">🥈</span>
                      <span v-else-if="idx === 2">🥉</span>
                    </td>
                    <td>{{ user.display_name }}</td>
                    <td><span :class="['badge', levelVariantClass(user.level_name)]">{{ user.level_name }}</span></td>
                    <td><strong>{{ user.total_xp }}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useGamification } from '@/composables/useGamification'
import type { ScratchCard } from '@/types/gamification'

const {
  xp,
  streak,
  myAchievements,
  scratchCards,
  leaderboard,
  fetchMyXP,
  fetchMyStreak,
  fetchMyAchievements,
  fetchScratchCards,
  fetchLeaderboard,
  dailyCheckin,
  scratchCard: scratch,
  useFreeze,
} = useGamification()

const loading = ref(true)
const checkingIn = ref(false)
const checkedInSession = ref(false)
const copiedCode = ref('')
const feedbackBanner = ref<{
  variant: 'success' | 'milestone' | 'info' | 'danger'
  title?: string
  message: string
} | null>(null)

function todayInEAT(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Africa/Dar_es_Salaam',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

const checkedInToday = computed(() => {
  if (checkedInSession.value) return true
  const lastDate = streak.value?.last_activity_date?.slice(0, 10)
  return Boolean(lastDate && lastDate === todayInEAT())
})

const xpProgress = computed(() => {
  if (!xp.value) return 0
  const current = xp.value.total_xp % 1000 // XP needed per level
  return (current / 1000) * 100
})

const nextLevelXP = computed(() => {
  if (!xp.value) return 1000
  return ((xp.value.level + 1) * 1000)
})

const canUseFreeze = computed(
  () => !!streak.value?.streak_freeze_available_at && !streak.value?.streak_freeze_used
)

const levelVariantClass = (levelName: string) => {
  const normalized = levelName.toLowerCase()
  if (normalized.includes('legend')) return 'bg-danger-subtle text-danger-emphasis'
  if (normalized.includes('gold') || normalized.includes('pro')) return 'bg-warning-subtle text-warning-emphasis'
  if (normalized.includes('silver') || normalized.includes('elite')) return 'bg-info-subtle text-info-emphasis'
  return 'bg-primary-subtle text-primary-emphasis'
}

const formatTzs = (value: number) => `TZS ${Math.round(Number(value) || 0).toLocaleString('en-US')}`

const handleDailyCheckin = async () => {
  if (checkingIn.value || checkedInToday.value) return
  checkingIn.value = true
  try {
    const res = await dailyCheckin()
    checkedInSession.value = true
    if (res.milestone_card_issued) {
      const days = res.streak_milestone_days || res.current_streak || 7
      feedbackBanner.value = {
        variant: 'milestone',
        title: `🎉 ${days}-Day Streak Milestone!`,
        message:
          res.message ||
          `You unlocked a Free Delivery scratch card (+${res.xp_awarded} XP)! Scratch it below.`,
      }
    } else if (res.already_checked_in) {
      feedbackBanner.value = {
        variant: 'info',
        title: 'Checked in ✓',
        message: res.message || `You already checked in today (${res.current_streak}-day streak).`,
      }
    } else {
      feedbackBanner.value = {
        variant: 'success',
        title: `+${res.xp_awarded} XP earned!`,
        message:
          res.message ||
          `Daily check-in complete — you're on a ${res.current_streak}-day streak!`,
      }
    }
  } catch (err) {
    console.error('Failed to check in:', err)
    feedbackBanner.value = {
      variant: 'danger',
      message: 'Could not complete daily check-in. Please try again.',
    }
  } finally {
    checkingIn.value = false
  }
}

const freezeStreak = async () => {
  try {
    await useFreeze()
  } catch (err) {
    console.error('Failed to use streak freeze:', err)
  }
}

const handleScratchCard = async (card: ScratchCard) => {
  if (card.is_scratched) return
  try {
    const revealed = await scratch(card.id)
    feedbackBanner.value = {
      variant: 'success',
      title: 'Card scratched!',
      message:
        revealed.message ||
        `You won: ${formatScratchReward(revealed)}${revealed.code ? ` (Code: ${revealed.code})` : ''}`,
    }
  } catch (err) {
    console.error('Failed to scratch card:', err)
    feedbackBanner.value = {
      variant: 'danger',
      message: 'Could not scratch card. Please try again.',
    }
  }
}

const copyCode = async (code: string) => {
  try {
    await navigator.clipboard.writeText(code)
    copiedCode.value = code
    setTimeout(() => {
      if (copiedCode.value === code) copiedCode.value = ''
    }, 2000)
  } catch {
    copiedCode.value = code
  }
}

onMounted(async () => {
  try {
    loading.value = true
    await Promise.all([
      fetchMyXP(),
      fetchMyStreak(),
      fetchMyAchievements(),
      fetchScratchCards(),
      fetchLeaderboard()
    ])
  } catch (err) {
    console.error('Failed to load gamification:', err)
  } finally {
    loading.value = false
  }
})

const achievementBadge = (achievement: { rarity: string }) => {
  switch (achievement.rarity) {
    case 'legendary':
      return '👑'
    case 'epic':
      return '💎'
    case 'rare':
      return '⭐'
    default:
      return '🏅'
  }
}

const achievementRowClass = (achievement: { rarity: string }) => ({
  'bg-warning-subtle': achievement.rarity === 'legendary',
  'bg-info-subtle': achievement.rarity === 'epic',
})

const scratchCardClass = (card: ScratchCard) => {
  if (!card.is_scratched) return 'scratch-card--unscratched bg-warning text-dark cursor-pointer'
  if (card.is_used) return 'scratch-card--used bg-light text-muted border'
  return 'scratch-card--scratched bg-success-subtle text-success-emphasis border border-success-subtle'
}

const formatScratchReward = (card: Pick<ScratchCard, 'reward_type' | 'reward_value'>) => {
  const rewardType = card.reward_type
  const rewardValue = Number(card.reward_value) || 0
  if (rewardType === 'fixed_discount') return `${formatTzs(rewardValue)} OFF`
  if (rewardType === 'xp') return `+${Math.round(rewardValue)} XP`
  if (rewardType === 'wallet_credit') return `${formatTzs(rewardValue)} OFF`
  if (rewardType === 'discount_percent') return `${rewardValue}% OFF`
  if (rewardType === 'free_delivery') return 'Free Delivery'
  return 'No reward'
}

const scratchCardRules = (card: ScratchCard): string[] => {
  const rules: string[] = []
  if (card.max_discount_amount && card.max_discount_amount > 0) {
    rules.push(`Up to ${formatTzs(card.max_discount_amount)}`)
  }
  if (card.min_order_amount && card.min_order_amount > 0) {
    rules.push(`Min order ${formatTzs(card.min_order_amount)}`)
  }
  return rules
}
</script>

<style scoped>
.gamification-hub {
  padding: 1.5rem 0;
}

.hub-header h2 {
  font-size: 1.75rem;
  font-weight: 600;
}

.checkin-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  border: 1px solid rgba(92, 48, 143, 0.25);
  background: linear-gradient(135deg, #5c308f 0%, #7a42bc 100%);
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(92, 48, 143, 0.22);
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
}

.checkin-pill:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(92, 48, 143, 0.28);
}

.checkin-pill--done {
  background: #e8f5ee;
  border-color: #b7e0c2;
  color: #146c43;
  box-shadow: none;
  cursor: default;
}

.checkin-pill:disabled:not(.checkin-pill--done) {
  opacity: 0.7;
  cursor: wait;
}

.gamif-banner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  font-size: 0.92rem;
  border: 1px solid transparent;
}

.gamif-banner--success {
  background: #e8f5ee;
  border-color: #b7e0c2;
  color: #14532d;
}

.gamif-banner--milestone {
  background: linear-gradient(135deg, rgba(92, 48, 143, 0.12) 0%, rgba(247, 168, 41, 0.24) 100%);
  border-color: rgba(247, 168, 41, 0.65);
  color: #3b1a5a;
}

.gamif-banner--info {
  background: #eef4ff;
  border-color: #c7d8ff;
  color: #1d3a8a;
}

.gamif-banner--danger {
  background: #fbeaea;
  border-color: #f1aeb5;
  color: #9b1c1c;
}

.gamif-banner__close {
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 1.2rem;
  line-height: 1;
  cursor: pointer;
  padding: 0 0.2rem;
}

.scratch-card {
  transition: transform 0.2s;
}

.scratch-card--unscratched:hover {
  transform: scale(1.03);
  cursor: pointer;
}

.scratch-card__meta {
  font-size: 0.74rem;
  line-height: 1.35;
}

.scratch-card__rule {
  opacity: 0.88;
}

.scratch-card__code-row {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: wrap;
  justify-content: center;
}

.scratch-card__code {
  padding: 0.1rem 0.35rem;
  border-radius: 0.25rem;
  background: rgba(255, 255, 255, 0.85);
  color: #3b1a5a;
  font-weight: 700;
  font-size: 0.72rem;
}

.scratch-card__copy {
  border: 1px solid rgba(92, 48, 143, 0.28);
  border-radius: 999px;
  background: #fff;
  color: #5c308f;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 0.08rem 0.45rem;
  cursor: pointer;
}

.achievement-badge {
  font-size: 24px;
}

.achievements-list::-webkit-scrollbar {
  width: 6px;
}

.achievements-list::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.achievements-list::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}
</style>
