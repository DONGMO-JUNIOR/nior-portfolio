<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { SkillCategory } from './skillsData'

defineOptions({ name: 'SkillCategoryCard' })

const props = defineProps<{ category: SkillCategory }>()
const { t } = useI18n()

const hasDetails = computed(() =>
  props.category.technologies.some((technology) => technology.detail),
)
</script>

<template>
  <article class="h-full rounded-2xl border border-nior-border bg-nior-card p-6 tablet:p-7">
    <h2 class="font-heading text-2xl text-nior-ink">{{ category.title }}</h2>
    <p class="mt-4 text-sm leading-7 text-nior-muted">{{ category.description }}</p>

    <ul
      v-if="hasDetails"
      class="mt-6 grid gap-4 tablet:grid-cols-2"
      :aria-label="t('skills.toolsAria', { title: category.title })"
    >
      <li
        v-for="technology in category.technologies"
        :key="technology.name"
        class="min-w-0 border-l border-nior-cyan/50 pl-3"
      >
        <p class="font-semibold text-nior-ink">{{ technology.name }}</p>
        <p v-if="technology.detail" class="mt-1 text-xs leading-5 text-nior-muted">
          {{ technology.detail }}
        </p>
      </li>
    </ul>

    <ul
      v-else
      class="mt-6 flex flex-wrap gap-2"
      :aria-label="t('skills.techAria', { title: category.title })"
    >
      <li
        v-for="technology in category.technologies"
        :key="technology.name"
        class="rounded-full border border-nior-ink/20 px-3 py-1.5 text-xs font-medium text-nior-body"
      >
        {{ technology.name }}
      </li>
    </ul>
  </article>
</template>
