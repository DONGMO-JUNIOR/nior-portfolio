<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from 'reka-ui'
import AppContainer from '@/shared/components/AppContainer.vue'

defineOptions({ name: 'HomeFaqSection' })

const { t } = useI18n()

const faqItems = [
  { id: 'projects', question: 'home.faq.items.projects.q', answer: 'home.faq.items.projects.a' },
  {
    id: 'collaboration',
    question: 'home.faq.items.collaboration.q',
    answer: 'home.faq.items.collaboration.a',
  },
  { id: 'remote', question: 'home.faq.items.remote.q', answer: 'home.faq.items.remote.a' },
  { id: 'cost', question: 'home.faq.items.cost.q', answer: 'home.faq.items.cost.a' },
  { id: 'timeline', question: 'home.faq.items.timeline.q', answer: 'home.faq.items.timeline.a' },
  {
    id: 'responsive',
    question: 'home.faq.items.responsive.q',
    answer: 'home.faq.items.responsive.a',
  },
  {
    id: 'afterLaunch',
    question: 'home.faq.items.afterLaunch.q',
    answer: 'home.faq.items.afterLaunch.a',
  },
  { id: 'start', question: 'home.faq.items.start.q', answer: 'home.faq.items.start.a' },
]
</script>

<template>
  <section class="border-t border-nior-border bg-nior-night">
    <AppContainer>
      <div class="grid gap-10 py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:py-24">
        <div class="space-y-4">
          <p class="text-xs uppercase tracking-[0.2em] text-nior-blue">
            {{ t('home.faq.eyebrow') }}
          </p>
          <h2 class="font-heading text-4xl leading-tight text-white tablet:text-5xl">
            {{ t('home.faq.title') }}
          </h2>
          <p class="leading-7 text-nior-body">{{ t('home.faq.description') }}</p>
        </div>

        <AccordionRoot type="single" collapsible class="space-y-3">
          <AccordionItem
            v-for="item in faqItems"
            :key="item.id"
            :value="item.id"
            class="rounded-card border border-nior-border bg-nior-card transition hover:border-nior-blue/40 data-[state=open]:border-nior-blue/50"
          >
            <AccordionHeader as="h3">
              <AccordionTrigger
                class="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-medium text-white transition hover:text-nior-cyan focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nior-cyan tablet:px-6 tablet:py-5 tablet:text-lg"
              >
                <span>{{ t(item.question) }}</span>
                <span
                  aria-hidden="true"
                  class="flex size-7 shrink-0 items-center justify-center rounded-full border border-nior-border text-lg leading-none text-nior-cyan transition group-data-[state=open]:border-nior-cyan/40 group-data-[state=open]:bg-nior-cyan/10"
                >
                  <span class="group-data-[state=open]:hidden">+</span>
                  <span class="hidden group-data-[state=open]:inline">−</span>
                </span>
              </AccordionTrigger>
            </AccordionHeader>

            <AccordionContent
              class="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
            >
              <p
                class="border-t border-nior-border/60 px-5 pb-5 pt-4 text-sm leading-7 text-nior-body tablet:px-6 tablet:text-base"
              >
                {{ t(item.answer) }}
              </p>
            </AccordionContent>
          </AccordionItem>
        </AccordionRoot>
      </div>
    </AppContainer>
  </section>
</template>
