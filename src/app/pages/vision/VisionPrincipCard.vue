<script setup lang="ts">
defineProps<{
  number: string
  title: string
  description: string
}>()
</script>

<template>
  <article class="h-full rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-7">
    <p class="text-xs font-semibold tracking-[0.22em] text-nior-cyan" aria-hidden="true">{{ number }}</p>
    <h3 class="mt-5 font-heading text-2xl text-nior-ink">{{ title }}</h3>
    <p class="mt-3 text-sm leading-7 text-nior-muted">{{ description }}</p>
  </article>
</template>
