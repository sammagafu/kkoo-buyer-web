import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearAttributionSource,
  getAttributionSource,
  setAttributionSource,
} from './useAttributionSource'

describe('useAttributionSource', () => {
  beforeEach(() => {
    const store = new Map<string, string>()
    vi.stubGlobal('sessionStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v)
      },
      removeItem: (k: string) => {
        store.delete(k)
      },
    })
  })

  it('defaults to marketplace on apex host with no session attribution', () => {
    expect(getAttributionSource({ routePath: '/checkout', hostname: 'kkooapp.co.tz' })).toBe('marketplace')
  })

  it('returns microsite when stored in sessionStorage from BusinessMicrosite', () => {
    setAttributionSource('microsite')
    expect(getAttributionSource({ routePath: '/checkout', hostname: 'kkooapp.co.tz' })).toBe('microsite')
    clearAttributionSource()
    expect(getAttributionSource({ routePath: '/checkout', hostname: 'kkooapp.co.tz' })).toBe('marketplace')
  })

  it('returns microsite on a merchant subdomain host', () => {
    expect(getAttributionSource({ routePath: '/checkout', hostname: 'mama-amina.kkooapp.co.tz' })).toBe('microsite')
  })

  it('does not treat reserved subdomains as merchant microsites', () => {
    expect(getAttributionSource({ routePath: '/checkout', hostname: 'www.kkooapp.co.tz' })).toBe('marketplace')
    expect(getAttributionSource({ routePath: '/checkout', hostname: 'biz.kkooapp.co.tz' })).toBe('marketplace')
  })

  it('returns microsite on a /store/ route path', () => {
    expect(getAttributionSource({ routePath: '/store/mama-amina', hostname: 'kkooapp.co.tz' })).toBe('microsite')
  })
})
