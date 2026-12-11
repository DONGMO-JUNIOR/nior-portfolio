<script setup lang="ts">
import AppContainer from '@/shared/components/AppContainer.vue'
import { Button } from '@/shared/components/ui'
import VisionPrincipCard from './VisionPrincipCard.vue'

interface Principle {
  number: string
  title: string
  description: string
}

const principles: Principle[] = [
  {
    number: '01',
    title: 'Penser',
    description:
      'Comprendre avant d’agir. Identifier les besoins réels, questionner les idées, analyser les situations et construire une vision claire.',
  },
  {
    number: '02',
    title: 'Construire',
    description:
      'Transformer les idées en solutions. Assembler avec rigueur, apprendre, expérimenter et créer des solutions cohérentes, utiles et durables.',
  },
  {
    number: '03',
    title: 'Réaliser',
    description:
      'Passer de l’intention à l’action. Concrétiser les idées, livrer des résultats utiles et chercher à produire un impact réel.',
  },
]
</script>

<template>
  <div>
    <section class="relative overflow-hidden border-b border-nior-border bg-[radial-gradient(ellipse_at_top_left,#12304f_0%,#0a1020_60%)]">
      <AppContainer>
        <div class="grid gap-12 py-16 tablet:py-20 laptop:grid-cols-[1.2fr_0.8fr] laptop:items-end laptop:py-28">
          <div class="max-w-3xl">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">NIOR · Philosophie</p>
            <h1 class="mt-5 text-balance font-heading text-5xl leading-[1.02] text-nior-ink tablet:text-6xl laptop:text-7xl">
              Nouvelle Initiative
              <span class="block italic text-nior-cyan">Orientée Résultat.</span>
            </h1>
            <p class="mt-7 max-w-2xl text-lg leading-8 text-nior-body">
              NIOR représente une philosophie d’action : partir d’une idée, prendre une initiative et travailler
              pour la transformer en un résultat concret et utile.
            </p>
            <p class="mt-4 max-w-2xl leading-7 text-nior-muted">
              C’est une manière de penser, de travailler et d’aborder les projets, avec l’intention de faire
              avancer les idées jusqu’à leur réalisation.
            </p>
          </div>

          <aside class="rounded-2xl border border-nior-border bg-nior-card/80 p-6 tablet:p-8" aria-labelledby="nior-motto-title">
            <p id="nior-motto-title" class="text-xs font-semibold uppercase tracking-[0.22em] text-nior-cyan">La devise</p>
            <p class="mt-5 font-heading text-3xl leading-tight text-nior-ink tablet:text-4xl">
              No Identity,<br />Only Results.
            </p>
            <p class="mt-5 text-sm leading-7 text-nior-muted">
              Cette devise ne nie pas l’importance de l’identité ou des origines : elles ne doivent pas servir à
              limiter, dévaloriser ou juger une personne. Ce qui compte aussi, c’est son potentiel, ses actions et
              ce qu’elle est capable d’accomplir.
            </p>
          </aside>
        </div>
      </AppContainer>
    </section>

    <section aria-labelledby="nior-manifesto-title">
      <AppContainer>
        <div class="grid gap-10 py-16 tablet:py-20 laptop:grid-cols-[0.75fr_1.25fr] laptop:gap-16 laptop:py-28">
          <header>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">Nos convictions</p>
            <h2 id="nior-manifesto-title" class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl">
              Le manifeste NIOR
            </h2>
          </header>

          <div class="max-w-3xl space-y-6 text-base leading-8 text-nior-body tablet:text-lg">
            <p>
              Nous ne sommes pas définis par notre origine, notre classe sociale, notre statut ou les étiquettes
              que la société nous attribue.
            </p>
            <p>
              Aucun parcours ne devrait déterminer à l’avance la valeur d’une personne. Les opportunités ne
              devraient pas être réservées à ceux qui ont déjà les moyens, les relations ou les privilèges.
            </p>
            <p>
              Nous croyons que chaque personne possède un potentiel qui mérite d’être reconnu, développé et exprimé.
            </p>
            <p>
              Ce qui compte, ce n’est pas uniquement d’où l’on vient, mais ce que l’on choisit de faire, ce que
              l’on construit et ce que l’on apporte.
            </p>

            <div class="border-l-2 border-nior-cyan py-1 pl-5 tablet:pl-8">
              <p class="text-balance font-heading text-2xl italic leading-snug text-nior-ink tablet:text-3xl">
                «&nbsp;Ne juge pas une personne par la place qu’elle occupe aujourd’hui, mais reconnais ce qu’elle est
                capable de devenir et d’accomplir.&nbsp;»
              </p>
              <p class="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-nior-muted">
                Une formulation de la philosophie NIOR
              </p>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>

    <section class="border-y border-nior-border bg-nior-deep" aria-labelledby="nior-principles-title">
      <AppContainer>
        <div class="py-16 tablet:py-20 laptop:py-28">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">La méthode</p>
            <h2 id="nior-principles-title" class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl">
              Penser, construire, réaliser.
            </h2>
            <p class="mt-5 leading-7 text-nior-muted">
              Trois principes qui transforment une conviction en actions et des idées en résultats concrets.
            </p>
          </div>

          <div class="mt-9 grid gap-4 tablet:grid-cols-2 laptop:mt-12 laptop:grid-cols-3 laptop:gap-6">
            <VisionPrincipCard
              v-for="principle in principles"
              :key="principle.number"
              :number="principle.number"
              :title="principle.title"
              :description="principle.description"
            />
          </div>
        </div>
      </AppContainer>
    </section>

    <section aria-labelledby="nior-vision-title">
      <AppContainer>
        <div class="grid gap-8 py-16 tablet:py-20 laptop:grid-cols-[0.8fr_1.2fr] laptop:gap-16 laptop:py-28">
          <header>
            <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">La vision</p>
            <h2 id="nior-vision-title" class="mt-4 max-w-md font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl">
              Élargir le champ des possibles.
            </h2>
          </header>

          <div class="max-w-3xl space-y-6 text-base leading-8 text-nior-body tablet:text-lg">
            <p>
              Je suis convaincu que le potentiel d’une personne ne devrait pas être limité par son origine ou son
              environnement.
            </p>
            <p>
              À terme, je souhaite contribuer à créer des opportunités pour les jeunes, particulièrement dans les
              zones rurales, en facilitant leur accès aux outils numériques, aux compétences et aux possibilités
              de générer des revenus.
            </p>
            <p>
              Je souhaite participer à la construction d’un environnement dans lequel les jeunes peuvent apprendre,
              entreprendre, développer leurs capacités et concrétiser leurs ambitions sans être obligés d’abandonner
              leur environnement d’origine.
            </p>
            <p class="border-l-2 border-nior-cyan pl-5 text-sm leading-7 text-nior-muted tablet:pl-6">
              Cette ambition est en construction. Elle représente une direction à poursuivre, pas un programme déjà
              réalisé.
            </p>
          </div>
        </div>
      </AppContainer>
    </section>

    <section aria-labelledby="nior-legacy-title">
      <AppContainer>
        <div class="max-w-3xl pb-16 tablet:pb-20 laptop:pb-28">
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">La transmission</p>
          <h2 id="nior-legacy-title" class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl">
            Construire pour transmettre.
          </h2>

          <p class="mt-8 text-balance font-heading text-2xl italic leading-snug text-nior-ink tablet:text-3xl">
            «&nbsp;La valeur d’une vie ne se mesure pas uniquement à ce que l’on a accompli pour soi, mais aussi à ce
            que notre existence a rendu possible dans la vie des autres.&nbsp;»
          </p>

          <div class="mt-8 max-w-prose space-y-6 text-base leading-8 text-nior-body tablet:text-lg">
            <p>
              Nous ne construisons pas uniquement pour réussir. Nous construisons pour transmettre, ouvrir des
              possibilités et permettre à d’autres de découvrir leur propre potentiel.
            </p>
            <p>
              Car une véritable réussite ne se limite pas aux victoires personnelles. Elle se révèle aussi dans les
              opportunités créées, les connaissances partagées, les vies améliorées et les chemins rendus accessibles.
            </p>
          </div>
        </div>
      </AppContainer>
    </section>

    <section class="pb-16 tablet:pb-20 laptop:pb-28" aria-labelledby="nior-signature-title">
      <AppContainer>
        <div class="rounded-3xl border border-nior-border bg-[radial-gradient(ellipse_at_top_left,#12304f_0%,#111a2e_65%)] p-6 tablet:p-10 laptop:p-14">
          <div class="grid gap-8 laptop:grid-cols-[1fr_auto] laptop:items-end">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-nior-cyan">La signature</p>
              <h2 id="nior-signature-title" class="mt-4 font-heading text-4xl leading-tight text-nior-ink tablet:text-5xl laptop:text-6xl">
                Nobody Is Ordinary.<br />
                <span class="italic text-nior-cyan">Rise.</span>
              </h2>
              <p class="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-nior-muted">La méthode NIOR</p>
              <p class="mt-2 font-heading text-xl text-nior-ink tablet:text-2xl">Penser — Construire — Réaliser.</p>
            </div>

            <div class="flex flex-wrap gap-3 laptop:justify-end">
              <Button to="/services" size="lg" variant="primary">Découvrir les services <span aria-hidden="true">→</span></Button>
              <Button to="/contact" size="lg" variant="outline">Me contacter</Button>
            </div>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>
