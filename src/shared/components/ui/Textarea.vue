<script setup lang="ts">
defineOptions({ name: 'UiTextarea' })

const model = defineModel<string>()
</script>

<template>
  <textarea
    v-model="model"
    rows="5"
    class="w-full resize-y rounded-card border border-nior-ink/40 bg-nior-card px-4 py-3 text-base text-nior-ink transition placeholder:text-nior-muted focus-visible:border-nior-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nior-cyan disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-400 tablet:text-sm"
  />
</template>
