/**
 * Allowlist sanitizer for seller personal_message / welcome_message.
 * No arbitrary CSS/JS — strips scripts, event handlers, and dangerous URLs.
 */
const ALLOWED_TAGS = new Set(['p', 'br', 'strong', 'b', 'em', 'i', 'u', 'ul', 'ol', 'li', 'a', 'span'])

export function sanitizePersonalHtml(raw: string): string {
  const input = String(raw || '').trim()
  if (!input) return ''

  let html = input
    .replace(/<(script|style|iframe|object|embed|link|meta)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|style|iframe|object|embed|link|meta)[^>]*\/?>/gi, '')

  html = html
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1="#"')
    .replace(/style\s*=\s*("[^"]*"|'[^']*')/gi, '')

  html = html.replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (full, tag: string, attrs: string) => {
    const t = tag.toLowerCase()
    if (!ALLOWED_TAGS.has(t)) return ''
    if (t === 'br') return '<br>'
    if (full.startsWith('</')) return `</${t}>`
    if (t === 'a') {
      const hrefMatch = attrs.match(/href\s*=\s*(['"])(https?:\/\/[^'"]+)\1/i)
      const href = hrefMatch?.[2] ?? ''
      if (!href) return '<span>'
      return `<a href="${href}" rel="noopener noreferrer" target="_blank">`
    }
    return `<${t}>`
  })

  return html
}
