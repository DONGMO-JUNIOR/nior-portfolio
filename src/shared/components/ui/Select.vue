<script setup lang="ts">
defineOptions({ name: 'UiSelect' });

defineProps<{ modelValue?: string; disabled?: boolean }>();
defineEmits<{ 'update:modelValue': [value: string]; change: [event: Event] }>();
</script>

<template>
  <select
    :value="modelValue"
    :disabled="disabled"
    class="min-h-11 w-full rounded-button border border-nior-border bg-white px-3 text-sm text-nior-ink outline-none transition focus:border-nior-blue focus:ring-2 focus:ring-nior-blue/15 disabled:bg-slate-100 disabled:opacity-70"
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value); $emit('change', $event)"
  >
    <slot />
  </select>
</template>
