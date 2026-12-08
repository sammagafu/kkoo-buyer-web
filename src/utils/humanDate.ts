import { i18n } from '@/i18n'

type LangCode = 'en' | 'sw' | 'fr'

function currentLang(): LangCode {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const loc = (i18n.global as any).locale
  const raw = typeof loc === 'object' && loc && 'value' in loc ? String(loc.value) : String(loc ?? 'en')
  if (raw === 'sw' || raw === 'fr') return raw
  return 'en'
}

function intlLocale(): string {
  const l = currentLang()
  if (l === 'sw') return 'sw-TZ'
  if (l === 'fr') return 'fr-FR'
  return 'en-US'
}

const DAY_LABELS: Record<LangCode, { today: string; yesterday: string; tomorrow: string; justNow: string }> = {
  en: { today: 'Today', yesterday: 'Yesterday', tomorrow: 'Tomorrow', justNow: 'Just now' },
  sw: { today: 'Leo', yesterday: 'Jana', tomorrow: 'Kesho', justNow: 'Sasa hivi' },
  fr: { today: 'Aujourd’hui', yesterday: 'Hier', tomorrow: 'Demain', justNow: 'À l’instant' },
}

function sameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function formatClock(dt: Date): string {
  return dt.toLocaleTimeString(intlLocale(), {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatHumanDate(raw?: string | number | Date | null): string {
  if (!raw) return '—'
  const dt = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(dt.getTime())) return String(raw)
  const labels = DAY_LABELS[currentLang()]
  const now = new Date()
  if (sameCalendarDay(dt, now)) return labels.today
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameCalendarDay(dt, yesterday)) return labels.yesterday
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  if (sameCalendarDay(dt, tomorrow)) return labels.tomorrow
  const sameYear = dt.getFullYear() === now.getFullYear()
  return dt.toLocaleDateString(intlLocale(), {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}

export function formatHumanDateTime(raw?: string | number | Date | null): string {
  if (!raw) return '—'
  const dt = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(dt.getTime())) return String(raw)
  const labels = DAY_LABELS[currentLang()]
  const now = new Date()
  const timeStr = formatClock(dt)
  if (sameCalendarDay(dt, now)) return `${labels.today}, ${timeStr}`
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameCalendarDay(dt, yesterday)) return `${labels.yesterday}, ${timeStr}`
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  if (sameCalendarDay(dt, tomorrow)) return `${labels.tomorrow}, ${timeStr}`
  const sameYear = dt.getFullYear() === now.getFullYear()
  const datePart = dt.toLocaleDateString(intlLocale(), {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
  return `${datePart} · ${timeStr}`
}

export function formatRelativeTime(raw?: string | number | Date | null): string {
  if (!raw) return '—'
  const dt = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(dt.getTime())) return String(raw)
  const lang = currentLang()
  const labels = DAY_LABELS[lang]
  const diffSec = Math.round((Date.now() - dt.getTime()) / 1000)

  if (diffSec < -45) {
    const abs = Math.abs(diffSec)
    if (abs < 3600) {
      const m = Math.max(1, Math.round(abs / 60))
      if (lang === 'sw') return `Baada ya dak ${m}`
      if (lang === 'fr') return `Dans ${m} min`
      return m === 1 ? 'In 1 min' : `In ${m} mins`
    }
    if (abs < 86400) {
      const h = Math.round(abs / 3600)
      if (lang === 'sw') return `Baada ya saa ${h}`
      if (lang === 'fr') return `Dans ${h} h`
      return h === 1 ? 'In 1 hour' : `In ${h} hours`
    }
    return formatHumanDateTime(dt)
  }

  if (diffSec < 45) return labels.justNow
  if (diffSec < 3600) {
    const m = Math.round(diffSec / 60)
    if (lang === 'sw') return `Dak ${m} zilizopita`
    if (lang === 'fr') return `Il y a ${m} min`
    return m === 1 ? '1 min ago' : `${m} mins ago`
  }
  if (diffSec < 86400) {
    const h = Math.round(diffSec / 3600)
    if (lang === 'sw') return `Saa ${h} zilizopita`
    if (lang === 'fr') return `Il y a ${h} h`
    return h === 1 ? '1 hour ago' : `${h} hours ago`
  }
  const now = new Date()
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameCalendarDay(dt, yesterday)) return `${labels.yesterday}, ${formatClock(dt)}`
  if (diffSec < 604800) {
    const d = Math.round(diffSec / 86400)
    if (lang === 'sw') return `Siku ${d} zilizopita`
    if (lang === 'fr') return `Il y a ${d} j`
    return d === 1 ? '1 day ago' : `${d} days ago`
  }
  return formatHumanDateTime(dt)
}
