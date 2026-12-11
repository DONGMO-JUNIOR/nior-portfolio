<script setup lang="ts">
import SiteHeader from '../../shared/components/SiteHeader.vue'
import SiteFooter from '../../shared/components/SiteFooter.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />

    <main class="flex-1">
      <RouterView />
    </main>

    <SiteFooter />
  </div>
</template>
