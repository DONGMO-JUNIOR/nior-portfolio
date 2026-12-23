<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'
import SkillCategoryCard from './SkillCategoryCard.vue'
import { frontendHighlights, frontendTechnologies, skillCategories } from './skillsData'

const { t } = useI18n()
const localizedCategories = computed(() =>
  skillCategories.map((category) => ({
    ...category,
    title: t(`skills.categories.${category.id}.title`),
    description: t(`skills.categories.${category.id}.description`),
    technologies: category.technologies.map((technology) => {
      const detailKey = technology.name
        .toLowerCase()
        .replace('visual studio code', 'vscode')
        .replace('fetch api', 'fetch')
        .replace('hey api', 'heyApi')
      return {
        ...technology,
        detail: technology.detail
          ? t(`skills.categories.${category.id}.details.${detailKey}`)
          : undefined,
      }
    }),
  })),
)
</script>

<template>
  <div>
    <section>
      <AppContainer>
        <header class="mx-auto max-w-5xl py-16 tablet:py-20 laptop:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
            {{ t('skills.eyebrow') }}
          </p>
          <h1
            class="mt-5 max-w-4xl text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl"
          >
            {{ t('skills.title') }}
          </h1>
          <p class="mt-7 max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            {{ t('skills.intro') }}
          </p>
        </header>
      </AppContainer>
    </section>

    <section class="border-y border-nior-border bg-nior-deep" aria-labelledby="frontend-title">
      <AppContainer>
        <div
          class="grid gap-10 py-16 tablet:py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:items-center laptop:gap-16 laptop:py-24"
        >
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
              {{ t('skills.frontend.eyebrow') }}
            </p>
            <h2
              id="frontend-title"
              class="mt-4 font-heading text-4xl text-nior-ink tablet:text-5xl"
            >
              {{ t('skills.frontend.title') }}
            </h2>
            <p class="mt-5 leading-7 text-nior-body">
              {{ t('skills.frontend.description') }}
            </p>
          </div>

          <div>
            <ul
              class="grid gap-3 tablet:grid-cols-3"
              :aria-label="t('skills.frontend.highlightsAria')"
            >
              <li
                v-for="technology in frontendHighlights"
                :key="technology"
                class="flex min-h-28 items-center rounded-2xl border border-nior-cyan/30 bg-nior-card p-5 font-heading text-2xl text-nior-ink tablet:min-h-36 tablet:text-3xl"
              >
                {{ technology }}
              </li>
            </ul>

            <div class="mt-6">
              <h3 class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">
                {{ t('skills.frontend.otherTitle') }}
              </h3>
              <ul class="mt-3 flex flex-wrap gap-2" :aria-label="t('skills.frontend.otherAria')">
                <li
                  v-for="technology in frontendTechnologies"
                  :key="technology"
                  class="rounded-full border border-nior-ink/20 px-3 py-1.5 text-xs font-medium text-nior-body"
                >
                  {{ technology }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>

    <section :aria-label="t('skills.otherAria')">
      <AppContainer>
        <div class="grid gap-5 py-16 tablet:grid-cols-2 tablet:gap-6 laptop:py-24">
          <SkillCategoryCard
            v-for="category in localizedCategories"
            :key="category.id"
            :category="category"
          />
        </div>
      </AppContainer>
    </section>

    <section class="border-y border-nior-border bg-nior-deep" aria-labelledby="learning-title">
      <AppContainer>
        <div
          class="grid gap-6 py-16 tablet:py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:items-start laptop:gap-16 laptop:py-24"
        >
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
              {{ t('skills.learning.eyebrow') }}
            </p>
            <h2
              id="learning-title"
              class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
            >
              {{ t('skills.learning.title') }}
            </h2>
          </div>
          <p class="max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            {{ t('skills.learning.description') }}
          </p>
        </div>
      </AppContainer>
    </section>

    <section class="py-16 tablet:py-20 laptop:py-24" aria-labelledby="skills-cta-title">
      <AppContainer>
        <div
          class="flex flex-col gap-7 rounded-3xl border border-nior-border bg-nior-card p-6 tablet:p-10 laptop:flex-row laptop:items-center laptop:justify-between laptop:p-12"
        >
          <div class="max-w-2xl">
            <h2 id="skills-cta-title" class="font-heading text-3xl text-nior-ink tablet:text-4xl">
              {{ t('skills.cta.title') }}
            </h2>
            <p class="mt-4 leading-7 text-nior-body">
              {{ t('skills.cta.description') }}
            </p>
          </div>
          <div class="flex shrink-0 flex-wrap gap-3">
            <Button to="/projets" size="lg" variant="primary"
              >{{ t('skills.cta.viewProjects') }} <span aria-hidden="true">→</span></Button
            >
            <Button to="/contact" size="lg" variant="outline">{{
              t('skills.cta.contactMe')
            }}</Button>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
