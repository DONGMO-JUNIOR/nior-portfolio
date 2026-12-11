<script setup lang="ts">
import { RouterLink } from 'vue-router'

import AppContainer from '../../../shared/components/AppContainer.vue'
</script>

<template>
  <section class="bg-nior-white">
    <AppContainer>
      <div class="space-y-5 py-24">
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-nior-blue">Erreur 404</p>
        <h1 class="text-4xl font-bold text-nior-deep">Page introuvable</h1>
        <RouterLink class="inline-block text-sm font-semibold text-nior-blue hover:text-nior-deep" to="/">
          Retour à l’accueil
        </RouterLink>
      </div>
    </AppContainer>
  </section>
</template>

