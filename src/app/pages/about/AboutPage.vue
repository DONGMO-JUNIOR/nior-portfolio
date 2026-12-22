<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'

const { t } = useI18n()
const highlights = ['origin', 'education', 'location', 'progress']
</script>

<template>
  <section>
    <AppContainer>
      <article class="mx-auto max-w-4xl py-16 tablet:py-24 laptop:py-28">
        <header class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
            {{ t('about.eyebrow') }}
          </p>
          <h1
            class="mt-4 text-balance font-heading text-4xl leading-[1.05] text-nior-ink tablet:text-5xl laptop:text-6xl"
          >
            {{ t('about.title') }}
          </h1>
        </header>

        <div
          class="mt-10 max-w-prose space-y-7 text-base leading-8 text-nior-body tablet:mt-12 tablet:text-lg"
        >
          <p>
            {{ t('about.p1Before') }}
            <strong class="font-semibold text-nior-ink">DONGMO Junior</strong
            >{{ t('about.p1After') }}
          </p>

          <p>
            {{ t('about.p2') }}
          </p>

          <div class="my-10 border-l-2 border-nior-cyan pl-5 tablet:my-12 tablet:pl-8">
            <p
              class="text-balance font-heading text-2xl italic leading-snug text-nior-ink tablet:text-3xl"
            >
              {{ t('about.quoteTitle') }}
            </p>
            <p class="mt-5 text-base leading-8 text-nior-muted tablet:text-lg">
              {{ t('about.quoteText') }}
            </p>
          </div>

          <p>
            {{ t('about.p3Before') }} <strong class="font-semibold text-nior-ink">Douala</strong
            >{{ t('about.p3After') }}
          </p>

          <p>
            {{ t('about.p4') }}
          </p>

          <p>
            {{ t('about.p5') }}
          </p>

          <p class="font-semibold text-nior-ink">
            {{ t('about.p6Prefix') }} <span class="text-nior-cyan">{{ t('about.p6Motif') }}</span>
          </p>
        </div>

        <section class="mt-14 tablet:mt-16" aria-labelledby="about-highlights-title">
          <h2
            id="about-highlights-title"
            class="font-heading text-2xl text-nior-ink tablet:text-3xl"
          >
            {{ t('about.highlightsTitle') }}
          </h2>
          <dl class="mt-6 grid gap-4 tablet:grid-cols-2 tablet:gap-6">
            <div
              v-for="item in highlights"
              :key="item"
              class="rounded-card border border-nior-border bg-nior-card p-5 tablet:p-6"
            >
              <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">
                {{ t(`about.highlights.${item}.label`) }}
              </dt>
              <dd class="mt-2 font-heading text-lg leading-snug text-nior-ink tablet:text-xl">
                {{ t(`about.highlights.${item}.value`) }}
              </dd>
            </div>
          </dl>
        </section>

        <div class="mt-10 flex flex-wrap gap-3 tablet:mt-12 tablet:gap-4">
          <Button to="/nior" size="lg"
            >{{ t('about.discoverNior') }} <span aria-hidden="true">→</span></Button
          >
          <Button to="/contact" variant="outline" size="lg">{{ t('about.contactMe') }}</Button>
        </div>
      </article>
    </AppContainer>
  </section>
</template>
