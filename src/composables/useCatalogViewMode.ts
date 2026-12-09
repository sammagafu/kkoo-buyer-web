import { ref, watch } from 'vue'

export type CatalogViewMode = 'grid' | 'list'

const STORAGE_PREFIX = 'kkoo_view_mode:'

function readSaved(key: string, fallback: CatalogViewMode): CatalogViewMode {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.sessionStorage.getItem(`${STORAGE_PREFIX}${key}`)
    if (raw === 'grid' || raw === 'list') return raw
  } catch {
    // ignore storage errors
  }
  return fallback
}

export function useCatalogViewMode(scope: string, defaultMode: CatalogViewMode = 'grid') {
  const viewMode = ref<CatalogViewMode>(readSaved(scope, defaultMode))

  watch(viewMode, (next) => {
    if (typeof window === 'undefined') return
    try {
      window.sessionStorage.setItem(`${STORAGE_PREFIX}${scope}`, next)
    } catch {
      // ignore storage errors
    }
  })

  return { viewMode }
}
