function sameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function formatClock(dt: Date): string {
  return dt.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatHumanDate(raw?: string | number | Date | null): string {
  if (!raw) return '—'
  const dt = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(dt.getTime())) return String(raw)
  const now = new Date()
  if (sameCalendarDay(dt, now)) return 'Today'
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameCalendarDay(dt, yesterday)) return 'Yesterday'
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  if (sameCalendarDay(dt, tomorrow)) return 'Tomorrow'
  const sameYear = dt.getFullYear() === now.getFullYear()
  return dt.toLocaleDateString('en-US', {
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
  const now = new Date()
  const timeStr = formatClock(dt)
  if (sameCalendarDay(dt, now)) return `Today, ${timeStr}`
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameCalendarDay(dt, yesterday)) return `Yesterday, ${timeStr}`
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  if (sameCalendarDay(dt, tomorrow)) return `Tomorrow, ${timeStr}`
  const sameYear = dt.getFullYear() === now.getFullYear()
  const datePart = dt.toLocaleDateString('en-US', {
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
  const diffSec = Math.round((Date.now() - dt.getTime()) / 1000)

  if (diffSec < -45) {
    const abs = Math.abs(diffSec)
    if (abs < 3600) {
      const m = Math.max(1, Math.round(abs / 60))
      return m === 1 ? 'In 1 min' : `In ${m} mins`
    }
    if (abs < 86400) {
      const h = Math.round(abs / 3600)
      return h === 1 ? 'In 1 hour' : `In ${h} hours`
    }
    return formatHumanDateTime(dt)
  }

  if (diffSec < 45) return 'Just now'
  if (diffSec < 3600) {
    const m = Math.round(diffSec / 60)
    return m === 1 ? '1 min ago' : `${m} mins ago`
  }
  if (diffSec < 86400) {
    const h = Math.round(diffSec / 3600)
    return h === 1 ? '1 hour ago' : `${h} hours ago`
  }
  const now = new Date()
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameCalendarDay(dt, yesterday)) return `Yesterday, ${formatClock(dt)}`
  if (diffSec < 604800) {
    const d = Math.round(diffSec / 86400)
    return d === 1 ? '1 day ago' : `${d} days ago`
  }
  return formatHumanDateTime(dt)
}
