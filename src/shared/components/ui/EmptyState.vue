<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-nior-border px-6 py-12 text-center">
    <h2 class="text-lg font-semibold text-nior-deep">{{ title }}</h2>
    <p v-if="description" class="max-w-md text-sm leading-6 text-nior-muted">{{ description }}</p>
    <slot />
  </div>
</template>
