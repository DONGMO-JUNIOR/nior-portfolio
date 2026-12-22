<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Button, Input, Select, Textarea } from '@/shared/components/ui'
import ContactLearningFields from './ContactLearningFields.vue'
import { contactInfo } from './contactInfo.ts'
import {
  buildContactMailto,
  collaborationTypeOptions,
  contactReasonOptions,
  createContactFormValues,
  isContactReason,
  projectTypeOptions,
  reasonFromQuery,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from './contactForm.ts'
import { hasContactFormEndpoint, submitContactMessage } from './contactSubmission.ts'

defineOptions({ name: 'ContactForm' })

const route = useRoute()
const { t } = useI18n()
const form = reactive(createContactFormValues(reasonFromQuery(route.query.reason)))
const errors = ref<ContactFormErrors>({})
const isSubmitting = ref(false)
const mailDraftHref = ref('')
const submissionError = ref('')
const submissionSuccess = ref('')
const hasSubmissionEndpoint = hasContactFormEndpoint

const selectReason = (value: string): void => {
  if (isContactReason(value)) form.reason = value
}

watch(
  () => route.query.reason,
  (reason) => selectReason(reasonFromQuery(reason)),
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
    mailDraftHref.value = ''
    submissionError.value = ''
    submissionSuccess.value = ''
  },
)

const fieldError = (field: keyof ContactFormValues): string | undefined => errors.value[field]

const submitForm = async (): Promise<void> => {
  if (isSubmitting.value) return
  submissionError.value = ''
  submissionSuccess.value = ''
  mailDraftHref.value = ''
  errors.value = validateContactForm(form)

  if (Object.keys(errors.value).length > 0) {
    submissionError.value = t('contact.validation.formErrorSummary')
    return
  }

  if (!hasSubmissionEndpoint) {
    mailDraftHref.value = buildContactMailto(form, contactInfo.email)
    return
  }

  isSubmitting.value = true
  try {
    await submitContactMessage({ ...form })
    submissionSuccess.value = t('contact.validation.submitSuccess')
  } catch {
    submissionError.value = t('contact.validation.submitError')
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

    <div
      v-if="!hasSubmissionEndpoint"
      class="mt-5 rounded-xl border border-nior-cyan/30 bg-nior-cyan/10 p-4 text-sm leading-6 text-slate-200"
    >
      {{ t('contact.form.noEndpointBanner') }}
    </div>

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
            {{ option.label }}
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
          <option v-for="option in projectTypeOptions" :key="option" :value="option">
            {{ option }}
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
          <option v-for="option in collaborationTypeOptions" :key="option" :value="option">
            {{ option }}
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

      <div
        v-if="mailDraftHref"
        class="rounded-xl border border-nior-cyan/30 bg-nior-cyan/10 p-4"
        role="status"
      >
        <p class="text-sm leading-6 text-slate-200">
          {{ t('contact.form.mailDraftNotice') }}
        </p>
        <a
          class="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-nior-primary px-5 py-2 text-sm font-heading font-semibold text-white transition hover:bg-nior-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nior-cyan"
          :href="mailDraftHref"
        >
          {{ t('contact.form.openMailDraft') }}
        </a>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        :loading="isSubmitting"
        :disabled="isSubmitting"
      >
        {{
          hasSubmissionEndpoint ? t('contact.form.submitEndpoint') : t('contact.form.submitMailto')
        }}
      </Button>
    </form>
  </section>
</template>
