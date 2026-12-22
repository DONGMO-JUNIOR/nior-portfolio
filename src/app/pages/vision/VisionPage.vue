<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'
import VisionPrincipCard from './VisionPrincipCard.vue'

interface Principle {
  number: string
  title: string
  description: string
}

const { t } = useI18n()
const principles: Principle[] = [
  {
    number: '01',
    title: 'vision.principles.items.think.title',
    description: 'vision.principles.items.think.description',
  },
  {
    number: '02',
    title: 'vision.principles.items.build.title',
    description: 'vision.principles.items.build.description',
  },
  {
    number: '03',
    title: 'vision.principles.items.deliver.title',
    description: 'vision.principles.items.deliver.description',
  },
]
</script>

<template>
  <div>
    <section
      class="relative overflow-hidden border-b border-nior-border bg-[radial-gradient(ellipse_at_top_left,#12304f_0%,#0a1020_60%)]"
    >
      <AppContainer>
        <div
          class="grid gap-12 py-16 tablet:py-20 laptop:grid-cols-[1.2fr_0.8fr] laptop:items-end laptop:py-28"
        >
          <div class="max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
              {{ t('vision.hero.eyebrow') }}
            </p>
            <h1
              class="mt-5 text-balance font-heading text-5xl leading-[1.02] text-nior-ink tablet:text-6xl laptop:text-7xl"
            >
              {{ t('vision.hero.titleLine1') }}
              <span class="block italic text-nior-cyan">{{ t('vision.hero.titleLine2') }}</span>
            </h1>
            <p class="mt-7 max-w-2xl text-lg leading-8 text-nior-body">
              {{ t('vision.hero.p1') }}
            </p>
            <p class="mt-4 max-w-2xl leading-7 text-nior-muted">
              {{ t('vision.hero.p2') }}
            </p>
          </div>

          <aside
            class="rounded-2xl border border-nior-border bg-nior-card/80 p-6 tablet:p-8"
            aria-labelledby="nior-motto-title"
          >
            <p
              id="nior-motto-title"
              class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan"
            >
              {{ t('vision.motto.label') }}
            </p>
            <p class="mt-5 font-heading text-3xl leading-tight text-nior-ink tablet:text-4xl">
              {{ t('vision.motto.line1') }}<br />{{ t('vision.motto.line2') }}
            </p>
            <p class="mt-5 text-sm leading-7 text-nior-muted">
              {{ t('vision.motto.description') }}
            </p>
          </aside>
        </div>
      </AppContainer>
    </section>

    <section aria-labelledby="nior-manifesto-title">
      <AppContainer>
        <div
          class="grid gap-10 py-16 tablet:py-20 laptop:grid-cols-[0.75fr_1.25fr] laptop:gap-16 laptop:py-28"
        >
          <header>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
              {{ t('vision.manifesto.eyebrow') }}
            </p>
            <h2
              id="nior-manifesto-title"
              class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
            >
              {{ t('vision.manifesto.title') }}
            </h2>
          </header>

          <div class="max-w-3xl space-y-6 text-base leading-8 text-nior-body tablet:text-lg">
            <p>
              {{ t('vision.manifesto.p1') }}
            </p>
            <p>
              {{ t('vision.manifesto.p2') }}
            </p>
            <p>
              {{ t('vision.manifesto.p3') }}
            </p>
            <p>
              {{ t('vision.manifesto.p4') }}
            </p>

            <div class="border-l-2 border-nior-cyan py-1 pl-5 tablet:pl-8">
              <p
                class="text-balance font-heading text-2xl italic leading-snug text-nior-ink tablet:text-3xl"
              >
                {{ t('vision.manifesto.quote') }}
              </p>
              <p class="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-nior-muted">
                {{ t('vision.manifesto.quoteSource') }}
              </p>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>

    <section
      class="border-y border-nior-border bg-nior-deep"
      aria-labelledby="nior-principles-title"
    >
      <AppContainer>
        <div class="py-16 tablet:py-20 laptop:py-28">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
              {{ t('vision.principles.eyebrow') }}
            </p>
            <h2
              id="nior-principles-title"
              class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
            >
              {{ t('vision.principles.title') }}
            </h2>
            <p class="mt-5 leading-7 text-nior-muted">
              {{ t('vision.principles.subtitle') }}
            </p>
          </div>

          <div
            class="mt-9 grid gap-4 tablet:grid-cols-2 laptop:mt-12 laptop:grid-cols-3 laptop:gap-6"
          >
            <VisionPrincipCard
              v-for="principle in principles"
              :key="principle.number"
              :number="principle.number"
              :title="t(principle.title)"
              :description="t(principle.description)"
            />
          </div>
        </div>
      </AppContainer>
    </section>

    <section aria-labelledby="nior-vision-title">
      <AppContainer>
        <div
          class="grid gap-8 py-16 tablet:py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:gap-16 laptop:py-28"
        >
          <header>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
              {{ t('vision.vision.eyebrow') }}
            </p>
            <h2
              id="nior-vision-title"
              class="mt-4 max-w-md font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
            >
              {{ t('vision.vision.title') }}
            </h2>
          </header>

          <div class="max-w-3xl space-y-6 text-base leading-8 text-nior-body tablet:text-lg">
            <p>
              {{ t('vision.vision.p1') }}
            </p>
            <p>
              {{ t('vision.vision.p2') }}
            </p>
            <p>
              {{ t('vision.vision.p3') }}
            </p>
            <p
              class="border-l-2 border-nior-cyan pl-5 text-sm leading-7 text-nior-muted tablet:pl-6"
            >
              {{ t('vision.vision.note') }}
            </p>
          </div>
        </div>
      </AppContainer>
    </section>

    <section aria-labelledby="nior-legacy-title">
      <AppContainer>
        <div class="max-w-3xl pb-16 tablet:pb-20 laptop:pb-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
            {{ t('vision.legacy.eyebrow') }}
          </p>
          <h2
            id="nior-legacy-title"
            class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
          >
            {{ t('vision.legacy.title') }}
          </h2>

          <p
            class="mt-8 text-balance font-heading text-2xl italic leading-snug text-nior-ink tablet:text-3xl"
          >
            {{ t('vision.legacy.quote') }}
          </p>

          <div class="mt-8 max-w-prose space-y-6 text-base leading-8 text-nior-body tablet:text-lg">
            <p>
              {{ t('vision.legacy.p1') }}
            </p>
            <p>
              {{ t('vision.legacy.p2') }}
            </p>
          </div>
        </div>
      </AppContainer>
    </section>

    <section class="pb-16 tablet:pb-20 laptop:pb-28" aria-labelledby="nior-signature-title">
      <AppContainer>
        <div
          class="rounded-3xl border border-nior-border bg-[radial-gradient(ellipse_at_top_left,#12304f_0%,#111a2e_65%)] p-6 tablet:p-10 laptop:p-14"
        >
          <div class="grid gap-8 laptop:grid-cols-[1fr_auto] laptop:items-end">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
                {{ t('vision.signature.label') }}
              </p>
              <h2
                id="nior-signature-title"
                class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl"
              >
                {{ t('vision.signature.line1') }}<br />
                <span class="italic text-nior-cyan">{{ t('vision.signature.line2') }}</span>
              </h2>
              <p class="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-nior-muted">
                {{ t('vision.signature.methodLabel') }}
              </p>
              <p class="mt-2 font-heading text-xl text-nior-ink tablet:text-2xl">
                {{ t('vision.signature.methodValue') }}
              </p>
            </div>

            <div class="flex flex-wrap gap-3 laptop:justify-end">
              <Button to="/services" size="lg" variant="primary"
                >{{ t('vision.signature.discoverServices') }}
                <span aria-hidden="true">→</span></Button
              >
              <Button to="/contact" size="lg" variant="outline">{{
                t('vision.signature.contactMe')
              }}</Button>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
