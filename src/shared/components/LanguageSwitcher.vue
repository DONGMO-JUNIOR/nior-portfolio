<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check, ChevronDown, Globe } from 'lucide-vue-next'
import { PopoverClose, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'

import { setLocale, SUPPORTED_LOCALES, type SupportedLocale } from '@/app/i18n'

defineOptions({ name: 'LanguageSwitcher' })

const { locale, t } = useI18n()
const isOpen = ref(false)
const announcement = ref('')

const languageLabels: Record<SupportedLocale, string> = {
  en: 'English',
  fr: 'Français',
}

const currentLabel = computed(
  () => languageLabels[locale.value as SupportedLocale] ?? languageLabels.en,
)
const triggerAriaLabel = computed(() =>
  t('common.language.changeLanguage', { locale: currentLabel.value }),
)
const menuAriaLabel = computed(() => t('common.language.selectLanguage'))

const selectLanguage = (language: SupportedLocale): void => {
  if (locale.value === language) return
  setLocale(language)
  announcement.value = `${languageLabels[language]} — ${t('common.language.selected')}`
}
</script>

<template>
  <div class="relative inline-flex items-center">
    <PopoverRoot v-model:open="isOpen">
      <PopoverTrigger as-child>
        <button
          type="button"
          class="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-nior-border bg-nior-card/80 px-3.5 py-1.5 text-sm font-medium text-nior-ink transition hover:border-nior-cyan/60 hover:text-nior-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nior-cyan active:scale-[0.98]"
          :aria-label="triggerAriaLabel"
          :aria-expanded="isOpen"
          aria-haspopup="dialog"
        >
          <Globe class="size-4 shrink-0 text-nior-cyan" aria-hidden="true" />
          <span>{{ currentLabel }}</span>
          <ChevronDown
            class="size-3.5 shrink-0 text-nior-muted transition-transform duration-200"
            :class="{ 'rotate-180': isOpen }"
            aria-hidden="true"
          />
        </button>
      </PopoverTrigger>

      <PopoverPortal>
        <PopoverContent
          align="end"
          :side-offset="8"
          class="z-70 w-44 rounded-2xl border border-nior-border bg-nior-card p-1.5 shadow-xl shadow-black/40 focus:outline-none"
          :aria-label="menuAriaLabel"
        >
          <div class="flex flex-col gap-1" role="group" :aria-label="menuAriaLabel">
            <PopoverClose v-for="language in SUPPORTED_LOCALES" :key="language" as-child>
              <button
                type="button"
                class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nior-cyan"
                :class="
                  locale === language
                    ? 'bg-nior-cyan/15 font-semibold text-nior-cyan'
                    : 'text-nior-body hover:bg-white/5 hover:text-nior-ink'
                "
                :aria-pressed="locale === language"
                @click="selectLanguage(language)"
              >
                <span>{{ languageLabels[language] }}</span>
                <Check v-if="locale === language" class="size-4 shrink-0" aria-hidden="true" />
              </button>
            </PopoverClose>
          </div>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>

    <span class="sr-only" aria-live="polite">{{ announcement }}</span>
  </div>
</template>
