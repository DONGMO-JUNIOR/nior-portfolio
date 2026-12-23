<script setup lang="ts">
import { computed } from 'vue'
import { Github, Link2, Mail, MapPin, MessageCircle, Phone } from 'lucide-vue-next'
type ContactIcon = 'phone' | 'whatsapp' | 'email' | 'github' | 'social' | 'location'

defineOptions({ name: 'ContactMethodCard' })

defineProps<{
  label: string
  value: string
  icon: ContactIcon
  href?: string
  external?: boolean
}>()

const iconComponent = computed(() => ({
  phone: Phone,
  whatsapp: MessageCircle,
  email: Mail,
  github: Github,
  social: Link2,
  location: MapPin,
}))
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href || undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    class="flex min-w-0 items-start gap-3 transition-colors"
    :class="
      href ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nior-cyan' : ''
    "
  >
    <span
      class="mt-0.5 flex size-6 shrink-0 items-center justify-center text-nior-cyan"
      aria-hidden="true"
    >
      <component :is="iconComponent[icon]" class="size-4" aria-hidden="true" />
    </span>
    <span class="min-w-0">
      <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{{
        label
      }}</span>
      <span
        class="mt-1 block break-words text-sm font-medium leading-6 text-white"
        :class="href ? 'transition hover:text-nior-cyan' : ''"
        >{{ value }}</span
      >
    </span>
  </component>
</template>
