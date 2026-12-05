export interface UserXP {
  id: number
  user_id: number
  total_xp: number
  level: number
  level_name: string
  created_at: string
  updated_at: string
}

export interface XPEvent {
  id: number
  user_id: number
  event_type: string
  xp_awarded: number
  reference_id?: number
  note?: string
  created_at: string
}

export interface UserStreak {
  id: number
  user_id: number
  current_streak: number
  longest_streak: number
  total_active_days: number
  last_activity_date: string // YYYY-MM-DD
  streak_freeze_available_at?: string
  streak_freeze_used: boolean
  created_at: string
  updated_at: string
}

export interface Achievement {
  id: number
  code: string
  title: string
  description?: string
  icon_url?: string
  category: 'orders' | 'social' | 'exploration' | 'loyalty' | 'milestone'
  xp_reward: number
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  is_active: boolean
  sort_order: number
  created_at: string
}

export interface UserAchievement {
  id: number
  user_id: number
  achievement_id: number
  achievement_code: string
  earned_at: string
}

export interface ScratchCard {
  id: number
  user_id: number
  order_id?: number
  reward_type:
    | 'discount_percent'
    | 'fixed_discount'
    | 'free_delivery'
    | 'wallet_credit'
    | 'xp'
    | 'nothing'
  reward_value: number
  max_discount_amount?: number
  min_order_amount?: number
  source?: string
  code?: string
  message?: string
  is_scratched: boolean
  scratched_at?: string
  expires_at: string
  is_used: boolean
  used_at?: string
  created_at: string
}

export interface DailyCheckinResult {
  already_checked_in: boolean
  xp_awarded: number
  current_streak: number
  longest_streak: number
  streak_milestone_days: number
  milestone_card_issued: boolean
  message: string
  date?: string
  streak?: UserStreak
  milestone_card?: ScratchCard | null
}

export interface StorefrontLoyaltyProgram {
  id: number
  name: string
  program_type: 'stamps' | 'points' | string
  stamps_required: number
  points_per_unit?: number
  reward_type: string
  reward_value: number
  card_bg_color?: string
  card_accent_color?: string
  card_tagline?: string
}

export interface StorefrontLoyaltyCard {
  uuid?: string
  card_number?: string
  stamps_earned: number
  points_balance?: number
  stamps_required: number
  remaining_stamps: number
  progress_percent: number
  total_redeemed?: number
}

export interface StorefrontLoyaltyStatus {
  has_program: boolean
  program?: StorefrontLoyaltyProgram | null
  my_card?: StorefrontLoyaltyCard | null
}

export interface GameLeaderboardEntry {
  rank: number
  user_id: number
  display_name: string
  total_xp: number
  level_name: string
}

// Response wrappers
export interface Streak extends UserStreak {}
