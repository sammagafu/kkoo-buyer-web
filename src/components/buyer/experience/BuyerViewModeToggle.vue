<template>
  <div class="kkoo-view-toggle" :class="{ 'kkoo-view-toggle--compact': compact }" role="group" aria-label="Layout view">
    <button
      type="button"
      class="kkoo-view-toggle__btn"
      :class="{ 'is-active': modelValue === 'grid' }"
      :aria-pressed="modelValue === 'grid'"
      aria-label="Grid view"
      title="Grid view"
      @click="emit('update:modelValue', 'grid')"
    >
      <Icon icon="solar:widget-2-bold" aria-hidden="true" />
      <span v-if="!iconOnly">Grid</span>
    </button>
    <button
      type="button"
      class="kkoo-view-toggle__btn"
      :class="{ 'is-active': modelValue === 'list' }"
      :aria-pressed="modelValue === 'list'"
      aria-label="List view"
      title="List view"
      @click="emit('update:modelValue', 'list')"
    >
      <Icon icon="solar:list-bold" aria-hidden="true" />
      <span v-if="!iconOnly">List</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { CatalogViewMode } from '@/composables/useCatalogViewMode'

withDefaults(
  defineProps<{
    modelValue: CatalogViewMode
    compact?: boolean
    iconOnly?: boolean
  }>(),
  {
    compact: false,
    iconOnly: false,
  },
)

const emit = defineEmits<{ 'update:modelValue': [CatalogViewMode] }>()
</script>
