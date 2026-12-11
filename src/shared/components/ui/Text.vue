<script setup lang="ts">
defineOptions({ name: 'UiText' });

withDefaults(
  defineProps<{
    as?: 'p' | 'span' | 'div' | 'label' | 'h1' | 'h2' | 'h3';
    variant?: 'body' | 'muted' | 'label' | 'caption' | 'title' | 'heading';
  }>(),
  { as: 'p', variant: 'body' },
);
</script>

<template>
  <component
    :is="as"
    :class="[
      {
        'text-base text-nior-ink': variant === 'body',
        'text-sm text-nior-muted': variant === 'muted',
        'text-sm font-semibold text-nior-ink': variant === 'label',
        'text-xs text-nior-muted': variant === 'caption',
        'text-xl font-semibold text-nior-deep': variant === 'title',
        'text-3xl font-bold tracking-tight text-nior-deep': variant === 'heading',
      },
    ]"
  >
    <slot />
  </component>
</template>
