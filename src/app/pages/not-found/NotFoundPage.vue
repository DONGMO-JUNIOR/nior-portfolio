<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

import AppContainer from '../../../shared/components/AppContainer.vue'
const { t } = useI18n()
</script>

<template>
  <section class="bg-nior-white">
    <AppContainer>
      <div class="space-y-5 py-24">
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-nior-blue">
          {{ t('notFound.eyebrow') }}
        </p>
        <h1 class="text-4xl font-bold text-nior-deep">{{ t('notFound.title') }}</h1>
        <RouterLink
          class="inline-block text-sm font-semibold text-nior-blue hover:text-nior-deep"
          to="/"
        >
          {{ t('notFound.backHome') }}
        </RouterLink>
      </div>
    </AppContainer>
  </section>
</template>
