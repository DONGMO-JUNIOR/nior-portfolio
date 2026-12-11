<script setup lang="ts">
defineOptions({ name: 'ProjectBulletList' })

defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="max-w-prose space-y-3 text-base leading-7 text-nior-body">
    <li v-for="item in items" :key="item" class="flex gap-3">
      <span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-nior-cyan" aria-hidden="true" />
      <span>{{ item }}</span>
    </li>
  </ul>
</template>
