<script setup lang="ts">
type ContactIcon = 'phone' | 'whatsapp' | 'email' | 'github' | 'social' | 'location';

defineOptions({ name: 'ContactMethodCard' });

defineProps<{
  label: string;
  value: string;
  icon: ContactIcon;
  href?: string;
  external?: boolean;
}>();
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    class="flex min-w-0 items-start gap-3 transition-colors"
    :class="href ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nior-cyan' : ''"
  >
    <span class="mt-0.5 flex size-6 shrink-0 items-center justify-center text-nior-cyan" aria-hidden="true">
      <svg v-if="icon === 'phone'" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L8 9.76a16 16 0 0 0 6 6l1.31-1.31a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92Z" />
      </svg>
      <svg v-else-if="icon === 'whatsapp'" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
        <path d="M9 9a.8.8 0 0 0-1.2.4c-.2.5-.2 1.1.1 1.7a8.5 8.5 0 0 0 4.1 4.1c.6.3 1.2.3 1.7.1a.8.8 0 0 0 .4-1.2l-.6-.8a.8.8 0 0 0-1-.2l-.5.3a6.2 6.2 0 0 1-2.3-2.3l.3-.5a.8.8 0 0 0-.2-1L9 9Z" />
      </svg>
      <svg v-else-if="icon === 'email'" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
      <svg v-else-if="icon === 'github'" viewBox="0 0 24 24" class="size-4" fill="currentColor">
        <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.07c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.6 2.14 3.95 1.5.1-.73.4-1.22.7-1.5-2.48-.28-5.1-1.24-5.1-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.55.23 2.7.11 2.98.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.23-5.12 5.51.4.35.75 1.03.75 2.08V22c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
      <svg v-else-if="icon === 'social'" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72" />
        <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72" />
      </svg>
      <svg v-else viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    </span>
    <span class="min-w-0">
      <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{{ label }}</span>
      <span class="mt-1 block break-words text-sm font-medium leading-6 text-white" :class="href ? 'transition hover:text-nior-cyan' : ''">{{ value }}</span>
    </span>
  </component>
</template>
