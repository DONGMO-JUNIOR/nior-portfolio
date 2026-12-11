<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppContainer from '../../../shared/components/AppContainer.vue'
import { BaseImage } from '@/shared/components/ui'

const stack = [
  { label: 'Frontend', value: 'Vue · JS' },
  { label: 'WordPress', value: 'Sites vitrines' },
  { label: 'DevOps', value: 'En formation' },
]

const steps = [
  { number: '01', title: 'Penser', text: 'Comprendre le besoin réel, cadrer le projet, dessiner une vision claire.' },
  { number: '02', title: 'Construire', text: 'Concevoir des interfaces modernes, performantes, accessibles.' },
  { number: '03', title: 'Réaliser', text: 'Livrer un résultat utile, mesurable, qui crée de la valeur.' },
]
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="bg-[radial-gradient(ellipse_at_top_left,#12304f_0%,#0a1020_60%)]">
      <AppContainer>
        <div class="grid gap-14 py-20 laptop:grid-cols-[1.1fr_0.9fr] laptop:items-center laptop:py-28">
          <div class="space-y-8">
            <h1 class="font-heading text-5xl leading-[1.05] text-white tablet:text-7xl">
              Penser. Construire.
              <em class="block text-nior-blue">Réaliser.</em>
            </h1>

            <p class="max-w-xl text-lg leading-8 text-slate-400">
              Je suis <strong class="font-medium text-white">DONGMO Junior</strong>, développeur web .
              Je transforme des idées en interfaces modernes, performantes et orientées utilisateur — de la
              maquette au site WordPress, jusqu'au déploiement DevOps.
            </p>

            <div class="flex flex-wrap gap-3">
              <RouterLink to="/contact" class="rounded-full bg-nior-primary px-6 py-3 text-sm font-heading font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-nior-blue">
                Démarrer un projet →
              </RouterLink>
              <RouterLink to="/a-propos" class="rounded-full border border-nior-border px-6 py-3 text-sm font-heading font-medium text-white transition hover:border-nior-cyan">
                Mon parcours
              </RouterLink>
            </div>

            <dl class="grid grid-cols-3 gap-6 pt-4">
              <div v-for="s in stack" :key="s.label">
                <dt class="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">{{ s.label }}</dt>
                <dd class="mt-1 font-heading text-lg text-white">{{ s.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="relative mx-auto w-full max-w-md laptop:max-w-none">
            <BaseImage src="Junior.png" alt="Développeur au travail" class="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl shadow-black/40" />
            <div class="absolute -bottom-4 left-2 rounded-2xl border border-nior-border bg-nior-card/95 p-4 backdrop-blur tablet:-bottom-6 tablet:-left-6">
              <p class="text-[0.65rem] uppercase tracking-[0.2em] text-slate-400">Signature</p>
              <p class="mt-2 font-heading text-lg leading-snug text-white">No Identity,<br />Only Results.</p>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- MANIFESTE -->
    <section class="border-y border-nior-border bg-nior-night">
      <AppContainer>
        <div class="flex flex-col gap-4 py-10 tablet:flex-row tablet:items-center tablet:justify-between">
          <p class="font-heading text-xl italic text-white tablet:text-2xl">
            « Ce ne sont ni ton origine, ni ton parcours qui définissent ta valeur, mais ce que tu es capable de construire. »
          </p>
          <p class="shrink-0 text-xs uppercase tracking-[0.2em] text-slate-500">— Manifeste NIOR</p>
        </div>
      </AppContainer>
    </section>

    <!-- APPROCHE -->
    <section class="bg-nior-night">
      <AppContainer>
        <div class="grid gap-10 py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:py-28">
          <div class="space-y-5">
            <p class="text-xs uppercase tracking-[0.2em] text-nior-blue">Approche</p>
            <h2 class="font-heading text-4xl leading-tight text-white tablet:text-5xl">Trois mouvements, un seul cap.</h2>
            <p class="leading-7 text-slate-400">
              NIOR — Nouvelle Initiative Orientée Résultat — c'est la conviction qu'une idée n'a de valeur que par
              ce qu'elle produit dans le réel.
            </p>
          </div>

          <div class="grid gap-4 tablet:grid-cols-2 laptop:grid-cols-3">
            <article v-for="step in steps" :key="step.number" class="rounded-card border border-nior-border bg-nior-card p-6">
              <p class="text-xs tracking-[0.2em] text-nior-blue">{{ step.number }}</p>
              <h3 class="mt-4 font-heading text-2xl text-white">{{ step.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-400">{{ step.text }}</p>
            </article>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- CTA -->
    <section class="bg-nior-night pb-20 laptop:pb-28">
      <AppContainer>
        <div class="flex flex-col gap-8 rounded-3xl bg-gradient-to-br from-sky-600 via-sky-500 to-sky-300 p-8 tablet:p-10 laptop:flex-row laptop:items-center laptop:justify-between laptop:p-14">
          <div class="max-w-md space-y-3">
            <h2 class="font-heading text-4xl leading-tight text-nior-night tablet:text-5xl">Une idée à transformer en résultat ?</h2>
            <p class="text-nior-night/70">Site vitrine, application web, maquette à intégrer — parlons-en.</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <RouterLink to="/contact" class="rounded-full bg-nior-night px-6 py-3 text-sm font-heading font-semibold text-white transition hover:bg-black">Me contacter</RouterLink>
            <RouterLink to="/services" class="rounded-full border border-nior-night/30 px-6 py-3 text-sm font-heading font-medium text-nior-night transition hover:bg-white/20">Voir les services</RouterLink>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
