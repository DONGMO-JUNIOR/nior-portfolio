<script setup lang="ts">
import { ref } from 'vue'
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
import { BaseImage } from './ui'
import type { NavigationItem } from '../types/NavigationItem'

const isMenuOpen = ref(false)

const navigationItems: NavigationItem[] = [
  { label: 'Accueil', to: '/' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Compétences', to: '/competences' },
  { label: 'Projets', to: '/projets' },
  { label: 'Vision', to: '/nior' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

const linkClass = 'block px-2 py-2 text-sm text-nior-muted transition hover:text-nior-ink'
const linkActiveClass = 'text-nior-ink! underline decoration-nior-cyan decoration-2 underline-offset-8'
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-nior-border bg-nior-night/80 backdrop-blur">
    <AppContainer>
      <div class="flex min-h-[4.5rem] items-center justify-between gap-6">
        <RouterLink to="/" class="flex items-center">
          <BaseImage src="logo_fond_noir.jpeg" alt="NIOR" loading="eager" class="h-18 w-auto object-contain" />
        </RouterLink>

        <nav class="hidden laptop:block" aria-label="Navigation principale">
          <ul class="flex items-center gap-6">
            <li v-for="item in navigationItems" :key="item.to">
              <RouterLink
                :to="item.to"
                :class="linkClass"
                :active-class="item.to === '/' ? '' : linkActiveClass"
                :exact-active-class="linkActiveClass"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <DialogRoot v-model:open="isMenuOpen">
          <DialogTrigger as-child>
            <button
              type="button"
              class="flex size-10 items-center justify-center rounded-full border border-nior-border text-nior-ink transition hover:border-nior-cyan hover:text-nior-cyan laptop:hidden"
              aria-label="Ouvrir le menu"
            >
              <span class="text-xl leading-none" aria-hidden="true">☰</span>
            </button>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay class="drawer-overlay fixed inset-0 z-60 bg-black/60 laptop:hidden" />
            <DialogContent
              class="drawer-content fixed top-0 right-0 z-60 flex max-h-dvh w-[min(20rem,85vw)] flex-col overflow-y-auto rounded-bl-2xl border-b border-l border-nior-border bg-nior-night p-5"
            >
              <DialogTitle class="text-sm font-semibold text-nior-ink">Menu</DialogTitle>

              <nav class="mt-6" aria-label="Navigation mobile">
                <ul class="flex flex-col gap-1">
                  <li v-for="item in navigationItems" :key="item.to">
                    <DialogClose as-child>
                      <RouterLink
                        :to="item.to"
                        :class="linkClass"
                        :active-class="item.to === '/' ? '' : linkActiveClass"
                        :exact-active-class="linkActiveClass"
                      >
                        {{ item.label }}
                      </RouterLink>
                    </DialogClose>
                  </li>
                </ul>
              </nav>

              <DialogClose class="mt-6 rounded-full border border-nior-border px-4 py-3 text-sm text-nior-ink transition hover:border-nior-cyan hover:text-nior-cyan">
                Fermer
              </DialogClose>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
      </div>
    </AppContainer>
  </header>
</template>

<style scoped>
.drawer-overlay[data-state='open'] { animation: fade-in 200ms ease; }
.drawer-overlay[data-state='closed'] { animation: fade-out 150ms ease; }
.drawer-content[data-state='open'] { animation: slide-in 200ms ease-out; }
.drawer-content[data-state='closed'] { animation: slide-out 150ms ease-in; }

@keyframes fade-in { from { opacity: 0; } }
@keyframes fade-out { to { opacity: 0; } }
@keyframes slide-in { from { transform: translateX(100%); } }
@keyframes slide-out { to { transform: translateX(100%); } }

@media (prefers-reduced-motion: reduce) {
  .drawer-overlay,
  .drawer-content { animation: none !important; }
}
</style>
