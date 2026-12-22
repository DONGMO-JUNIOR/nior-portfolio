<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { PortfolioProject } from './projectsData'

defineOptions({ name: 'ProjectSidebar' })

const props = defineProps<{
  project: PortfolioProject
}>()
const { t } = useI18n()

const hostname = computed(() => new URL(props.project.url).hostname.replace(/^www\./, ''))

const facts = computed(() =>
  [
    { label: t('projects.sidebar.type'), value: props.project.category },
    { label: t('projects.sidebar.role'), value: props.project.detail?.role },
    { label: t('projects.sidebar.period'), value: props.project.detail?.period },
  ].filter((fact) => fact.value),
)
</script>

<template>
  <aside
    :aria-label="t('projects.sidebar.ariaLabel')"
    class="rounded-2xl border border-nior-border bg-nior-card p-5 laptop:sticky laptop:top-28"
  >
    <dl class="space-y-4">
      <div v-for="fact in facts" :key="fact.label">
        <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">
          {{ fact.label }}
        </dt>
        <dd class="mt-1 font-heading text-base text-nior-ink">{{ fact.value }}</dd>
      </div>
      <div>
        <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">
          {{ t('projects.sidebar.website') }}
        </dt>
        <dd class="mt-1 font-heading text-base text-nior-ink">
          <a
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="underline decoration-nior-cyan decoration-2 underline-offset-4 transition hover:text-nior-cyan"
          >
            {{ hostname }}<span class="sr-only">({{ t('projects.sidebar.newTabNotice') }})</span>
          </a>
        </dd>
      </div>
      <div>
        <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">
          {{ t('projects.sidebar.technologies') }}
        </dt>
        <dd class="mt-2">
          <ul class="flex flex-wrap gap-1.5">
            <li
              v-for="technology in project.technologies"
              :key="technology"
              class="rounded-full border border-nior-ink/20 px-2.5 py-1 text-xs font-medium text-nior-body"
            >
              {{ technology }}
            </li>
          </ul>
        </dd>
      </div>
    </dl>
  </aside>
</template>
