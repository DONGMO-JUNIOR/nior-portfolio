<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'

import { Button } from '@/shared/components/ui'
import ProjectBulletList from './ProjectBulletList.vue'
import ProjectSection from './ProjectSection.vue'
import type { PortfolioProject } from './projectsData'

defineOptions({ name: 'ProjectTabs' })

const props = defineProps<{
  project: PortfolioProject
}>()

const { t } = useI18n()

const detail = computed(() => props.project.detail)
const features = computed(() => props.project.features ?? [])
const areas = computed(() => detail.value?.areas ?? [])
const responsibilities = computed(() => detail.value?.contributions ?? [])
const challenges = computed(() => detail.value?.challenges ?? [])
const results = computed(() => detail.value?.results ?? [])
const learnings = computed(() => detail.value?.learnings ?? [])

const showContribution = computed(
  () =>
    Boolean(detail.value?.contributionSummary) ||
    areas.value.length > 0 ||
    responsibilities.value.length > 0,
)

const tabs = computed(() =>
  [
    { value: 'overview', label: t('projects.tabs.overview'), visible: true },
    {
      value: 'contribution',
      label: t('projects.tabs.contribution'),
      visible: showContribution.value,
    },
    {
      value: 'challenges',
      label: t('projects.tabs.challenges'),
      visible: challenges.value.length > 0,
    },
    {
      value: 'outcome',
      label: t('projects.tabs.outcome'),
      visible: results.value.length > 0 || learnings.value.length > 0,
    },
  ].filter((tab) => tab.visible),
)

const activeTab = ref('overview')
const tabsListRef = ref<{ $el?: HTMLElement } | HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)
let resizeObserver: ResizeObserver | undefined

const getTabsListElement = (): HTMLElement | null => {
  const target = tabsListRef.value
  if (!target) return null
  if (target instanceof HTMLElement) return target
  return target.$el instanceof HTMLElement ? target.$el : null
}

const updateScrollIndicators = (): void => {
  const element = getTabsListElement()
  if (!element) {
    canScrollLeft.value = false
    canScrollRight.value = false
    return
  }

  const maxScrollLeft = element.scrollWidth - element.clientWidth
  canScrollLeft.value = element.scrollLeft > 2
  canScrollRight.value = maxScrollLeft - element.scrollLeft > 2
}

const scrollElementIntoView = (element: HTMLElement | null): void => {
  element?.scrollIntoView?.({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'nearest',
  })
}

const scrollActiveTabIntoView = async (): Promise<void> => {
  await nextTick()
  const listElement = getTabsListElement()
  if (!listElement) return
  scrollElementIntoView(listElement.querySelector<HTMLElement>('[data-state="active"]'))
  updateScrollIndicators()
}

const handleTabFocusIn = (event: FocusEvent): void => {
  const target = event.target
  if (target instanceof HTMLElement && target.getAttribute('role') === 'tab') {
    scrollElementIntoView(target)
  }
}

watch(
  () => props.project.slug,
  () => {
    activeTab.value = 'overview'
    void scrollActiveTabIntoView()
  },
)

watch(activeTab, () => {
  void scrollActiveTabIntoView()
})

onMounted(() => {
  const listElement = getTabsListElement()
  updateScrollIndicators()
  if (listElement && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updateScrollIndicators())
    resizeObserver.observe(listElement)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})

const triggerClass =
  'min-h-11 shrink-0 whitespace-nowrap border-b-2 border-transparent px-3.5 text-sm font-semibold text-nior-muted transition hover:text-nior-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nior-cyan data-[state=active]:border-nior-cyan data-[state=active]:text-nior-ink tablet:px-4'
const panelClass =
  'space-y-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nior-cyan'
const paragraphClass = 'max-w-prose text-base leading-7 text-nior-body'
</script>

