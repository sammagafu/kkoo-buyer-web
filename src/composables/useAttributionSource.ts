import { isStoreSubdomainHost } from '@/utils/storePublicUrl'

export type AttributionSource = 'microsite' | 'marketplace'

const ATTRIBUTION_SOURCE_KEY = 'kkoo_attribution_source'

/** Persist order attribution source in sessionStorage until checkout or cart clear. */
export function setAttributionSource(source: AttributionSource): void {
  if (typeof sessionStorage === 'undefined') return
  try {
    sessionStorage.setItem(ATTRIBUTION_SOURCE_KEY, source)
  } catch {
    /* ignore storage failures (private mode / quota) */
  }
}

/** Clear stored attribution source after order creation or when cart empties. */
export function clearAttributionSource(): void {
  if (typeof sessionStorage === 'undefined') return
  try {
    sessionStorage.removeItem(ATTRIBUTION_SOURCE_KEY)
  } catch {
    /* ignore */
  }
}

/**
 * Resolve attribution_source for POST /orders/create/.
 * Returns 'microsite' when on a *.kkooapp.co.tz merchant subdomain, on a /store/ route,
 * or when items were added from BusinessMicrosite.vue during this session;
 * defaults to 'marketplace' otherwise.
 */
export function getAttributionSource(opts?: {
  routePath?: string
  hostname?: string
}): AttributionSource {
  if (opts?.routePath && opts.routePath.toLowerCase().includes('/store/')) {
    return 'microsite'
  }
  if (isStoreSubdomainHost(opts?.hostname)) {
    return 'microsite'
  }
  if (typeof sessionStorage !== 'undefined') {
    try {
      const stored = sessionStorage.getItem(ATTRIBUTION_SOURCE_KEY)?.trim().toLowerCase()
      if (stored === 'microsite') return 'microsite'
    } catch {
      /* ignore */
    }
  }
  return 'marketplace'
}
