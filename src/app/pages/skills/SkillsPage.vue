<script setup lang="ts">
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'
import SkillCategoryCard from './SkillCategoryCard.vue'
import { frontendHighlights, frontendTechnologies, skillCategories } from './skillsData'
</script>

<template>
  <div>
    <section>
      <AppContainer>
        <header class="mx-auto max-w-5xl py-16 tablet:py-20 laptop:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">Mes compétences</p>
          <h1 class="mt-5 max-w-4xl text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl">
            Des compétences pour concevoir et faire évoluer des applications web.
          </h1>
          <p class="mt-7 max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            Mon travail s’articule principalement autour du développement frontend et de la création de solutions web.
            J’utilise différents frameworks, outils et méthodes pour concevoir des interfaces, intégrer des API,
            améliorer la qualité du code et collaborer efficacement au sein d’une équipe.
          </p>
        </header>
      </AppContainer>
    </section>

    <section class="border-y border-nior-border bg-nior-deep" aria-labelledby="frontend-title">
      <AppContainer>
        <div class="grid gap-10 py-16 tablet:py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:items-center laptop:gap-16 laptop:py-24">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">Domaine principal</p>
            <h2 id="frontend-title" class="mt-4 font-heading text-4xl text-nior-ink tablet:text-5xl">
              Développement frontend
            </h2>
            <p class="mt-5 leading-7 text-nior-body">
              Je conçois et développe des interfaces web modernes, responsives et orientées utilisateur. Je travaille
              principalement avec Vue.js, React et Nuxt, en utilisant JavaScript et TypeScript pour structurer mes
              applications.
            </p>
          </div>

          <div>
            <ul class="grid gap-3 tablet:grid-cols-3" aria-label="Frameworks frontend principaux">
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
                Autres technologies utilisées
              </h3>
              <ul class="mt-3 flex flex-wrap gap-2" aria-label="Autres technologies frontend">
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

    <section aria-label="Autres compétences et outils">
      <AppContainer>
        <div class="grid gap-5 py-16 tablet:grid-cols-2 tablet:gap-6 laptop:py-24">
          <SkillCategoryCard v-for="category in skillCategories" :key="category.id" :category="category" />
        </div>
      </AppContainer>
    </section>

    <section class="border-y border-nior-border bg-nior-deep" aria-labelledby="learning-title">
      <AppContainer>
        <div class="grid gap-6 py-16 tablet:py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:items-start laptop:gap-16 laptop:py-24">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">Apprentissage et progression</p>
            <h2 id="learning-title" class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl">
              Toujours apprendre, toujours construire.
            </h2>
          </div>
          <p class="max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            Le développement web évolue constamment. Je continue à approfondir mes connaissances en backend, systèmes,
            réseaux, cloud et DevOps pour élargir ma compréhension des architectures applicatives et des processus de
            déploiement.
          </p>
        </div>
      </AppContainer>
    </section>

    <section class="py-16 tablet:py-20 laptop:py-24" aria-labelledby="skills-cta-title">
      <AppContainer>
        <div class="flex flex-col gap-7 rounded-3xl border border-nior-border bg-nior-card p-6 tablet:p-10 laptop:flex-row laptop:items-center laptop:justify-between laptop:p-12">
          <div class="max-w-2xl">
            <h2 id="skills-cta-title" class="font-heading text-3xl text-nior-ink tablet:text-4xl">
              Une idée à concrétiser ?
            </h2>
            <p class="mt-4 leading-7 text-nior-body">
              Les compétences prennent tout leur sens lorsqu’elles sont mises au service d’un projet. Je suis ouvert
              aux collaborations et aux opportunités qui me permettent de contribuer, d’apprendre et de construire
              des solutions utiles.
            </p>
          </div>
          <div class="flex shrink-0 flex-wrap gap-3">
            <Button to="/projets" size="lg" variant="primary">Voir mes projets <span aria-hidden="true">→</span></Button>
            <Button to="/contact" size="lg" variant="outline">Me contacter</Button>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
