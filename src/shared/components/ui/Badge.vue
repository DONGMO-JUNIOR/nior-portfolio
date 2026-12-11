<script setup lang="ts">
defineOptions({ name: 'UiBadge' });

withDefaults(
  defineProps<{ variant?: 'blue' | 'cyan' | 'neutral' | 'success' }>(),
  { variant: 'blue' },
);
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
    :class="{
      'bg-nior-blue/10 text-nior-blue': variant === 'blue',
      'bg-nior-cyan/20 text-nior-deep': variant === 'cyan',
      'bg-slate-100 text-nior-muted': variant === 'neutral',
      'bg-emerald-100 text-emerald-800': variant === 'success',
    }"
  ><slot /></span>
</template>
