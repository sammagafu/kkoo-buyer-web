<template>
  <ul class="mk-feature-grid" role="list">
    <li v-for="item in items" :key="item.title" class="mk-feature-card">
      <span v-if="item.icon" class="mk-feature-card__icon" aria-hidden="true">
        <Icon :icon="item.icon" width="24" height="24" />
      </span>
      <p v-if="item.tag" class="mk-feature-card__tag">{{ item.tag }}</p>
      <h3>{{ item.title }}</h3>
      <p class="mk-feature-card__copy">{{ item.copy }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

export type MkFeatureItem = {
  title: string
  copy: string
  tag?: string
  icon?: string
}

defineProps<{
  items: MkFeatureItem[]
}>()
</script>

<style scoped>
.mk-feature-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--lh-space-4, 1rem);
}

@media (min-width: 640px) {
  .mk-feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .mk-feature-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.mk-feature-card {
  display: flex;
  flex-direction: column;
  padding: clamp(1.25rem, 2.4vw, 1.75rem);
  border-radius: 1.25rem;
  background: var(--lh-surface, #fff);
  border: 1px solid var(--lh-border, rgba(26, 26, 26, 0.08));
  box-shadow: var(--lh-shadow-soft, 0 1px 2px rgba(26, 20, 35, 0.04));
}

.mk-feature-card__icon {
  display: inline-grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  margin-bottom: 1.25rem;
  border-radius: 0.875rem;
  background: color-mix(in srgb, #5c308f 10%, transparent);
  color: #5c308f;
}

.mk-feature-card__tag {
  margin: 0 0 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

.mk-feature-card h3 {
  margin: 0 0 0.5rem;
  font-family: var(--lh-font-display, var(--kkoo-font-display));
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--lh-text, #1a1a1a);
}

.mk-feature-card__copy {
  margin: 0;
  line-height: 1.6;
  color: var(--lh-text-muted, rgba(26, 26, 26, 0.62));
}

:root[data-bs-theme='dark'] .mk-feature-card__icon {
  background: rgba(183, 148, 240, 0.14);
  color: #d4b4f7;
}
</style>
