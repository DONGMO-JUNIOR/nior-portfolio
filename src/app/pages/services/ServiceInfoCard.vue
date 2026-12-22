<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { ServiceInfoCardData } from './servicesData'

defineOptions({ name: 'ServiceInfoCard' })

withDefaults(defineProps<{ card: ServiceInfoCardData; headingTag?: 'h3' | 'h4' }>(), {
  headingTag: 'h3',
})
const { t } = useI18n()
</script>

<template>
  <article class="h-full rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-7">
    <component :is="headingTag" class="font-heading text-2xl leading-snug text-nior-ink">
      {{ card.title }}
    </component>
    <p class="mt-4 text-sm leading-7 text-nior-body">{{ card.description }}</p>

    <div v-if="card.points?.length" class="mt-5">
      <p
        v-if="card.pointLabel"
        class="text-xs font-semibold uppercase tracking-[0.16em] text-nior-muted"
      >
        {{ card.pointLabel }}
      </p>
      <ul class="mt-3 grid gap-2 text-sm text-nior-body">
        <li v-for="point in card.points" :key="point" class="flex gap-2">
          <span class="mt-2 size-1.5 shrink-0 rounded-full bg-nior-cyan" aria-hidden="true" />
          <span>{{ point }}</span>
        </li>
      </ul>
    </div>

    <ul
      v-if="card.tags?.length"
      class="mt-6 flex flex-wrap gap-2"
      :aria-label="t('services.cardTagsAria', { title: card.title })"
    >
      <li
        v-for="tag in card.tags"
        :key="tag"
        class="rounded-full border border-nior-ink/20 px-3 py-1.5 text-xs font-medium text-nior-body"
      >
        {{ tag }}
      </li>
    </ul>
  </article>
</template>
