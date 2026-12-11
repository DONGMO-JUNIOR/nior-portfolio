<script setup lang="ts">
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'
import ServiceInfoCard from './ServiceInfoCard.vue'
import {
  developmentServices,
  learnerProfiles,
  learningDomains,
  learningFormats,
  learningSteps,
} from './servicesData'
</script>

<template>
  <div>
    <section>
      <AppContainer>
        <header class="mx-auto max-w-5xl py-16 tablet:py-20 laptop:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">Services</p>
          <h1 class="mt-5 max-w-4xl text-balance font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl">
            Des solutions web pour concrétiser vos idées.
          </h1>
          <p class="mt-6 max-w-3xl text-base leading-8 text-nior-body tablet:text-lg">
            Je conçois et améliore des solutions web adaptées aux besoins des particuliers, des entrepreneurs et des
            organisations. J’accompagne également les personnes qui souhaitent apprendre, pratiquer et développer
            leurs compétences dans le numérique.
          </p>
          <nav class="mt-8 flex flex-wrap gap-3" aria-label="Accès rapide aux services">
            <Button href="#web-services" size="sm" variant="primary">Développement web</Button>
            <Button href="#learning" size="sm" variant="outline">Accompagnement et apprentissage</Button>
          </nav>
        </header>
      </AppContainer>
    </section>

    <section
      id="web-services"
      class="scroll-mt-24 border-y border-nior-border bg-nior-deep"
      aria-labelledby="web-services-title"
    >
      <AppContainer>
        <div class="py-16 tablet:py-20 laptop:py-24">
          <header class="max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
              Développement de solutions web
            </p>
            <h2 id="web-services-title" class="mt-4 font-heading text-4xl text-nior-ink tablet:text-5xl">
              Concevoir, intégrer et faire évoluer.
            </h2>
            <p class="mt-5 leading-7 text-nior-body">
              Des sites et applications pensés à partir de votre besoin, avec un périmètre défini ensemble.
            </p>
          </header>

          <div class="mt-9 grid gap-5 tablet:grid-cols-2 tablet:gap-6 laptop:mt-12">
            <ServiceInfoCard v-for="service in developmentServices" :key="service.title" :card="service" />
          </div>
        </div>
      </AppContainer>
    </section>

    <section id="learning" class="scroll-mt-24" aria-labelledby="learning-title">
      <AppContainer>
        <div class="py-16 tablet:py-20 laptop:py-24">
          <header class="max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">
              Accompagnement et apprentissage
            </p>
            <h2 id="learning-title" class="mt-4 font-heading text-4xl text-nior-ink tablet:text-5xl">
              Apprendre, pratiquer et progresser.
            </h2>
            <p class="mt-5 leading-7 text-nior-body">
              Je propose un accompagnement adapté aux personnes qui souhaitent développer leurs compétences numériques,
              mieux comprendre les outils des développeurs et progresser à travers des exercices et des projets concrets.
            </p>
          </header>

          <ul class="mt-8 grid gap-4 tablet:grid-cols-2" aria-label="Profils accompagnés">
            <li
              v-for="profile in learnerProfiles"
              :key="profile"
              class="rounded-xl border border-nior-border bg-nior-card px-5 py-4 text-sm text-nior-body"
            >
              {{ profile }}
            </li>
          </ul>

          <ul class="mt-8 flex flex-wrap gap-3" aria-label="Formats d’accompagnement">
            <li
              v-for="format in learningFormats"
              :key="format"
              class="rounded-full border border-nior-cyan/40 px-4 py-2 text-sm font-medium text-nior-ink"
            >
              {{ format }}
            </li>
          </ul>

          <h3 class="mt-12 font-heading text-2xl text-nior-ink tablet:mt-16 tablet:text-3xl">
            Domaines d’apprentissage
          </h3>
          <div class="mt-6 grid gap-5 tablet:grid-cols-2 tablet:gap-6">
            <ServiceInfoCard
              v-for="domain in learningDomains"
              :key="domain.title"
              :card="domain"
              heading-tag="h4"
            />
          </div>

          <section
            class="mt-16 border-t border-nior-border pt-10 tablet:mt-20 tablet:pt-14"
            aria-labelledby="learning-method-title"
          >
            <div class="grid gap-8 laptop:grid-cols-[0.7fr_1.3fr] laptop:gap-16">
              <header>
                <p class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">Ma méthode</p>
                <h3 id="learning-method-title" class="mt-4 font-heading text-3xl text-nior-ink tablet:text-4xl">
                  Un parcours adapté à vos objectifs.
                </h3>
              </header>
              <ol class="grid gap-3 tablet:grid-cols-2">
                <li
                  v-for="(step, index) in learningSteps"
                  :key="step"
                  class="flex gap-4 rounded-xl border border-nior-border bg-nior-card p-5"
                >
                  <span class="font-heading text-xl text-nior-cyan" aria-hidden="true">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <span class="text-sm leading-6 text-nior-body">{{ step }}</span>
                </li>
              </ol>
            </div>
          </section>
        </div>
      </AppContainer>
    </section>

    <section class="border-t border-nior-border bg-nior-deep py-16 tablet:py-20 laptop:py-24" aria-label="Prendre contact">
      <AppContainer>
        <div class="grid gap-5 tablet:grid-cols-2 tablet:gap-6">
          <article class="flex h-full flex-col rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-8">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-nior-cyan">Développement web</p>
            <h2 class="mt-3 font-heading text-2xl text-nior-ink tablet:text-3xl">Vous avez un projet à réaliser ?</h2>
            <p class="mt-4 flex-1 text-sm leading-7 text-nior-body">
              Discutons de votre besoin et trouvons ensemble une solution adaptée.
            </p>
            <div class="mt-6">
              <Button to="/contact?reason=project" size="md" variant="primary">Parlons de votre projet</Button>
            </div>
          </article>

          <article class="flex h-full flex-col rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-8">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-nior-cyan">Accompagnement</p>
            <h2 class="mt-3 font-heading text-2xl text-nior-ink tablet:text-3xl">Prêt à développer vos compétences ?</h2>
            <p class="mt-4 flex-1 text-sm leading-7 text-nior-body">
              Faisons le point sur vos objectifs et construisons un parcours pour vous aider à progresser.
            </p>
            <div class="mt-6">
              <Button to="/contact?reason=learning" size="md" variant="outline">Commencer mon parcours</Button>
            </div>
          </article>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
