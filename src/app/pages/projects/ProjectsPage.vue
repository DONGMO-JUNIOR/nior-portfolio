<script setup lang="ts">
import AppContainer from '@/shared/components/AppContainer.vue'
import ProjectCard from './ProjectCard.vue'
import { portfolioProjects } from './projectsData'
</script>

<template>
  <div>
    <section>
      <AppContainer>
        <header class="mx-auto max-w-5xl py-16 tablet:py-20 laptop:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">Projets</p>
          <h1 class="mt-5 max-w-4xl text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl">
            Des idées transformées en solutions web.
          </h1>
          <p class="mt-6 max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            Une sélection d’applications et de sites auxquels j’ai participé, dans des domaines et avec des besoins
            différents.
          </p>
        </header>
      </AppContainer>
    </section>

    <section aria-label="Projets réalisés" class="pb-16 tablet:pb-20 laptop:pb-28">
      <AppContainer>
        <div class="space-y-6 laptop:space-y-8">
          <ProjectCard v-for="project in portfolioProjects" :key="project.slug" :project="project" />
        </div>
      </AppContainer>
    </section>
  </div>
</template>
