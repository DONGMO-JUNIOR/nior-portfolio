<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppContainer from '@/shared/components/AppContainer.vue'
import ProjectCard from './ProjectCard.vue'
import { localizeProject, portfolioProjects } from './projectsData'

const { t, tm } = useI18n()
const localizedProjects = computed(() =>
  portfolioProjects.map((project) => localizeProject(project, (key) => tm(key))),
)
</script>

<template>
  <div>
    <section>
      <AppContainer>
        <header class="mx-auto max-w-5xl py-16 tablet:py-20 laptop:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
            {{ t('projects.eyebrow') }}
          </p>
          <h1
            class="mt-5 max-w-4xl text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl"
          >
            {{ t('projects.title') }}
          </h1>
          <p class="mt-6 max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            {{ t('projects.intro') }}
          </p>
        </header>
      </AppContainer>
    </section>

    <section :aria-label="t('projects.listAria')" class="pb-16 tablet:pb-20 laptop:pb-28">
      <AppContainer>
        <div class="space-y-6 laptop:space-y-8">
          <ProjectCard
            v-for="project in localizedProjects"
            :key="project.slug"
            :project="project"
          />
        </div>
      </AppContainer>
    </section>
  </div>
</template>
