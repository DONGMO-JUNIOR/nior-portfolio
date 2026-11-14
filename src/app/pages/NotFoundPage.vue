<template>
  <section class="space-y-4">
    <p class="text-sm font-medium text-error">Erreur 404</p>
    <h1 class="text-3xl font-bold">Page introuvable</h1>
    <RouterLink class="link link-primary" to="/">Retour à l’accueil</RouterLink>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
