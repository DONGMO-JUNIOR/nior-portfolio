<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'
import ServiceInfoCard from './ServiceInfoCard.vue'
import {
  developmentServices,
  learnerProfiles,
  learningDomains,
  learningFormats,
  learningSteps,
} from './servicesData'

const { t, tm } = useI18n()
const localizedDevelopmentServices = computed(
  () => tm('services.developmentServices') as typeof developmentServices,
)
const localizedLearnerProfiles = computed(
  () => tm('services.learnerProfiles') as typeof learnerProfiles,
)
const localizedLearningFormats = computed(
  () => tm('services.learningFormats') as typeof learningFormats,
)
const localizedLearningDomains = computed(
  () => tm('services.learningDomains') as typeof learningDomains,
)
const localizedLearningSteps = computed(() => tm('services.learningSteps') as typeof learningSteps)
</script>

<template>
  <div>
    <section>
      <AppContainer>
        <header class="mx-auto max-w-5xl py-16 tablet:py-20 laptop:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
            {{ t('services.eyebrow') }}
          </p>
          <h1
            class="mt-5 max-w-4xl text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl"
          >
            {{ t('services.title') }}
          </h1>
          <p class="mt-6 max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            {{ t('services.intro') }}
          </p>
          <nav class="mt-8 flex flex-wrap gap-3" :aria-label="t('services.quickNavAria')">
            <Button href="#web-services" size="sm" variant="primary">{{
              t('services.quickNavWeb')
            }}</Button>
            <Button href="#learning" size="sm" variant="outline">{{
              t('services.quickNavLearning')
            }}</Button>
          </nav>
        </header>
      </AppContainer>
    </section>

    <section
      id="web-services"
      class="scroll-mt-24 border-y border-nior-border bg-nior-deep"
      aria-labelledby="web-services-title"
    >
      <AppContainer>
        <div class="py-16 tablet:py-20 laptop:py-24">
          <header class="max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
              {{ t('services.web.eyebrow') }}
            </p>
            <h2
              id="web-services-title"
              class="mt-4 font-heading text-4xl text-nior-ink tablet:text-5xl"
            >
              {{ t('services.web.title') }}
            </h2>
            <p class="mt-5 leading-7 text-nior-body">
              {{ t('services.web.subtitle') }}
            </p>
          </header>

          <div class="mt-9 grid gap-5 tablet:grid-cols-2 tablet:gap-6 laptop:mt-12">
            <ServiceInfoCard
              v-for="service in localizedDevelopmentServices"
              :key="service.title"
              :card="service"
            />
          </div>
        </div>
      </AppContainer>
    </section>

    <section id="learning" class="scroll-mt-24" aria-labelledby="learning-title">
      <AppContainer>
        <div class="py-16 tablet:py-20 laptop:py-24">
          <header class="max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
              {{ t('services.learning.eyebrow') }}
            </p>
            <h2
              id="learning-title"
              class="mt-4 font-heading text-4xl text-nior-ink tablet:text-5xl"
            >
              {{ t('services.learning.title') }}
            </h2>
            <p class="mt-5 leading-7 text-nior-body">
              {{ t('services.learning.subtitle') }}
            </p>
          </header>

          <ul
            class="mt-8 grid gap-4 tablet:grid-cols-2"
            :aria-label="t('services.learning.profilesAria')"
          >
            <li
              v-for="profile in localizedLearnerProfiles"
              :key="profile"
              class="rounded-xl border border-nior-border bg-nior-card px-5 py-4 text-sm text-nior-body"
            >
              {{ profile }}
            </li>
          </ul>

          <ul class="mt-8 flex flex-wrap gap-3" :aria-label="t('services.learning.formatsAria')">
            <li
              v-for="format in localizedLearningFormats"
              :key="format"
              class="rounded-full border border-nior-cyan/40 px-4 py-2 text-sm font-medium text-nior-ink"
            >
              {{ format }}
            </li>
          </ul>

          <h3 class="mt-12 font-heading text-2xl text-nior-ink tablet:mt-16 tablet:text-3xl">
            {{ t('services.learning.domainsTitle') }}
          </h3>
          <div class="mt-6 grid gap-5 tablet:grid-cols-2 tablet:gap-6">
            <ServiceInfoCard
              v-for="domain in localizedLearningDomains"
              :key="domain.title"
              :card="domain"
              heading-tag="h4"
            />
          </div>

          <section
            class="mt-16 border-t border-nior-border pt-10 tablet:mt-20 tablet:pt-14"
            aria-labelledby="learning-method-title"
          >
            <div class="grid gap-8 laptop:grid-cols-[0.7fr_1.3fr] laptop:gap-16">
              <header>
                <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
                  {{ t('services.learning.methodEyebrow') }}
                </p>
                <h3
                  id="learning-method-title"
                  class="mt-4 font-heading text-3xl text-nior-ink tablet:text-4xl"
                >
                  {{ t('services.learning.methodTitle') }}
                </h3>
              </header>
              <ol class="grid gap-3 tablet:grid-cols-2">
                <li
                  v-for="(step, index) in localizedLearningSteps"
                  :key="step"
                  class="flex gap-4 rounded-xl border border-nior-border bg-nior-card p-5"
                >
                  <span class="font-heading text-xl text-nior-cyan" aria-hidden="true">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <span class="text-sm leading-6 text-nior-body">{{ step }}</span>
                </li>
              </ol>
            </div>
          </section>
        </div>
      </AppContainer>
    </section>

    <section
      class="border-t border-nior-border bg-nior-deep py-16 tablet:py-20 laptop:py-24"
      :aria-label="t('services.ctaAria')"
    >
      <AppContainer>
        <div class="grid gap-5 tablet:grid-cols-2 tablet:gap-6">
          <article
            class="flex h-full flex-col rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-8"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-nior-cyan">
              {{ t('services.ctaProject.eyebrow') }}
            </p>
            <h2 class="mt-3 font-heading text-2xl text-nior-ink tablet:text-3xl">
              {{ t('services.ctaProject.title') }}
            </h2>
            <p class="mt-4 flex-1 text-sm leading-7 text-nior-body">
              {{ t('services.ctaProject.description') }}
            </p>
            <div class="mt-6">
              <Button to="/contact?reason=project" size="md" variant="primary">{{
                t('services.ctaProject.button')
              }}</Button>
            </div>
          </article>

          <article
            class="flex h-full flex-col rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-8"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-nior-cyan">
              {{ t('services.ctaLearning.eyebrow') }}
            </p>
            <h2 class="mt-3 font-heading text-2xl text-nior-ink tablet:text-3xl">
              {{ t('services.ctaLearning.title') }}
            </h2>
            <p class="mt-4 flex-1 text-sm leading-7 text-nior-body">
              {{ t('services.ctaLearning.description') }}
            </p>
            <div class="mt-6">
              <Button to="/contact?reason=learning" size="md" variant="outline">{{
                t('services.ctaLearning.button')
              }}</Button>
            </div>
          </article>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
