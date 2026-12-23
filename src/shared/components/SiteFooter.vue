<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import AppContainer from './AppContainer.vue'
import type { NavigationItem } from '../types/NavigationItem'

const { t } = useI18n()
const currentYear = new Date().getFullYear()

const footerNavigation = computed<NavigationItem[]>(() => [
  { label: t('nav.about'), to: '/a-propos' },
  { label: t('nav.projects'), to: '/projets' },
  { label: 'NIOR', to: '/nior' },
  { label: t('nav.services'), to: '/services' },
  { label: t('nav.contact'), to: '/contact' },
])

const legalLinks = computed<NavigationItem[]>(() => [
  { label: t('footer.legalNotice'), to: '/mentions-legales' },
  { label: t('footer.privacyPolicy'), to: '/politique-de-confidentialite' },
])

const contactLinks = computed(() => [
  {
    label: 'dongmojunior010@gmail.com',
    href: `mailto:dongmojunior010@gmail.com?subject=${encodeURIComponent(t('footer.emailSubject'))}`,
    external: false,
  },
  {
    label: '+237 672 409 280',
    href: 'tel:+237672409280',
    external: false,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/DONGMO-JUNIOR',
    external: true,
  },
])

const whatsappUrl = computed(
  () => `https://wa.me/237672409280?text=${encodeURIComponent(t('footer.whatsappMessage'))}`,
)

const linkClass =
  'inline-block py-1 transition-colors hover:text-nior-ink focus-visible:text-nior-ink focus-visible:outline-none focus-visible:underline'

const headingClass = 'font-sans text-xs font-semibold uppercase tracking-[0.2em] text-nior-ink'
</script>

<template>
  <footer class="border-t border-nior-border bg-nior-night">
    <AppContainer>
      <div class="grid gap-10 py-16 tablet:grid-cols-2 laptop:grid-cols-3">
        <div class="space-y-3">
          <p class="font-heading text-2xl text-nior-ink">{{ t('footer.brandName') }}</p>

          <p class="text-sm leading-6 text-nior-muted">
            {{ t('footer.taglineLine1') }}<br />
            {{ t('footer.taglineLine2') }}
          </p>
        </div>

        <nav aria-labelledby="footer-nav-title">
          <h2 id="footer-nav-title" :class="headingClass">
            {{ t('footer.navigationTitle') }}
          </h2>

          <ul class="mt-4 text-sm text-nior-muted">
            <li v-for="item in footerNavigation" :key="item.to">
              <RouterLink :to="item.to" :class="linkClass">
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div>
          <h2 :class="headingClass">{{ t('footer.contactTitle') }}</h2>

          <ul class="mt-4 text-sm text-nior-muted">
            <li v-for="link in contactLinks" :key="link.href">
              <a
                :href="link.href"
                :class="linkClass"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener noreferrer' : undefined"
              >
                {{ link.label }}
                <span v-if="link.external" class="sr-only">
                  {{ t('common.opensInNewTab') }}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="flex flex-col gap-3 border-t border-nior-border pt-6 pb-24 text-xs text-nior-muted tablet:flex-row tablet:items-center tablet:justify-between"
      >
        <p>{{ t('footer.copyright', { year: currentYear }) }}</p>

        <nav :aria-label="t('footer.legalAriaLabel')">
          <ul class="flex flex-wrap gap-x-5">
            <li v-for="item in legalLinks" :key="item.to">
              <RouterLink :to="item.to" :class="linkClass">
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <p class="font-heading text-sm italic">
          {{ t('footer.motto') }}
        </p>
      </div>
    </AppContainer>

    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="t('footer.whatsappAriaLabel')"
      class="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#20BA5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nior-night"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        class="size-7"
        aria-hidden="true"
      >
        <path
          d="M12.04 2a9.87 9.87 0 0 0-8.42 15.02L2 22l5.16-1.58A9.87 9.87 0 1 0 12.04 2Zm0 18.02a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.94.97-2.98-.2-.31a8.1 8.1 0 1 1 6.72 3.66Zm4.44-6.07c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"
        />
      </svg>
    </a>
  </footer>
</template>
