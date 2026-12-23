<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Menu } from 'lucide-vue-next'
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui'

import AppContainer from './AppContainer.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { BaseImage } from './ui'
import type { NavigationItem } from '../types/NavigationItem'

const { t } = useI18n()
const route = useRoute()
const isMenuOpen = ref(false)

const navigationItems = computed<NavigationItem[]>(() => [
  { label: t('nav.home'), to: '/' },
  { label: t('nav.about'), to: '/a-propos' },
  { label: t('nav.skills'), to: '/competences' },
  { label: t('nav.projects'), to: '/projets' },
  { label: t('nav.vision'), to: '/nior' },
  { label: t('nav.services'), to: '/services' },
  { label: t('nav.contact'), to: '/contact' },
])

const linkClass = 'block px-2 py-2 text-sm text-nior-muted transition hover:text-nior-ink'
const linkActiveClass =
  'text-nior-ink! underline decoration-nior-cyan decoration-2 underline-offset-8'

const isItemActive = (item: NavigationItem): boolean => {
  if (item.to === '/') return route.path === '/'
  return route.path === item.to || route.path.startsWith(`${item.to}/`)
}

const navLinkClass = (item: NavigationItem): string[] =>
  isItemActive(item) ? [linkClass, linkActiveClass] : [linkClass]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-nior-border bg-nior-night/80 backdrop-blur">
    <AppContainer>
      <div class="flex min-h-[4.5rem] items-center justify-between gap-4">
        <RouterLink to="/" class="flex shrink-0 items-center">
          <BaseImage
            src="logo_fond_noir.jpeg"
            alt="NIOR"
            loading="eager"
            class="h-18 w-auto object-contain"
          />
        </RouterLink>

        <nav class="hidden laptop:block" :aria-label="t('nav.mainAriaLabel')">
          <ul class="flex items-center gap-6">
            <li v-for="item in navigationItems" :key="item.to">
              <RouterLink
                :to="item.to"
                :class="navLinkClass(item)"
                :aria-current="isItemActive(item) ? 'page' : undefined"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="flex items-center gap-3">
          <LanguageSwitcher />

          <DialogRoot v-model:open="isMenuOpen">
            <DialogTrigger as-child>
              <button
                type="button"
                class="flex size-10 items-center justify-center rounded-full border border-nior-border text-nior-ink transition hover:border-nior-cyan hover:text-nior-cyan laptop:hidden"
                :aria-label="t('nav.openMenu')"
              >
                <Menu class="size-5" aria-hidden="true" />
              </button>
            </DialogTrigger>

            <DialogPortal>
              <DialogOverlay class="drawer-overlay fixed inset-0 z-60 bg-black/60 laptop:hidden" />
              <DialogContent
                class="drawer-content fixed top-0 right-0 z-60 flex max-h-dvh w-[min(20rem,85vw)] flex-col overflow-y-auto rounded-bl-2xl border-b border-l border-nior-border bg-nior-night p-5"
              >
                <DialogTitle class="text-sm font-semibold text-nior-ink">{{
                  t('nav.menuTitle')
                }}</DialogTitle>

                <nav class="mt-6" :aria-label="t('nav.mobileAriaLabel')">
                  <ul class="flex flex-col gap-1">
                    <li v-for="item in navigationItems" :key="item.to">
                      <DialogClose as-child>
                        <RouterLink
                          :to="item.to"
                          :class="navLinkClass(item)"
                          :aria-current="isItemActive(item) ? 'page' : undefined"
                        >
                          {{ item.label }}
                        </RouterLink>
                      </DialogClose>
                    </li>
                  </ul>
                </nav>

                <DialogClose
                  class="mt-6 rounded-full border border-nior-border px-4 py-3 text-sm text-nior-ink transition hover:border-nior-cyan hover:text-nior-cyan"
                >
                  {{ t('nav.closeMenu') }}
                </DialogClose>
              </DialogContent>
            </DialogPortal>
          </DialogRoot>
        </div>
      </div>
    </AppContainer>
  </header>
</template>

<style scoped>
.drawer-overlay[data-state='open'] {
  animation: fade-in 200ms ease;
}
.drawer-overlay[data-state='closed'] {
  animation: fade-out 150ms ease;
}
.drawer-content[data-state='open'] {
  animation: slide-in 200ms ease-out;
}
.drawer-content[data-state='closed'] {
  animation: slide-out 150ms ease-in;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
}
@keyframes fade-out {
  to {
    opacity: 0;
  }
}
@keyframes slide-in {
  from {
    transform: translateX(100%);
  }
}
@keyframes slide-out {
  to {
    transform: translateX(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .drawer-overlay,
  .drawer-content {
    animation: none !important;
  }
}
</style>
