<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import AppContainer from '@/shared/components/AppContainer.vue'
import { BaseImage, Button } from '@/shared/components/ui'
import ProjectSidebar from './ProjectSidebar.vue'
import ProjectTabs from './ProjectTabs.vue'
import { getProjectBySlug, localizeProject, portfolioProjects } from './projectsData'

const route = useRoute()
const { t, tm } = useI18n()

const slug = computed(() => String(route.params.slug))
const project = computed(() => {
  const source = getProjectBySlug(slug.value)
  return source ? localizeProject(source, (key) => tm(key)) : undefined
})

const index = computed(() => portfolioProjects.findIndex((item) => item.slug === slug.value))
const previousProject = computed(() => portfolioProjects[index.value - 1])
const nextProject = computed(() => portfolioProjects[index.value + 1])

watchEffect(() => {
  if (project.value)
    document.title = t('meta.routes.projectDetail.titleWithName', { name: project.value.name })
})
</script>

<template>
  <section v-if="project">
    <AppContainer>
      <article class="mx-auto max-w-6xl py-12 tablet:py-16 laptop:py-20">
        <Button to="/projets" variant="ghost" size="sm">
          <span aria-hidden="true">←</span> {{ t('projects.detail.backToProjects') }}
        </Button>

        <div class="mt-6 grid items-center gap-8 laptop:grid-cols-[1fr_1.1fr] laptop:gap-14">
          <header>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">
              {{ project.category }}
            </p>
            <h1
              class="mt-3 text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl"
            >
              {{ project.name }}
            </h1>
            <p
              v-if="project.summary"
              class="mt-4 text-base leading-7 text-nior-body tablet:text-lg"
            >
              {{ project.summary }}
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              <Button :href="project.url" target="_blank" size="md" variant="primary">
                {{ t('projects.detail.viewLive') }} <span aria-hidden="true">↗</span>
              </Button>
              <Button to="/contact?reason=project" size="md" variant="outline">{{
                t('projects.detail.similarProject')
              }}</Button>
            </div>
          </header>

          <figure
            class="relative aspect-[16/10] overflow-hidden rounded-2xl border border-nior-border bg-nior-deep"
          >
            <BaseImage :src="project.image.src" :alt="project.image.alt" class="size-full" />
            <figcaption
              v-if="project.image.placeholder"
              class="absolute bottom-3 left-3 rounded-full border border-nior-ink/20 bg-nior-night/85 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-nior-ink backdrop-blur"
            >
              {{ t('projects.card.placeholderBadge') }}
            </figcaption>
          </figure>
        </div>

        <div
          class="mt-12 grid items-start gap-8 laptop:grid-cols-[16rem_minmax(0,1fr)] laptop:gap-12"
        >
          <ProjectSidebar :project="project" />
          <ProjectTabs :project="project" />
        </div>

        <nav
          v-if="previousProject || nextProject"
          class="mt-14 grid gap-4 border-t border-nior-border pt-8 tablet:grid-cols-2"
          :aria-label="t('projects.detail.otherProjectsAria')"
        >
          <RouterLink
            v-if="previousProject"
            :to="`/projets/${previousProject.slug}`"
            class="rounded-2xl border border-nior-border p-5 transition hover:border-nior-cyan"
          >
            <span class="text-xs uppercase tracking-[0.16em] text-nior-muted">{{
              t('projects.detail.previousProject')
            }}</span>
            <span class="mt-1 block font-heading text-xl text-nior-ink">{{
              previousProject.name
            }}</span>
          </RouterLink>
          <RouterLink
            v-if="nextProject"
            :to="`/projets/${nextProject.slug}`"
            class="rounded-2xl border border-nior-border p-5 transition hover:border-nior-cyan tablet:col-start-2 tablet:text-right"
          >
            <span class="text-xs uppercase tracking-[0.16em] text-nior-muted">{{
              t('projects.detail.nextProject')
            }}</span>
            <span class="mt-1 block font-heading text-xl text-nior-ink">{{
              nextProject.name
            }}</span>
          </RouterLink>
        </nav>
      </article>
    </AppContainer>
  </section>

  <section v-else>
    <AppContainer>
      <div class="mx-auto max-w-3xl py-24 text-center">
        <h1 class="font-heading text-4xl text-nior-ink">
          {{ t('projects.detail.notFoundTitle') }}
        </h1>
        <p class="mt-4 text-nior-body">{{ t('projects.detail.notFoundDescription') }}</p>
        <div class="mt-8">
          <Button to="/projets" variant="primary">{{ t('projects.detail.backButton') }}</Button>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
