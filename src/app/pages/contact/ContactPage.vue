<template>
  <div class="bg-nior-night">
    <!-- En-tête -->
    <section class="border-b border-nior-border bg-nior-deep">
      <AppContainer>
        <header class="max-w-3xl py-12 tablet:py-16 laptop:py-20">
          <h1 class="max-w-3xl text-balance font-heading text-4xl leading-tight text-white tablet:text-5xl">
            Parlons de votre projet.
          </h1>
          <p class="mt-4 max-w-2xl text-base leading-7 text-slate-300 tablet:text-lg">
            Un site à créer, une question technique, l’envie d’apprendre ou de collaborer : décrivez-moi votre besoin
            et je reviens vers vous.
          </p>
          <p class="mt-4 text-sm leading-6 text-slate-400">
            Réponse sous 24 heures ouvrées, par e-mail ou WhatsApp. Basé à
            <strong class="font-semibold text-white">{{ contactInfo.location }}</strong>, collaborations à distance possibles.
          </p>
        </header>
      </AppContainer>
    </section>

    <section class="py-10 tablet:py-14 laptop:py-16" aria-label="Coordonnées et formulaire">
      <AppContainer>
        <!-- Choix rapide du motif (le formulaire lit déjà ?reason=) -->
        <nav class="mb-8 laptop:mb-10" aria-label="Choisir le motif du message">
          <p class="mb-3 text-sm font-semibold text-white">Vous venez pour…</p>
          <ul class="grid gap-3 tablet:grid-cols-3">
            <li v-for="choice in reasonChoices" :key="choice.reason">
              <RouterLink
                :to="{ path: route.path, query: { reason: choice.reason } }"
                replace
                class="block h-full rounded-card border p-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nior-cyan"
                :class="
                  activeReason === choice.reason
                    ? 'border-nior-cyan bg-white/10 text-white'
                    : 'border-nior-border text-slate-300 hover:border-slate-500 hover:text-white'
                "
                :aria-current="activeReason === choice.reason ? 'true' : undefined"
              >
                <span class="block font-heading text-base font-semibold">{{ choice.title }}</span>
                <span class="mt-1 block text-sm leading-5 text-slate-400">{{ choice.hint }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="grid items-start gap-10 laptop:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] laptop:gap-14">
          <aside class="min-w-0 space-y-10 laptop:pt-2" aria-label="Informations de contact">
            <!-- Déroulé -->
            <section aria-labelledby="next-steps-title">
              <h2 id="next-steps-title" class="font-heading text-2xl text-white">Et ensuite ?</h2>
              <ol class="mt-5 space-y-5">
                <li v-for="(step, index) in nextSteps" :key="step.title" class="flex gap-4">
                  <span
                    class="flex size-8 shrink-0 items-center justify-center rounded-full border border-nior-cyan/60 text-sm font-semibold text-nior-cyan"
                    aria-hidden="true"
                  >
                    {{ index + 1 }}
                  </span>
                  <div>
                    <p class="text-sm font-semibold text-white">{{ step.title }}</p>
                    <p class="mt-1 text-sm leading-6 text-slate-400">{{ step.text }}</p>
                  </div>
                </li>
              </ol>
            </section>

            <!-- Coordonnées directes -->
            <section aria-labelledby="direct-contact-title">
              <h2 id="direct-contact-title" class="font-heading text-2xl text-white">Contact direct</h2>
              <p class="mt-2 text-sm leading-6 text-slate-400">
                {{ contactInfo.name }} · Un échange direct vous convient mieux ?
              </p>

              <div class="mt-2 divide-y divide-white/10">
                <div class="py-5">
                  <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Téléphone</p>
                  <div class="mt-2 grid gap-1 text-sm font-medium text-white">
                    <a
                      v-for="phone in phoneCards"
                      :key="phone.internationalNumber"
                      class="w-fit transition hover:text-nior-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nior-cyan"
                      :href="`tel:${phone.internationalNumber}`"
                    >
                      {{ phone.displayNumber }}
                    </a>
                  </div>
                </div>
                <div class="py-5">
                  <ContactMethodCard
                    label="WhatsApp"
                    :value="contactInfo.whatsapp.displayNumber"
                    :href="whatsappHref()"
                    icon="whatsapp"
                    external
                  />
                </div>
                <div class="py-5">
                  <ContactMethodCard
                    label="Adresse e-mail"
                    :value="contactInfo.email"
                    :href="`mailto:${contactInfo.email}`"
                    icon="email"
                  />
                </div>
                <div class="py-5">
                  <ContactMethodCard label="Localisation" :value="contactInfo.location" icon="location" />
                </div>
              </div>

              <div v-if="socialCards.length" class="mt-4">
                <h3 class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Réseaux</h3>
                <div class="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  <ContactMethodCard
                    v-for="social in socialCards"
                    :key="social.network"
                    :label="social.network"
                    :value="social.url.replace(/^https:\/\//, '')"
                    :href="social.url"
                    :icon="social.icon"
                    external
                  />
                </div>
              </div>
            </section>
          </aside>

          <div class="min-w-0">
            <ContactForm />
            <p class="mt-4 text-xs leading-5 text-slate-400">
              Vos informations servent uniquement à vous répondre. Elles ne sont ni revendues ni partagées.
            </p>
          </div>
        </div>
      </AppContainer>
    </section>

    <!-- Bouton WhatsApp flottant -->
    <a
      :href="whatsappHref()"
      target="_blank"
      rel="noopener noreferrer"
      class="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <span aria-hidden="true">💬</span>
      WhatsApp
      <span class="sr-only">(s’ouvre dans un nouvel onglet)</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import AppContainer from '../../../shared/components/AppContainer.vue'
import ContactForm from './ContactForm.vue'
import ContactMethodCard from './ContactMethodCard.vue'
import { reasonFromQuery } from './contactForm.ts'
import { configuredSocialLinks, contactInfo, whatsappHref } from './contactInfo.ts'

const route = useRoute()
const activeReason = computed(() => reasonFromQuery(route.query.reason))

const reasonChoices = [
  { reason: 'project', title: 'Un projet web', hint: 'Site, application, refonte ou amélioration.' },
  { reason: 'learning', title: 'Apprendre', hint: 'Accompagnement, pratique, montée en compétences.' },
  { reason: 'collaboration', title: 'Collaborer', hint: 'Partenariat, mission ou projet commun.' },
] as const

const nextSteps = [
  { title: 'Je lis votre demande', text: 'Je vous réponds sous 24 heures ouvrées, par e-mail ou WhatsApp.' },
  { title: 'Nous échangeons', text: 'Un court appel gratuit pour clarifier votre besoin, vos contraintes et vos priorités.' },
  { title: 'Vous recevez une proposition', text: 'Un devis détaillé ou un programme d’accompagnement adapté.' },
]

const phoneCards = contactInfo.phones
const socialCards = configuredSocialLinks.map((social) => ({
  ...social,
  icon: social.network === 'GitHub' ? ('github' as const) : ('social' as const),
}))
</script>
