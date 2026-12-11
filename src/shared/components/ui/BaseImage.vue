<script setup lang="ts">
import { computed } from 'vue';

const localImages = import.meta.glob<string>('../../../assets/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

const props = withDefaults(
  defineProps<{
    src: string;
    alt?: string;
    loading?: 'eager' | 'lazy';
    fit?: 'cover' | 'contain';
  }>(),
  { alt: '', loading: 'lazy', fit: 'cover' },
);

const imageSource = computed(() => {
  const requestedSource = props.src.trim();
  if (!requestedSource) return '';
  if (/^(https?:|data:|blob:)/i.test(requestedSource)) return requestedSource;

  const normalizedSource = requestedSource.replace(/^\/+/, '');
  const fileName = normalizedSource.split('/').pop();
  const localEntry = Object.entries(localImages).find(
    ([path]) => path.endsWith(`/${normalizedSource}`) || (fileName && path.endsWith(`/${fileName}`)),
  );

  return localEntry?.[1] ?? requestedSource;
});
</script>

<template>
  <img class="block" :src="imageSource" :alt="props.alt" :loading="props.loading" :class="props.fit === 'cover' ? 'object-cover' : 'object-contain'" />
</template>
