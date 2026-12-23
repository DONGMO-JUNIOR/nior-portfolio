<script setup lang="ts">
import { Select, Textarea } from '@/shared/components/ui'
import { useI18n } from 'vue-i18n'
import {
  learningDomainOptions,
  learningFormatOptions,
  learningLevelOptions,
  type ContactFormErrors,
  type ContactFormValues,
} from './contactForm'

defineOptions({ name: 'ContactLearningFields' })

const form = defineModel<ContactFormValues>('form', { required: true })

const props = defineProps<{
  errors: ContactFormErrors
}>()
const { t } = useI18n()

const fieldError = (field: keyof ContactFormValues): string | undefined => {
  const errorKey = props.errors[field]
  return errorKey ? t(`contact.validation.${errorKey}`) : undefined
}
</script>

<template>
  <div class="space-y-5">
    <div>
      <label for="contact-learning-domain" class="mb-2 block text-sm font-semibold text-slate-200">
        {{ t('contact.form.learningDomainLabel') }} <span aria-hidden="true">*</span>
      </label>
      <Select
        id="contact-learning-domain"
        v-model="form.learningDomain"
        name="learningDomain"
        required
        :aria-invalid="Boolean(fieldError('learningDomain'))"
        :aria-describedby="
          fieldError('learningDomain') ? 'contact-learning-domain-error' : undefined
        "
      >
        <option value="" disabled>{{ t('contact.form.learningDomainPlaceholder') }}</option>
        <option v-for="option in learningDomainOptions" :key="option.value" :value="option.value">
          {{ t(option.labelKey) }}
        </option>
      </Select>
      <p
        v-if="fieldError('learningDomain')"
        id="contact-learning-domain-error"
        class="mt-1 text-sm text-red-300"
        role="alert"
      >
        {{ fieldError('learningDomain') }}
      </p>
    </div>

    <div class="grid gap-5 tablet:grid-cols-2">
      <div>
        <label for="contact-learning-level" class="mb-2 block text-sm font-semibold text-slate-200">
          {{ t('contact.form.learningLevelLabel') }} <span aria-hidden="true">*</span>
        </label>
        <Select
          id="contact-learning-level"
          v-model="form.currentLevel"
          name="currentLevel"
          required
          :aria-invalid="Boolean(fieldError('currentLevel'))"
          :aria-describedby="
            fieldError('currentLevel') ? 'contact-learning-level-error' : undefined
          "
        >
          <option value="" disabled>{{ t('contact.form.learningLevelPlaceholder') }}</option>
          <option v-for="option in learningLevelOptions" :key="option.value" :value="option.value">
            {{ t(option.labelKey) }}
          </option>
        </Select>
        <p
          v-if="fieldError('currentLevel')"
          id="contact-learning-level-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('currentLevel') }}
        </p>
      </div>

      <div>
        <label
          for="contact-learning-format"
          class="mb-2 block text-sm font-semibold text-slate-200"
        >
          {{ t('contact.form.learningFormatLabel') }} <span aria-hidden="true">*</span>
        </label>
        <Select
          id="contact-learning-format"
          v-model="form.learningFormat"
          name="learningFormat"
          required
          :aria-invalid="Boolean(fieldError('learningFormat'))"
          :aria-describedby="
            fieldError('learningFormat') ? 'contact-learning-format-error' : undefined
          "
        >
          <option value="" disabled>{{ t('contact.form.learningFormatPlaceholder') }}</option>
          <option v-for="option in learningFormatOptions" :key="option.value" :value="option.value">
            {{ t(option.labelKey) }}
          </option>
        </Select>
        <p
          v-if="fieldError('learningFormat')"
          id="contact-learning-format-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('learningFormat') }}
        </p>
      </div>
    </div>

    <div>
      <label for="contact-learning-goal" class="mb-2 block text-sm font-semibold text-slate-200">
        {{ t('contact.form.learningGoalLabel') }} <span aria-hidden="true">*</span>
      </label>
      <Textarea
        id="contact-learning-goal"
        v-model="form.learningGoal"
        name="learningGoal"
        :rows="3"
        required
        :aria-invalid="Boolean(fieldError('learningGoal'))"
        :aria-describedby="fieldError('learningGoal') ? 'contact-learning-goal-error' : undefined"
      />
      <p
        v-if="fieldError('learningGoal')"
        id="contact-learning-goal-error"
        class="mt-1 text-sm text-red-300"
        role="alert"
      >
        {{ fieldError('learningGoal') }}
      </p>
    </div>
  </div>
</template>