<template>
  <TabsRoot v-model="activeTab" class="min-w-0">
    <div v-if="tabs.length > 1" class="relative mb-8">
      <TabsList
        ref="tabsListRef"
        :aria-label="t('projects.tabs.ariaLabel')"
        class="flex flex-nowrap overflow-x-auto overflow-y-hidden border-b border-nior-border"
        @scroll="updateScrollIndicators"
        @focusin="handleTabFocusIn"
      >
        <TabsTrigger v-for="tab in tabs" :key="tab.value" :value="tab.value" :class="triggerClass">
          {{ tab.label }}
        </TabsTrigger>
      </TabsList>

      <div
        v-if="canScrollLeft"
        aria-hidden="true"
        data-testid="tabs-fade-left"
        class="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-nior-night to-transparent"
      />
      <div
        v-if="canScrollRight"
        aria-hidden="true"
        data-testid="tabs-fade-right"
        class="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-nior-night via-nior-night/80 to-transparent"
      />
    </div>

    <TabsContent value="overview" :class="panelClass">
      <ProjectSection id="project-overview" :title="t('projects.tabs.presentationTitle')">
        <p :class="paragraphClass">{{ project.description }}</p>
      </ProjectSection>

      <ProjectSection
        v-if="detail?.context"
        id="project-context"
        :title="t('projects.tabs.contextTitle')"
      >
        <p :class="paragraphClass">{{ detail.context }}</p>
      </ProjectSection>

      <ProjectSection
        v-if="features.length && !areas.length"
        id="project-features"
        :title="t('projects.tabs.featuresTitle')"
      >
        <ProjectBulletList :items="features" />
      </ProjectSection>

      <aside
        v-if="!showContribution"
        class="flex flex-col gap-4 rounded-2xl border border-dashed border-nior-ink/30 p-5 tablet:flex-row tablet:items-center tablet:justify-between"
      >
        <p class="max-w-md text-sm leading-6 text-nior-body">
          {{ t('projects.tabs.onRequestNote') }}
        </p>
        <Button to="/contact?reason=project" variant="outline" size="sm">{{
          t('projects.tabs.askQuestion')
        }}</Button>
      </aside>
    </TabsContent>

    <TabsContent v-if="showContribution" value="contribution" :class="panelClass">
      <ProjectSection id="project-contribution" :title="t('projects.tabs.contribution')">
        <p v-if="detail?.contributionSummary" :class="paragraphClass">
          {{ detail.contributionSummary }}
        </p>

        <ol
          v-if="areas.length"
          class="mt-6 grid gap-3 tablet:grid-cols-2"
          :aria-label="t('projects.tabs.functionalScopeAria')"
        >
          <li
            v-for="(area, areaIndex) in areas"
            :key="area.title"
            class="rounded-xl border border-nior-border bg-nior-card p-5"
          >
            <p class="font-heading text-sm text-nior-cyan" aria-hidden="true">
              {{ String(areaIndex + 1).padStart(2, '0') }}
            </p>
            <h3 class="mt-1 font-heading text-base leading-snug text-nior-ink">{{ area.title }}</h3>
            <ul class="mt-3 space-y-1.5 text-sm leading-6 text-nior-body">
              <li v-for="item in area.items" :key="item" class="flex gap-2">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-nior-cyan" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </li>
        </ol>
      </ProjectSection>

      <ProjectSection
        v-if="responsibilities.length"
        id="project-responsibilities"
        :title="t('projects.tabs.responsibilitiesTitle')"
      >
        <ProjectBulletList :items="responsibilities" />
      </ProjectSection>
    </TabsContent>

    <TabsContent v-if="challenges.length" value="challenges" :class="panelClass">
      <ProjectSection id="project-challenges" :title="t('projects.tabs.challengesTitle')">
        <ul class="grid gap-3 tablet:grid-cols-2">
          <li
            v-for="challenge in challenges"
            :key="challenge.title"
            class="rounded-xl border border-nior-border bg-nior-card p-5"
          >
            <h3 class="font-heading text-base leading-snug text-nior-ink">{{ challenge.title }}</h3>
            <p class="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-nior-muted">
              {{ t('projects.tabs.situation') }}
            </p>
            <p class="mt-1 text-sm leading-6 text-nior-body">{{ challenge.problem }}</p>
            <p class="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-nior-cyan">
              {{ t('projects.tabs.approach') }}
            </p>
            <p class="mt-1 text-sm leading-6 text-nior-body">{{ challenge.solution }}</p>
          </li>
        </ul>
      </ProjectSection>
    </TabsContent>

    <TabsContent v-if="results.length || learnings.length" value="outcome" :class="panelClass">
      <ProjectSection
        v-if="results.length"
        id="project-results"
        :title="t('projects.tabs.resultsTitle')"
      >
        <ProjectBulletList :items="results" />
      </ProjectSection>

      <ProjectSection
        v-if="learnings.length"
        id="project-learnings"
        :title="t('projects.tabs.learningsTitle')"
      >
        <ProjectBulletList :items="learnings" />
      </ProjectSection>
    </TabsContent>
  </TabsRoot>
</template>
