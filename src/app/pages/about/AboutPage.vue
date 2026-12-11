<script setup lang="ts">
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'

const highlights = [
  { label: 'Origine', value: 'Ouest du Cameroun' },
  { label: 'Formation', value: 'Licence en informatique · Université de Dschang' },
  { label: 'Basé à', value: 'Douala, Cameroun' },
  { label: 'En progression', value: 'Backend et DevOps' },
]
</script>

<template>
  <section>
    <AppContainer>
      <article class="mx-auto max-w-4xl py-16 tablet:py-24 laptop:py-28">
        <header class="max-w-3xl">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">À propos</p>
          <h1 class="mt-4 text-balance font-heading text-4xl leading-[1.05] text-nior-ink tablet:text-5xl laptop:text-6xl">
            D’une enfance dans l’Ouest à un métier qui construit.
          </h1>
        </header>

        <div class="mt-10 max-w-prose space-y-7 text-base leading-8 text-nior-body tablet:mt-12 tablet:text-lg">
          <p>
            Je suis <strong class="font-semibold text-nior-ink">DONGMO Junior</strong>, développeur web basé au
            Cameroun. J’ai grandi dans l’Ouest du pays, dans un environnement où l’accès aux outils modernes était
            limité. À cette époque, l’informatique, Internet ou même certaines activités comme le sport structuré
            n’étaient pas facilement accessibles.
          </p>

          <p>
            Malgré cela, j’ai toujours été animé par une forte volonté d’apprendre, de progresser et de construire
            quelque chose de concret.
          </p>

          <div class="my-10 border-l-2 border-nior-cyan pl-5 tablet:my-12 tablet:pl-8">
            <p class="text-balance font-heading text-2xl italic leading-snug text-nior-ink tablet:text-3xl">
              Mon parcours a été profondément marqué par la solidarité.
            </p>
            <p class="mt-5 text-base leading-8 text-nior-muted tablet:text-lg">
              Des personnes que je ne connaissais pas, et qui ne faisaient pas partie de ma famille, m’ont donné des
              opportunités qui ont changé ma vie. Grâce à elles, j’ai pu poursuivre mes études à Dschang et obtenir
              une licence en informatique.
            </p>
          </div>

          <p>
            Aujourd’hui, je poursuis mon évolution professionnelle dans le développement web à
            <strong class="font-semibold text-nior-ink">Douala</strong>. Je conçois des interfaces modernes,
            performantes et orientées utilisateur, et je réalise également des sites web avec WordPress.
          </p>

          <p>
            Mon travail s’articule principalement autour du développement frontend, avec Vue.js, React et Nuxt.
            Je continue également à approfondir mes connaissances en backend et en DevOps.
          </p>

          <p>
            Je crois que les origines ne doivent pas limiter les ambitions et que les idées prennent leur véritable
            valeur lorsqu’elles deviennent des réalisations concrètes.
          </p>

          <p class="font-semibold text-nior-ink">
            C’est aussi ce qui donne du sens à NIOR :
            <span class="text-nior-cyan">Penser — Construire — Réaliser.</span>
          </p>
        </div>

        <section class="mt-14 tablet:mt-16" aria-labelledby="about-highlights-title">
          <h2 id="about-highlights-title" class="font-heading text-2xl text-nior-ink tablet:text-3xl">Repères</h2>
          <dl class="mt-6 grid gap-4 tablet:grid-cols-2 tablet:gap-6">
            <div
              v-for="item in highlights"
              :key="item.label"
              class="rounded-card border border-nior-border bg-nior-card p-5 tablet:p-6"
            >
              <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-nior-muted">{{ item.label }}</dt>
              <dd class="mt-2 font-heading text-lg leading-snug text-nior-ink tablet:text-xl">{{ item.value }}</dd>
            </div>
          </dl>
        </section>

        <div class="mt-10 flex flex-wrap gap-3 tablet:mt-12 tablet:gap-4">
          <Button to="/nior" size="lg">Découvrir NIOR <span aria-hidden="true">→</span></Button>
          <Button to="/contact" variant="outline" size="lg">Me contacter</Button>
        </div>
      </article>
    </AppContainer>
  </section>
</template>
