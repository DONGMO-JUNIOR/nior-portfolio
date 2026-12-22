<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import AppContainer from '@/shared/components/AppContainer.vue'
import type { LegalPageContent } from './legalContent'

const props = defineProps<{ content: LegalPageContent; translationKey: 'notice' | 'privacy' }>()
const { t, tm } = useI18n()
const localizedContent = computed(() => {
  const source = tm(`legal.${props.translationKey}`) as LegalPageContent
  return source?.sections ? source : props.content
})

const article = ref<HTMLElement | null>(null)
const activeSectionId = ref(localizedContent.value.sections[0]?.id ?? '')
let sectionObserver: IntersectionObserver | undefined
let animationFrameId: number | undefined

const sectionReadingOffset = 112

const setActiveSection = (sectionId: string) => {
  activeSectionId.value = sectionId
}

const updateActiveSectionFromHash = () => {
  const sectionId = window.location.hash.slice(1)

  if (localizedContent.value.sections.some((section) => section.id === sectionId)) {
    setActiveSection(sectionId)
  }

  scheduleActiveSectionUpdate()
}

const updateActiveSectionFromScrollPosition = () => {
  if (!article.value) return

  const sections = [...article.value.querySelectorAll<HTMLElement>('section[id]')]
  if (!sections.length) return

  const scrollPosition = window.scrollY + sectionReadingOffset
  const isAtPageBottom =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const currentSection = isAtPageBottom
    ? sections[sections.length - 1]
    : [...sections]
        .reverse()
        .find((section) => section.getBoundingClientRect().top + window.scrollY <= scrollPosition)

  setActiveSection(currentSection?.id ?? sections[0].id)
}

const scheduleActiveSectionUpdate = () => {
  if (animationFrameId !== undefined) return

  animationFrameId = window.requestAnimationFrame(() => {
    animationFrameId = undefined
    updateActiveSectionFromScrollPosition()
  })
}

const observeSections = () => {
  if (!article.value || typeof IntersectionObserver === 'undefined') return

  const sections = article.value.querySelectorAll<HTMLElement>('section[id]')

  sectionObserver = new IntersectionObserver(() => scheduleActiveSectionUpdate(), {
    // Keep the active section below the sticky header and focus on the upper part of the viewport.
    rootMargin: '-7rem 0px -65% 0px',
    threshold: 0,
  })

  sections.forEach((section) => sectionObserver?.observe(section))
}

onMounted(() => {
  document.title = `${localizedContent.value.title} — DONGMO Tech`
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  description?.setAttribute('content', localizedContent.value.description)

  updateActiveSectionFromHash()
  window.addEventListener('hashchange', updateActiveSectionFromHash)
  window.addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true })
  window.addEventListener('resize', scheduleActiveSectionUpdate)

  void nextTick(() => {
    updateActiveSectionFromScrollPosition()
    observeSections()
  })
})

onBeforeUnmount(() => {
  sectionObserver?.disconnect()
  window.removeEventListener('scroll', scheduleActiveSectionUpdate)
  window.removeEventListener('resize', scheduleActiveSectionUpdate)
  window.removeEventListener('hashchange', updateActiveSectionFromHash)

  if (animationFrameId !== undefined) {
    window.cancelAnimationFrame(animationFrameId)
  }
})
</script>

<template>
  <div class="bg-nior-night">
    <section class="border-b border-nior-border bg-nior-deep">
      <AppContainer>
        <header class="max-w-3xl py-12 tablet:py-16 laptop:py-20">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
            {{ localizedContent.eyebrow }}
          </p>
          <h1
            class="mt-4 text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
          >
            {{ localizedContent.title }}
          </h1>
          <p class="mt-4 max-w-2xl text-base leading-7 text-slate-300 tablet:text-lg">
            {{ localizedContent.description }}
          </p>
          <p class="mt-5 text-sm text-slate-400">
            {{ t('legal.lastUpdated') }} <time>{{ localizedContent.updatedAt }}</time>
          </p>
        </header>
      </AppContainer>
    </section>

    <AppContainer>
      <div
        class="grid items-start gap-12 py-12 tablet:py-16 laptop:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] laptop:gap-16 laptop:py-20"
      >
        <nav class="laptop:sticky laptop:top-28" aria-label="Sommaire de la page">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-nior-muted">
            {{ t('legal.tocTitle') }}
          </p>
          <ol class="mt-4 space-y-2 border-l border-nior-border pl-4 text-sm text-slate-400">
            <li v-for="section in localizedContent.sections" :key="section.id">
              <a
                :class="[
                  'leading-6 transition hover:text-nior-ink focus-visible:text-nior-ink focus-visible:outline-none focus-visible:underline',
                  activeSectionId === section.id &&
                    'font-medium text-nior-cyan underline decoration-nior-cyan decoration-2 underline-offset-4',
                ]"
                :href="`#${section.id}`"
                :aria-current="activeSectionId === section.id ? 'location' : undefined"
                @click="setActiveSection(section.id)"
              >
                {{ section.title.replace(/^\d+\.\s*/, '') }}
              </a>
            </li>
          </ol>
        </nav>

        <article
          ref="article"
          class="max-w-3xl space-y-12 text-base leading-8 text-nior-body tablet:space-y-14 tablet:text-lg"
        >
          <section
            v-for="section in localizedContent.sections"
            :id="section.id"
            :key="section.id"
            class="scroll-mt-28"
            :aria-labelledby="`${section.id}-title`"
          >
            <h2
              :id="`${section.id}-title`"
              class="font-heading text-2xl leading-tight text-nior-ink tablet:text-3xl"
            >
              {{ section.title }}
            </h2>

            <div
              v-if="section.definitions"
              class="mt-5 divide-y divide-white/10 border-y border-nior-border text-base"
            >
              <div
                v-for="definition in section.definitions"
                :key="definition.label"
                class="grid gap-1 py-3 tablet:grid-cols-[minmax(8rem,0.35fr)_minmax(0,1fr)] tablet:gap-6"
              >
                <dt class="text-sm font-semibold text-nior-ink">{{ definition.label }}</dt>
                <dd class="break-words text-slate-300">{{ definition.value }}</dd>
              </div>
            </div>

            <div class="mt-5 space-y-5">
              <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
              <ul v-if="section.bullets" class="list-disc space-y-3 pl-6 marker:text-nior-cyan">
                <li v-for="bullet in section.bullets" :key="bullet">{{ bullet }}</li>
              </ul>
              <p
                v-if="section.note"
                class="border-l-2 border-nior-cyan pl-4 text-base text-slate-300"
              >
                {{ section.note }}
              </p>
            </div>
          </section>
        </article>
      </div>
    </AppContainer>
  </div>
</template>
