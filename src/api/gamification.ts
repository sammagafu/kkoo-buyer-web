/**
 * Gamification API — XP, streaks, achievements, scratch cards
 * Docs: https://kkooapp-backend-fiber/docs/INTEGRATION.md#9-gamification
 */
import client from './client'
import type {
  UserXP,
  Streak,
  Achievement,
  ScratchCard,
  XPEvent,
  GameLeaderboardEntry,
  DailyCheckinResult,
  StorefrontLoyaltyStatus,
} from '../types/gamification'

export type {
  DailyCheckinResult,
  StorefrontLoyaltyStatus,
} from '../types/gamification'

// Public endpoints (no auth required)
export async function listAchievements(params?: {
  page?: number
  page_size?: number
  category?: string
}): Promise<{ results: Achievement[]; total: number }> {
  return client.get('/gamification/achievements/', { params }).then((r) => r.data)
}

export async function getLeaderboard(params?: {
  limit?: number
  offset?: number
}): Promise<GameLeaderboardEntry[]> {
  return client.get('/gamification/leaderboard/', { params }).then((r) => r.data)
}

// Authenticated user endpoints
export async function getMyXP(): Promise<UserXP> {
  return client.get('/gamification/xp/').then((r) => r.data)
}

export async function getXPHistory(params?: {
  page?: number
  page_size?: number
}): Promise<{ results: XPEvent[]; total: number; page: number }> {
  return client.get('/gamification/xp/history/', { params }).then((r) => r.data)
}

export async function getMyStreak(): Promise<Streak> {
  return client.get('/gamification/streak/').then((r) => r.data)
}

export async function useStreakFreeze(): Promise<{ message: string }> {
  return client.post('/gamification/streak/freeze/', {}).then((r) => r.data)
}

export async function dailyCheckin(): Promise<DailyCheckinResult> {
  const raw = await client
    .post<Record<string, unknown>>('/gamification/checkin/', {})
    .then((r) => r.data ?? {})

  const nestedStreak = (raw.streak ?? undefined) as Streak | undefined
  const milestoneCard = (raw.milestone_card ?? null) as ScratchCard | null
  const alreadyCheckedIn = Boolean(raw.already_checked_in)
  const xpAwarded = Number(raw.xp_awarded ?? 0) || 0
  const currentStreak =
    Number(raw.current_streak ?? nestedStreak?.current_streak ?? 0) || 0
  const longestStreak =
    Number(raw.longest_streak ?? nestedStreak?.longest_streak ?? 0) || 0
  const streakMilestoneDays = Number(raw.streak_milestone_days ?? 7) || 7
  const milestoneCardIssued =
    raw.milestone_card_issued === true || Boolean(milestoneCard)

  let message = typeof raw.message === 'string' ? raw.message.trim() : ''
  if (!message) {
    if (alreadyCheckedIn) {
      message = 'Already checked in today.'
    } else if (milestoneCardIssued) {
      message = `${currentStreak}-day streak milestone! Free Delivery scratch card unlocked.`
    } else if (xpAwarded > 0) {
      message = `+${xpAwarded} XP earned · ${currentStreak}-day streak!`
    } else {
      message = `Checked in · ${currentStreak}-day streak!`
    }
  }

  return {
    already_checked_in: alreadyCheckedIn,
    xp_awarded: xpAwarded,
    current_streak: currentStreak,
    longest_streak: longestStreak,
    streak_milestone_days: streakMilestoneDays,
    milestone_card_issued: milestoneCardIssued,
    message,
    date: typeof raw.date === 'string' ? raw.date : undefined,
    streak: nestedStreak,
    milestone_card: milestoneCard,
  }
}

export async function getStorefrontLoyalty(
  slugOrId: string
): Promise<StorefrontLoyaltyStatus> {
  return client
    .get<StorefrontLoyaltyStatus>(
      `/store/public/${encodeURIComponent(slugOrId)}/loyalty/`
    )
    .then((r) => r.data)
}

export async function getMyAchievements(): Promise<Achievement[]> {
  return client.get('/gamification/achievements/me/').then((r) => r.data)
}

export async function listMyScratchCards(): Promise<ScratchCard[]> {
  return client.get('/gamification/scratch-cards/').then((r) => r.data)
}

export async function scratchCard(cardId: number): Promise<ScratchCard> {
  return client
    .post(`/gamification/scratch-cards/${cardId}/scratch/`, {})
    .then((r) => r.data)
}

// Admin endpoints
export async function adminListAchievements(params?: {
  page?: number
  is_active?: boolean
}): Promise<{ results: Achievement[]; total: number }> {
  return client.get('/admin/gamification/achievements/', { params }).then((r) => r.data)
}

export async function adminCreateAchievement(
  data: Partial<Achievement>
): Promise<Achievement> {
  return client.post('/admin/gamification/achievements/', data).then((r) => r.data)
}

export async function adminPatchAchievement(
  id: number,
  data: Partial<Achievement>
): Promise<Achievement> {
  return client
    .patch(`/admin/gamification/achievements/${id}/`, data)
    .then((r) => r.data)
}

export async function adminGrantAchievement(data: {
  user_id: number
  achievement_id: number
}): Promise<{ message: string }> {
  return client
    .post('/admin/gamification/achievements/grant/', data)
    .then((r) => r.data)
}
