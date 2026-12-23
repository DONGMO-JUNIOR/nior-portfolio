<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import AppContainer from '../../../shared/components/AppContainer.vue'
import { BaseImage, Button } from '@/shared/components/ui'

const { t } = useI18n()

const stack = [
  { label: 'home.stack.frontend.label', value: 'home.stack.frontend.value' },
  { label: 'home.stack.wordpress.label', value: 'home.stack.wordpress.value' },
  { label: 'home.stack.devops.label', value: 'home.stack.devops.value' },
]

const steps = [
  {
    number: '01',
    title: 'home.approach.steps.think.title',
    text: 'home.approach.steps.think.text',
  },
  {
    number: '02',
    title: 'home.approach.steps.build.title',
    text: 'home.approach.steps.build.text',
  },
  {
    number: '03',
    title: 'home.approach.steps.deliver.title',
    text: 'home.approach.steps.deliver.text',
  },
]
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="bg-[radial-gradient(ellipse_at_top_left,#12304f_0%,#0a1020_60%)]">
      <AppContainer>
        <div
          class="grid gap-14 py-20 laptop:grid-cols-[1.1fr_0.9fr] laptop:items-center laptop:py-28"
        >
          <div class="space-y-8">
            <h1 class="font-heading text-5xl leading-[1.05] text-white tablet:text-7xl">
              {{ t('home.hero.titleStart') }}
              <em class="block text-nior-blue">{{ t('home.hero.titleHighlight') }}</em>
            </h1>

            <p class="max-w-xl text-lg leading-8 text-nior-body">
              {{ t('home.hero.introBefore') }}
              <strong class="font-medium text-white">DONGMO Junior</strong
              >{{ t('home.hero.introAfter') }}
            </p>

            <div class="flex flex-wrap gap-3">
              <Button to="/contact" variant="primary" size="lg">
                {{ t('home.hero.startProject') }} <span aria-hidden="true">→</span>
              </Button>
              <Button to="/a-propos" variant="outline" size="lg">
                {{ t('home.hero.myJourney') }}
              </Button>
            </div>

            <dl class="grid grid-cols-3 gap-6 pt-4">
              <div v-for="s in stack" :key="s.label">
                <dt class="text-[0.65rem] uppercase tracking-[0.2em] text-nior-muted">
                  {{ t(s.label) }}
                </dt>
                <dd class="mt-1 font-heading text-lg text-white">{{ t(s.value) }}</dd>
              </div>
            </dl>
          </div>

          <div class="relative mx-auto w-full max-w-md laptop:max-w-none">
            <BaseImage
              src="Junior.png"
              :alt="t('home.hero.imageAlt')"
              class="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl shadow-black/40"
            />
            <div
              class="absolute -bottom-4 left-2 rounded-2xl border border-nior-border bg-nior-card/95 p-4 backdrop-blur tablet:-bottom-6 tablet:-left-6"
            >
              <p class="text-[0.65rem] uppercase tracking-[0.2em] text-slate-400">
                {{ t('home.hero.signatureLabel') }}
              </p>
              <p class="mt-2 font-heading text-lg leading-snug text-white">
                {{ t('home.hero.signatureLine1') }}<br />{{ t('home.hero.signatureLine2') }}
              </p>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- MANIFESTE -->
    <section class="border-y border-nior-border bg-nior-night">
      <AppContainer>
        <div
          class="flex flex-col gap-4 py-10 tablet:flex-row tablet:items-center tablet:justify-between"
        >
          <p class="font-heading text-xl italic text-white tablet:text-2xl">
            {{ t('home.manifesto.quote') }}
          </p>
          <p class="shrink-0 text-xs uppercase tracking-[0.2em] text-nior-muted">
            {{ t('home.manifesto.author') }}
          </p>
        </div>
      </AppContainer>
    </section>

    <!-- APPROCHE -->
    <section class="bg-nior-night">
      <AppContainer>
        <div class="grid gap-10 py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:py-28">
          <div class="space-y-5">
            <p class="text-xs uppercase tracking-[0.2em] text-nior-blue">
              {{ t('home.approach.eyebrow') }}
            </p>
            <h2 class="font-heading text-4xl leading-tight text-white tablet:text-5xl">
              {{ t('home.approach.title') }}
            </h2>
            <p class="leading-7 text-nior-body">{{ t('home.approach.description') }}</p>
          </div>

          <div class="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-3">
            <article
              v-for="step in steps"
              :key="step.number"
              class="rounded-card border border-nior-border bg-nior-card p-6"
            >
              <p class="text-xs tracking-[0.2em] text-nior-blue">{{ step.number }}</p>
              <h3 class="mt-4 font-heading text-2xl text-white">{{ t(step.title) }}</h3>
              <p class="mt-3 text-sm leading-6 text-nior-body">{{ t(step.text) }}</p>
            </article>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- CTA -->
    <section class="bg-nior-night pb-20 laptop:pb-28">
      <AppContainer>
        <div
          class="flex flex-col gap-8 rounded-3xl bg-gradient-to-br from-sky-600 via-sky-500 to-sky-300 p-8 tablet:p-10 laptop:flex-row laptop:items-center laptop:justify-between laptop:p-14"
        >
          <div class="max-w-md space-y-3">
            <h2 class="font-heading text-4xl leading-tight text-nior-night tablet:text-5xl">
              {{ t('home.cta.title') }}
            </h2>
            <p class="text-nior-night/70">{{ t('home.cta.subtitle') }}</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <RouterLink
              to="/contact"
              class="rounded-full bg-nior-night px-6 py-3 text-sm font-heading font-semibold text-white transition hover:bg-black"
              >{{ t('home.cta.contactMe') }}</RouterLink
            >
            <RouterLink
              to="/services"
              class="rounded-full border border-nior-night/30 px-6 py-3 text-sm font-heading font-medium text-nior-night transition hover:bg-white/20"
              >{{ t('home.cta.viewServices') }}</RouterLink
            >
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
