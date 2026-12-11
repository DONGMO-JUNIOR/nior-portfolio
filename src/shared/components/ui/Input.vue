<script setup lang="ts">
defineOptions({ name: 'UiInput' })

const model = defineModel<string>()

withDefaults(defineProps<{ type?: string }>(), { type: 'text' })
</script>

<template>
  <input
    v-model="model"
    :type="type"
    class="min-h-11 w-full rounded-button border border-nior-ink/40 bg-nior-card px-4 text-base text-nior-ink transition placeholder:text-nior-muted focus-visible:border-nior-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nior-cyan disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-400 tablet:text-sm"
  />
</template>
