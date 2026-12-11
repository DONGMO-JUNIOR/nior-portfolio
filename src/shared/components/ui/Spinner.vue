<script setup lang="ts">
defineOptions({ name: 'UiSpinner' })

type Size = 'sm' | 'md' | 'lg'

withDefaults(defineProps<{ label?: string; size?: Size }>(), { label: 'Chargement', size: 'md' })

const sizeClasses: Record<Size, string> = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-9',
}
</script>

<template>
  <span class="inline-flex items-center gap-2 text-sm text-nior-muted" role="status">
    <span
      class="animate-spin rounded-full border-2 border-nior-blue/25 border-t-nior-blue motion-reduce:animate-none"
      :class="sizeClasses[size]"
      aria-hidden="true"
    />
    <span>{{ label }}</span>
  </span>
</template>
