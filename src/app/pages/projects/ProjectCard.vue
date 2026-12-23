<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { BaseImage, Button } from '@/shared/components/ui'
import type { PortfolioProject } from './projectsData'

defineOptions({ name: 'ProjectCard' })

const props = defineProps<{ project: PortfolioProject }>()
const { t } = useI18n()

const imageLinkAria = computed(
  () =>
    `${t('projects.card.viewDetails')} ${t('projects.card.viewDetailsSr', { name: props.project.name })}`,
)
</script>

<template>
  <article
    class="grid overflow-hidden rounded-3xl border border-nior-border bg-nior-card laptop:grid-cols-[0.95fr_1.05fr]"
  >
    <figure
      class="relative aspect-[16/10] min-h-56 overflow-hidden bg-nior-deep laptop:aspect-auto laptop:min-h-full"
    >
      <RouterLink
        :to="`/projets/${project.slug}`"
        :aria-label="imageLinkAria"
        class="block size-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nior-cyan"
      >
        <BaseImage
          :src="project.image.src"
          :alt="project.image.alt"
          class="size-full object-center"
        />
      </RouterLink>
      <figcaption
        v-if="project.image.placeholder"
        class="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-nior-ink/20 bg-nior-night/85 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-nior-ink backdrop-blur"
      >
        {{ t('projects.card.placeholderBadge') }}
      </figcaption>
    </figure>

    <div class="flex min-w-0 flex-col justify-center p-6 tablet:p-8 laptop:p-10">
      <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div class="min-w-0">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-nior-cyan">
            {{ project.category }}
          </p>
          <h2 class="mt-3 font-heading text-3xl text-nior-ink tablet:text-4xl">
            {{ project.name }}
          </h2>
        </div>
        <Button :href="project.url" target="_blank" variant="primary" size="sm" class="shrink-0">
          {{ t('projects.card.viewLive') }} <span aria-hidden="true">↗</span>
          <span class="sr-only">{{ project.name }}</span>
        </Button>
      </div>

      <p class="mt-4 text-sm leading-7 text-nior-body tablet:text-base">
        {{ project.description }}
      </p>

      <ul
        class="mt-6 flex flex-wrap gap-2"
        :aria-label="t('projects.card.technologiesAria', { name: project.name })"
      >
        <li
          v-for="technology in project.technologies"
          :key="technology"
          class="rounded-full border border-nior-ink/20 px-3 py-1.5 text-xs font-medium text-nior-body"
        >
          {{ technology }}
        </li>
      </ul>

      <div class="mt-7">
        <Button :to="`/projets/${project.slug}`" variant="secondary" size="sm">
          {{ t('projects.card.viewDetails') }}
          <span class="sr-only">{{
            t('projects.card.viewDetailsSr', { name: project.name })
          }}</span>
        </Button>
      </div>
    </div>
  </article>
</template>
