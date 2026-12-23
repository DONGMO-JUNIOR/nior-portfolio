<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { Button, Input, Select, Textarea } from '@/shared/components/ui'
import ContactLearningFields from './ContactLearningFields.vue'
import {
  collaborationTypeOptions,
  contactReasonOptions,
  createContactFormValues,
  findOptionLabelKey,
  isContactReason,
  learningDomainOptions,
  learningFormatOptions,
  learningLevelOptions,
  projectTypeOptions,
  reasonFromQuery,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type ContactOption,
} from './contactForm.ts'
import {
  ContactSubmissionError,
  submitContactMessage,
  type ContactSubmissionPayload,
} from './contactSubmission.ts'

defineOptions({ name: 'ContactForm' })

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const form = reactive(createContactFormValues(reasonFromQuery(route.query.reason)))
const errors = ref<ContactFormErrors>({})
const isSubmitting = ref(false)
const submissionError = ref('')
const submissionSuccess = ref('')

const selectReason = (value: string): void => {
  if (!isContactReason(value)) return
  if (form.reason !== value) {
    form.reason = value
  }
  if (route.query.reason !== value) {
    void router.replace({
      path: route.path,
      query: { ...route.query, reason: value },
    })
  }
}

watch(
  () => route.query.reason,
  (reason) => {
    const nextReason = reasonFromQuery(reason)
    if (form.reason !== nextReason) {
      form.reason = nextReason
    }
  },
)

watch(
  () => form.reason,
  () => {
    form.projectType = ''
    form.learningDomain = ''
    form.currentLevel = ''
    form.learningFormat = ''
    form.learningGoal = ''
    form.collaborationType = ''
    errors.value = {}
    submissionError.value = ''
    submissionSuccess.value = ''
  },
)

const fieldError = (field: keyof ContactFormValues): string | undefined => {
  const errorKey = errors.value[field]
  return errorKey ? t(`contact.validation.${errorKey}`) : undefined
}

const translateOption = (options: readonly ContactOption[], value: string): string => {
  const key = findOptionLabelKey(options, value)
  return key ? t(key) : value
}

const buildSubmissionPayload = (): ContactSubmissionPayload => {
  const payload: ContactSubmissionPayload = {
    name: form.fullName,
    email: form.email,
    subject: form.subject,
    message: form.message,
    reason: t(`contact.form.reasons.${form.reason}`),
  }

  if (form.reason === 'project' && form.projectType) {
    payload.projectType = translateOption(projectTypeOptions, form.projectType)
  }

  if (form.reason === 'learning') {
    payload.learningDomain = translateOption(learningDomainOptions, form.learningDomain)
    payload.currentLevel = translateOption(learningLevelOptions, form.currentLevel)
    payload.learningFormat = translateOption(learningFormatOptions, form.learningFormat)
    payload.learningGoal = form.learningGoal
  }

  if (form.reason === 'collaboration' && form.collaborationType) {
    payload.collaborationType = translateOption(collaborationTypeOptions, form.collaborationType)
  }

  return payload
}

