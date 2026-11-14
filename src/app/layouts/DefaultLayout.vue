<template>
  <header class="border-b border-base-300 bg-base-100">
    <div class="navbar mx-auto max-w-6xl px-6">
      <RouterLink class="text-xl font-semibold" to="/">NIOR Vue Starter</RouterLink>
      <nav class="ml-auto flex gap-4" aria-label="Navigation principale">
        <RouterLink class="link link-hover" to="/">Accueil</RouterLink>
        <RouterLink class="link link-hover" to="/about">À propos</RouterLink>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-6 py-12">
    <RouterView />
  </main>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>
