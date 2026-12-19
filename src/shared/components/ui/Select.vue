<script setup lang="ts">
defineOptions({ name: 'UiSelect' });

defineProps<{ modelValue?: string; disabled?: boolean }>();
defineEmits<{ 'update:modelValue': [value: string]; change: [event: Event] }>();
</script>

<template>
  <select
    :value="modelValue"
    :disabled="disabled"
    class="min-h-11 w-full rounded-button border border-nior-ink/40 bg-nior-card px-4 text-base text-nior-ink transition focus-visible:border-nior-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nior-cyan disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-400 tablet:text-sm"
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value); $emit('change', $event)"
  >
    <slot />
  </select>
</template>