const submitForm = async (): Promise<void> => {
  if (isSubmitting.value) return
  submissionError.value = ''
  submissionSuccess.value = ''
  errors.value = validateContactForm(form)

  if (Object.keys(errors.value).length > 0) {
    submissionError.value = t('contact.validation.formErrorSummary')
    return
  }

  isSubmitting.value = true
  try {
    await submitContactMessage(buildSubmissionPayload())
    Object.assign(form, createContactFormValues(form.reason))
    submissionSuccess.value = t('contact.validation.submitSuccess')
  } catch (error) {
    if (error instanceof ContactSubmissionError && error.code === 'missing_key') {
      submissionError.value = t('contact.validation.missingAccessKey')
    } else if (error instanceof ContactSubmissionError && error.code === 'network_error') {
      submissionError.value = t('contact.validation.networkError')
    } else {
      submissionError.value = t('contact.validation.submitError')
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section
    class="rounded-card border border-nior-border bg-white/[0.04] p-5 text-white tablet:p-8"
    aria-labelledby="contact-form-title"
  >
    <header>
      <h2 id="contact-form-title" class="font-heading text-3xl text-white">
        {{ t('contact.form.title') }}
      </h2>
      <p class="mt-3 text-sm leading-6 text-slate-300">{{ t('contact.form.subtitle') }}</p>
      <p class="mt-2 text-xs leading-5 text-slate-400">{{ t('contact.form.requiredNote') }}</p>
    </header>

    <form class="mt-7 space-y-5" novalidate @submit.prevent="submitForm">
      <div>
        <label for="contact-reason" class="mb-2 block text-sm font-semibold text-slate-200"
          >{{ t('contact.form.reasonLabel') }} <span aria-hidden="true">*</span></label
        >
        <Select
          id="contact-reason"
          :model-value="form.reason"
          name="reason"
          required
          :aria-invalid="Boolean(fieldError('reason'))"
          :aria-describedby="fieldError('reason') ? 'contact-reason-error' : undefined"
          @update:model-value="selectReason"
        >
          <option v-for="option in contactReasonOptions" :key="option.value" :value="option.value">
            {{ t(option.labelKey) }}
          </option>
        </Select>
        <p
          v-if="fieldError('reason')"
          id="contact-reason-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('reason') }}
        </p>
      </div>

      <div class="grid gap-5 tablet:grid-cols-2">
        <div>
          <label for="contact-name" class="mb-2 block text-sm font-semibold text-slate-200"
            >{{ t('contact.form.fullNameLabel') }} <span aria-hidden="true">*</span></label
          >
          <Input
            id="contact-name"
            v-model="form.fullName"
            name="name"
            autocomplete="name"
            required
            :aria-invalid="Boolean(fieldError('fullName'))"
            :aria-describedby="fieldError('fullName') ? 'contact-name-error' : undefined"
          />
          <p
            v-if="fieldError('fullName')"
            id="contact-name-error"
            class="mt-1 text-sm text-red-300"
            role="alert"
          >
            {{ fieldError('fullName') }}
          </p>
        </div>

        <div>
          <label for="contact-email" class="mb-2 block text-sm font-semibold text-slate-200"
            >{{ t('contact.form.emailLabel') }} <span aria-hidden="true">*</span></label
          >
          <Input
            id="contact-email"
            v-model="form.email"
            type="email"
            name="email"
            autocomplete="email"
            required
            :aria-invalid="Boolean(fieldError('email'))"
            :aria-describedby="fieldError('email') ? 'contact-email-error' : undefined"
          />
          <p
            v-if="fieldError('email')"
            id="contact-email-error"
            class="mt-1 text-sm text-red-300"
            role="alert"
          >
            {{ fieldError('email') }}
          </p>
        </div>
      </div>

      <div>
        <label for="contact-subject" class="mb-2 block text-sm font-semibold text-slate-200"
          >{{ t('contact.form.subjectLabel') }} <span aria-hidden="true">*</span></label
        >
        <Input
          id="contact-subject"
          v-model="form.subject"
          name="subject"
          required
          :aria-invalid="Boolean(fieldError('subject'))"
          :aria-describedby="fieldError('subject') ? 'contact-subject-error' : undefined"
        />
        <p
          v-if="fieldError('subject')"
          id="contact-subject-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('subject') }}
        </p>
      </div>

      <div v-if="form.reason === 'project'">
        <label for="contact-project-type" class="mb-2 block text-sm font-semibold text-slate-200"
          >{{ t('contact.form.projectTypeLabel') }} <span aria-hidden="true">*</span></label
        >
        <Select
          id="contact-project-type"
          v-model="form.projectType"
          name="projectType"
          required
          :aria-invalid="Boolean(fieldError('projectType'))"
          :aria-describedby="fieldError('projectType') ? 'contact-project-type-error' : undefined"
        >
          <option value="" disabled>{{ t('contact.form.projectTypePlaceholder') }}</option>
          <option v-for="option in projectTypeOptions" :key="option.value" :value="option.value">
            {{ t(option.labelKey) }}
          </option>
        </Select>
        <p
          v-if="fieldError('projectType')"
          id="contact-project-type-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('projectType') }}
        </p>
      </div>

      <ContactLearningFields
        v-if="form.reason === 'learning'"
        v-model:form="form"
        :errors="errors"
      />

      <div v-if="form.reason === 'collaboration'">
        <label
          for="contact-collaboration-type"
          class="mb-2 block text-sm font-semibold text-slate-200"
          >{{ t('contact.form.collaborationTypeLabel') }} <span aria-hidden="true">*</span></label
        >
        <Select
          id="contact-collaboration-type"
          v-model="form.collaborationType"
          name="collaborationType"
          required
          :aria-invalid="Boolean(fieldError('collaborationType'))"
          :aria-describedby="
            fieldError('collaborationType') ? 'contact-collaboration-type-error' : undefined
          "
        >
          <option value="" disabled>{{ t('contact.form.collaborationTypePlaceholder') }}</option>
          <option
            v-for="option in collaborationTypeOptions"
            :key="option.value"
            :value="option.value"
          >
            {{ t(option.labelKey) }}
          </option>
        </Select>
        <p
          v-if="fieldError('collaborationType')"
          id="contact-collaboration-type-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('collaborationType') }}
        </p>
      </div>

      <div>
        <label for="contact-message" class="mb-2 block text-sm font-semibold text-slate-200"
          >{{ t('contact.form.messageLabel') }} <span aria-hidden="true">*</span></label
        >
        <Textarea
          id="contact-message"
          v-model="form.message"
          name="message"
          :rows="5"
          required
          :aria-invalid="Boolean(fieldError('message'))"
          :aria-describedby="fieldError('message') ? 'contact-message-error' : undefined"
        />
        <p
          v-if="fieldError('message')"
          id="contact-message-error"
          class="mt-1 text-sm text-red-300"
          role="alert"
        >
          {{ fieldError('message') }}
        </p>
      </div>

      <p
        v-if="submissionError"
        class="rounded-lg bg-red-950/60 p-3 text-sm text-red-200"
        role="alert"
      >
        {{ submissionError }}
      </p>
      <p
        v-if="submissionSuccess"
        class="rounded-lg bg-emerald-950/60 p-3 text-sm text-emerald-200"
        role="status"
      >
        {{ submissionSuccess }}
      </p>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        :loading="isSubmitting"
        :disabled="isSubmitting"
      >
        {{ isSubmitting ? t('contact.form.submitting') : t('contact.form.submit') }}
      </Button>
    </form>
  </section>
</template>
