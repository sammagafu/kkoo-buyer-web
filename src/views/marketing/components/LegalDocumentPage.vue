<template>
  <MarketingLayout>
    <section class="lp-section lp-legal">
      <div class="container px-3 px-sm-4 px-lg-4 lp-legal-wrap">
        <p class="lp-legal-kicker">Legal</p>
        <h1 class="lp-legal-title">{{ doc.title }}</h1>
        <p class="lp-legal-updated">Last updated: {{ doc.lastUpdated }}</p>

        <div class="lp-legal-content">
          <p class="lp-legal-intro">{{ doc.intro }}</p>

          <section v-for="(section, idx) in doc.sections" :key="idx" class="lp-legal-section">
            <h2 class="lp-legal-h2">{{ section.title }}</h2>
            <template v-for="(block, bIdx) in section.blocks" :key="bIdx">
              <p v-if="block.type === 'p'" class="lp-legal-p">{{ block.text }}</p>
              <p v-else-if="block.type === 'note'" class="lp-legal-note">{{ block.text }}</p>
              <ul v-else-if="block.type === 'ul'" class="lp-legal-list">
                <li v-for="(item, i) in block.items" :key="i">{{ item }}</li>
              </ul>
              <ol v-else-if="block.type === 'ol'" class="lp-legal-list lp-legal-list--ol">
                <li v-for="(item, i) in block.items" :key="i">{{ item }}</li>
              </ol>
            </template>
          </section>

          <slot name="after" />

          <nav v-if="relatedLinks.length" class="lp-legal-related" aria-label="Related legal pages">
            <p class="lp-legal-related__label">Related</p>
            <ul role="list">
              <li v-for="link in relatedLinks" :key="link.to">
                <router-link :to="link.to">{{ link.label }}</router-link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  </MarketingLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MarketingLayout from '@/views/marketing/MarketingLayout.vue'
import { legalDocuments, type LegalDocKey } from '@/content/legalDocuments'

const props = defineProps<{
  docKey: LegalDocKey
}>()

const doc = computed(() => legalDocuments[props.docKey])

const relatedLinks = computed(() => {
  const all: { key: LegalDocKey; to: string; label: string }[] = [
    { key: 'terms', to: '/terms-of-use', label: 'Terms of use' },
    { key: 'privacy', to: '/privacy-policy', label: 'Privacy policy' },
    { key: 'cookies', to: '/cookie-policy', label: 'Cookie policy' },
    { key: 'refunds', to: '/refund-policy', label: 'Refund policy' },
    { key: 'acceptableUse', to: '/acceptable-use', label: 'Acceptable use' },
    { key: 'childSafety', to: '/child-safety', label: 'Child safety' },
    { key: 'dataDeletion', to: '/data-deletion', label: 'Data deletion' },
  ]
  return all.filter((l) => l.key !== props.docKey)
})
</script>

<style scoped>
.lp-legal-wrap {
  max-width: 48rem;
  margin-inline: auto;
  padding-top: 1.75rem;
  padding-bottom: 4rem;
}

.lp-legal-kicker {
  margin: 0 0 0.6rem;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-primary-text, var(--lh-text-muted, #5C308F));
}

.lp-legal-title {
  max-width: none !important;
  margin-bottom: 0.45rem;
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.lp-legal-updated {
  margin: 0 0 1.85rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.lp-legal-intro {
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.7;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  margin-bottom: 2.25rem;
  white-space: pre-line;
}

.lp-legal-section + .lp-legal-section {
  margin-top: 0.5rem;
}

.lp-legal-h2 {
  max-width: none !important;
  margin-top: 2.25rem;
  margin-bottom: 0.85rem;
  font-weight: 800;
  line-height: 1.28;
  letter-spacing: -0.02em;
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
}

.lp-legal-p,
.lp-legal-note {
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.7;
  margin-bottom: 1.1rem;
  white-space: pre-line;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.lp-legal-note {
  margin: 1rem 0 1.25rem;
  padding: 1rem 1.15rem;
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--kkoo-primary, #5c308f) 8%, transparent);
  color: var(--kkoo-ink, var(--lh-text, #1A1423));
  font-size: 0.96rem;
}

.lp-legal-list {
  margin: 0.65rem 0 1.25rem;
  padding-left: 1.35rem;
}

.lp-legal-list li {
  margin-bottom: 0.55rem;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.7;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.lp-legal-list--ol {
  list-style: decimal;
}

.lp-legal-related {
  margin-top: 3rem;
  padding-top: 1.65rem;
  border-top: 1px solid var(--kkoo-border, var(--lh-border, rgba(26, 26, 26, 0.1)));
}

.lp-legal-related__label {
  margin: 0 0 0.75rem;
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--kkoo-text-muted, var(--lh-text-muted, #4E455C));
}

.lp-legal-related ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.2rem;
}

.lp-legal-related a {
  color: var(--kkoo-primary-text, #5C308F);
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
}

.lp-legal-related a:hover {
  text-decoration: underline;
}
</style>
