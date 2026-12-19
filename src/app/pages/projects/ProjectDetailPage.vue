<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import AppContainer from '@/shared/components/AppContainer.vue'
import { BaseImage, Button } from '@/shared/components/ui'
import ProjectSidebar from './ProjectSidebar.vue'
import ProjectTabs from './ProjectTabs.vue'
import { getProjectBySlug, portfolioProjects } from './projectsData'

const route = useRoute()

const slug = computed(() => String(route.params.slug))
const project = computed(() => getProjectBySlug(slug.value))

const index = computed(() => portfolioProjects.findIndex((item) => item.slug === slug.value))
const previousProject = computed(() => portfolioProjects[index.value - 1])
const nextProject = computed(() => portfolioProjects[index.value + 1])

watchEffect(() => {
  if (project.value) document.title = `${project.value.name} — DONGMO Junior`
})
</script>

<template>
  <section v-if="project">
    <AppContainer>
      <article class="mx-auto max-w-6xl py-12 tablet:py-16 laptop:py-20">
        <Button to="/projets" variant="ghost" size="sm">
          <span aria-hidden="true">←</span> Tous les projets
        </Button>

        <div class="mt-6 grid items-center gap-8 laptop:grid-cols-[1fr_1.1fr] laptop:gap-14">
          <header>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">{{ project.category }}</p>
            <h1 class="mt-3 text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl">
              {{ project.name }}
            </h1>
            <p class="mt-4 text-base leading-7 text-nior-body tablet:text-lg">{{ project.summary }}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <Button :href="project.url" target="_blank" size="md" variant="primary">
                Voir en ligne <span aria-hidden="true">↗</span>
              </Button>
              <Button to="/contact?reason=project" size="md" variant="outline">Un projet similaire ?</Button>
            </div>
          </header>

          <figure class="relative aspect-[16/10] overflow-hidden rounded-2xl border border-nior-border bg-nior-deep">
            <BaseImage :src="project.image.src" :alt="project.image.alt" class="size-full" />
            <figcaption
              v-if="project.image.placeholder"
              class="absolute bottom-3 left-3 rounded-full border border-nior-ink/20 bg-nior-night/85 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-nior-ink backdrop-blur"
            >
              Visuel temporaire
            </figcaption>
          </figure>
        </div>

        <div class="mt-12 grid items-start gap-8 laptop:grid-cols-[16rem_minmax(0,1fr)] laptop:gap-12">
          <ProjectSidebar :project="project" />
          <ProjectTabs :project="project" />
        </div>

        <nav
          v-if="previousProject || nextProject"
          class="mt-14 grid gap-4 border-t border-nior-border pt-8 tablet:grid-cols-2"
          aria-label="Autres projets"
        >
          <RouterLink
            v-if="previousProject"
            :to="`/projets/${previousProject.slug}`"
            class="rounded-2xl border border-nior-border p-5 transition hover:border-nior-cyan"
          >
            <span class="text-xs uppercase tracking-[0.16em] text-nior-muted">Projet précédent</span>
            <span class="mt-1 block font-heading text-xl text-nior-ink">{{ previousProject.name }}</span>
          </RouterLink>
          <RouterLink
            v-if="nextProject"
            :to="`/projets/${nextProject.slug}`"
            class="rounded-2xl border border-nior-border p-5 transition hover:border-nior-cyan tablet:col-start-2 tablet:text-right"
          >
            <span class="text-xs uppercase tracking-[0.16em] text-nior-muted">Projet suivant</span>
            <span class="mt-1 block font-heading text-xl text-nior-ink">{{ nextProject.name }}</span>
          </RouterLink>
        </nav>
      </article>
    </AppContainer>
  </section>

  <section v-else>
    <AppContainer>
      <div class="mx-auto max-w-3xl py-24 text-center">
        <h1 class="font-heading text-4xl text-nior-ink">Projet introuvable</h1>
        <p class="mt-4 text-nior-body">Ce projet n’existe pas ou a été déplacé.</p>
        <div class="mt-8">
          <Button to="/projets" variant="primary">Retour aux projets</Button>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
