<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'

import AppContainer from '@/shared/components/AppContainer.vue'
import { BaseImage, Button } from '@/shared/components/ui'
import ProjectBulletList from './ProjectBulletList.vue'
import ProjectSection from './ProjectSection.vue'
import { getProjectBySlug, portfolioProjects } from './projectsData'

const route = useRoute()

const slug = computed(() => String(route.params.slug))
const project = computed(() => getProjectBySlug(slug.value))
const detail = computed(() => project.value?.detail)

const features = computed(() => project.value?.features ?? [])
const areas = computed(() => detail.value?.areas ?? [])
const responsibilities = computed(() => detail.value?.contributions ?? [])
const challenges = computed(() => detail.value?.challenges ?? [])
const results = computed(() => detail.value?.results ?? [])
const learnings = computed(() => detail.value?.learnings ?? [])

const showContribution = computed(
  () => Boolean(detail.value?.contributionSummary) || areas.value.length > 0 || responsibilities.value.length > 0,
)

const tabs = computed(() =>
  [
    { value: 'overview', label: 'Aperçu', visible: true },
    { value: 'contribution', label: 'Ma contribution', visible: showContribution.value },
    { value: 'challenges', label: 'Défis', visible: challenges.value.length > 0 },
    { value: 'outcome', label: 'Bilan', visible: results.value.length > 0 || learnings.value.length > 0 },
  ].filter((tab) => tab.visible),
)

const activeTab = ref('overview')
watch(slug, () => {
  activeTab.value = 'overview'
})

const index = computed(() => portfolioProjects.findIndex((item) => item.slug === slug.value))
const previousProject = computed(() => portfolioProjects[index.value - 1])
const nextProject = computed(() => portfolioProjects[index.value + 1])

const hostname = computed(() => (project.value ? new URL(project.value.url).hostname.replace(/^www\./, '') : ''))

const facts = computed(() =>
  [
    { label: 'Type', value: project.value?.category },
    { label: 'Mon rôle', value: detail.value?.role },
    { label: 'Période', value: detail.value?.period },
  ].filter((fact) => fact.value),
)

const triggerClass =
  'min-h-11 shrink-0 -mb-px border-b-2 border-transparent px-4 text-sm font-semibold text-nior-muted transition hover:text-nior-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nior-cyan data-[state=active]:border-nior-cyan data-[state=active]:text-nior-ink'
const panelClass = 'space-y-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nior-cyan'
const paragraphClass = 'max-w-prose text-base leading-7 text-nior-body'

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
          <aside
            aria-label="Fiche du projet"
            class="rounded-2xl border border-nior-border bg-nior-card p-5 laptop:sticky laptop:top-28"
          >
            <dl class="space-y-4">
              <div v-for="fact in facts" :key="fact.label">
                <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">{{ fact.label }}</dt>
                <dd class="mt-1 font-heading text-base text-nior-ink">{{ fact.value }}</dd>
              </div>
              <div>
                <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">Site</dt>
                <dd class="mt-1 font-heading text-base text-nior-ink">
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="underline decoration-nior-cyan decoration-2 underline-offset-4 transition hover:text-nior-cyan"
                  >
                    {{ hostname }}<span class="sr-only"> (nouvel onglet)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">Technologies</dt>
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

          <TabsRoot v-model="activeTab" class="min-w-0">
            <TabsList
              v-if="tabs.length > 1"
              aria-label="Sections du projet"
              class="mb-8 flex overflow-x-auto border-b border-nior-border"
            >
              <TabsTrigger v-for="tab in tabs" :key="tab.value" :value="tab.value" :class="triggerClass">
                {{ tab.label }}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" :class="panelClass">
              <ProjectSection id="project-overview" title="Présentation">
                <p :class="paragraphClass">{{ project.description }}</p>
              </ProjectSection>

              <ProjectSection v-if="detail?.context" id="project-context" title="Contexte">
                <p :class="paragraphClass">{{ detail.context }}</p>
              </ProjectSection>

              <ProjectSection v-if="features.length && !areas.length" id="project-features" title="Fonctionnalités principales">
                <ProjectBulletList :items="features" />
              </ProjectSection>

              <aside
                v-if="!showContribution"
                class="flex flex-col gap-4 rounded-2xl border border-dashed border-nior-ink/30 p-5 tablet:flex-row tablet:items-center tablet:justify-between"
              >
                <p class="max-w-md text-sm leading-6 text-nior-body">
                  Le détail de ma contribution à ce projet est disponible sur demande.
                </p>
                <Button to="/contact?reason=project" variant="outline" size="sm">Me poser une question</Button>
              </aside>
            </TabsContent>

            <TabsContent v-if="showContribution" value="contribution" :class="panelClass">
              <ProjectSection id="project-contribution" title="Ma contribution">
                <p v-if="detail?.contributionSummary" :class="paragraphClass">{{ detail.contributionSummary }}</p>

                <ol v-if="areas.length" class="mt-6 grid gap-3 tablet:grid-cols-2" aria-label="Périmètre fonctionnel">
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

              <ProjectSection v-if="responsibilities.length" id="project-responsibilities" title="Responsabilités techniques">
                <ProjectBulletList :items="responsibilities" />
              </ProjectSection>
            </TabsContent>

            <TabsContent v-if="challenges.length" value="challenges" :class="panelClass">
              <ProjectSection id="project-challenges" title="Défis techniques et démarche">
                <ul class="grid gap-3 tablet:grid-cols-2">
                  <li
                    v-for="challenge in challenges"
                    :key="challenge.title"
                    class="rounded-xl border border-nior-border bg-nior-card p-5"
                  >
                    <h3 class="font-heading text-base leading-snug text-nior-ink">{{ challenge.title }}</h3>
                    <p class="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-nior-muted">Situation</p>
                    <p class="mt-1 text-sm leading-6 text-nior-body">{{ challenge.problem }}</p>
                    <p class="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-nior-cyan">Démarche</p>
                    <p class="mt-1 text-sm leading-6 text-nior-body">{{ challenge.solution }}</p>
                  </li>
                </ul>
              </ProjectSection>
            </TabsContent>

            <TabsContent v-if="results.length || learnings.length" value="outcome" :class="panelClass">
              <ProjectSection v-if="results.length" id="project-results" title="Résultats">
                <ProjectBulletList :items="results" />
              </ProjectSection>

              <ProjectSection v-if="learnings.length" id="project-learnings" title="Ce que j’ai appris">
                <ProjectBulletList :items="learnings" />
              </ProjectSection>
            </TabsContent>
          </TabsRoot>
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
