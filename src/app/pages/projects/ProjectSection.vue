<script setup lang="ts">
defineOptions({ name: 'ProjectSection' })

defineProps<{ id: string; title: string }>()
</script>

<template>
  <section :aria-labelledby="id">
    <h2 :id="id" class="font-heading text-xl text-nior-ink tablet:text-2xl">{{ title }}</h2>
    <div class="mt-4 min-w-0"><slot /></div>
  </section>
</template>
