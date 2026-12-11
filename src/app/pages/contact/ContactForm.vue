<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { Button, Input, Select, Textarea } from '@/shared/components/ui';
import { contactInfo } from './contactInfo.ts';
import {
  buildContactMailto,
  collaborationTypeOptions,
  contactReasonOptions,
  createContactFormValues,
  isContactReason,
  learningDomainOptions,
  learningFormatOptions,
  learningLevelOptions,
  projectTypeOptions,
  reasonFromQuery,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from './contactForm.ts';
import { hasContactFormEndpoint, submitContactMessage } from './contactSubmission.ts';

defineOptions({ name: 'ContactForm' });

const route = useRoute();
const form = reactive(createContactFormValues(reasonFromQuery(route.query.reason)));
const errors = ref<ContactFormErrors>({});
const isSubmitting = ref(false);
const mailDraftHref = ref('');
const submissionError = ref('');
const submissionSuccess = ref('');
const hasSubmissionEndpoint = hasContactFormEndpoint;

const selectReason = (value: string): void => {
  if (isContactReason(value)) form.reason = value;
};

watch(
  () => route.query.reason,
  (reason) => selectReason(reasonFromQuery(reason)),
);

watch(
  () => form.reason,
  () => {
    form.projectType = '';
    form.learningDomain = '';
    form.currentLevel = '';
    form.learningFormat = '';
    form.learningGoal = '';
    form.collaborationType = '';
    errors.value = {};
    mailDraftHref.value = '';
    submissionError.value = '';
    submissionSuccess.value = '';
  },
);

const fieldError = (field: keyof ContactFormValues): string | undefined => errors.value[field];

const submitForm = async (): Promise<void> => {
  if (isSubmitting.value) return;
  submissionError.value = '';
  submissionSuccess.value = '';
  mailDraftHref.value = '';
  errors.value = validateContactForm(form);

  if (Object.keys(errors.value).length > 0) {
    submissionError.value = 'Vérifiez les champs signalés avant de continuer.';
    return;
  }

  if (!hasSubmissionEndpoint) {
    mailDraftHref.value = buildContactMailto(form, contactInfo.email);
    return;
  }

  isSubmitting.value = true;
  try {
    await submitContactMessage({ ...form });
    submissionSuccess.value = 'Votre demande a été transmise. Merci pour votre message.';
  } catch {
    submissionError.value = 'L’envoi a échoué. Vous pouvez me contacter directement par e-mail ou WhatsApp.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section
    class="contact-form rounded-card border border-nior-border bg-white/[0.04] p-5 text-white tablet:p-8"
    aria-labelledby="contact-form-title"
  >
    <header>
      <h2 id="contact-form-title" class="font-heading text-3xl text-white">Envoyez-moi un message</h2>
      <p class="mt-3 text-sm leading-6 text-slate-300">Décrivez votre besoin afin que je puisse mieux comprendre votre demande.</p>
      <p class="mt-2 text-xs leading-5 text-slate-400">Les champs marqués d’un astérisque sont obligatoires.</p>
    </header>

    <div
      v-if="!hasSubmissionEndpoint"
      class="mt-5 rounded-xl border border-nior-cyan/30 bg-nior-cyan/10 p-4 text-sm leading-6 text-slate-200"
    >
      L’envoi automatique n’est pas encore configuré. Après validation, vous pourrez ouvrir un e-mail prérempli et l’envoyer depuis votre messagerie.
    </div>

    <form class="mt-7 space-y-5" novalidate @submit.prevent="submitForm">
      <div>
        <label for="contact-reason" class="mb-2 block text-sm font-semibold text-slate-200">Quel est le motif de votre message ? <span aria-hidden="true">*</span></label>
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
        <p v-if="fieldError('reason')" id="contact-reason-error" class="mt-1 text-sm text-red-300" role="alert">
          {{ fieldError('reason') }}
        </p>
      </div>

      <div class="grid gap-5 tablet:grid-cols-2">
        <div>
          <label for="contact-name" class="mb-2 block text-sm font-semibold text-slate-200">Nom complet <span aria-hidden="true">*</span></label>
          <Input
            id="contact-name"
            v-model="form.fullName"
            name="name"
            autocomplete="name"
            required
            :aria-invalid="Boolean(fieldError('fullName'))"
            :aria-describedby="fieldError('fullName') ? 'contact-name-error' : undefined"
          />
          <p v-if="fieldError('fullName')" id="contact-name-error" class="mt-1 text-sm text-red-300" role="alert">
            {{ fieldError('fullName') }}
          </p>
        </div>

        <div>
          <label for="contact-email" class="mb-2 block text-sm font-semibold text-slate-200">Adresse e-mail <span aria-hidden="true">*</span></label>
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
          <p v-if="fieldError('email')" id="contact-email-error" class="mt-1 text-sm text-red-300" role="alert">
            {{ fieldError('email') }}
          </p>
        </div>
      </div>

      <div>
        <label for="contact-subject" class="mb-2 block text-sm font-semibold text-slate-200">Sujet <span aria-hidden="true">*</span></label>
        <Input
          id="contact-subject"
          v-model="form.subject"
          name="subject"
          required
          :aria-invalid="Boolean(fieldError('subject'))"
          :aria-describedby="fieldError('subject') ? 'contact-subject-error' : undefined"
        />
        <p v-if="fieldError('subject')" id="contact-subject-error" class="mt-1 text-sm text-red-300" role="alert">
          {{ fieldError('subject') }}
        </p>
      </div>

      <div v-if="form.reason === 'project'">
        <label for="contact-project-type" class="mb-2 block text-sm font-semibold text-slate-200">Type de projet <span aria-hidden="true">*</span></label>
        <Select
          id="contact-project-type"
          v-model="form.projectType"
          name="projectType"
          required
          :aria-invalid="Boolean(fieldError('projectType'))"
          :aria-describedby="fieldError('projectType') ? 'contact-project-type-error' : undefined"
        >
          <option value="" disabled>Sélectionnez un type de projet</option>
          <option v-for="option in projectTypeOptions" :key="option" :value="option">{{ option }}</option>
        </Select>
        <p v-if="fieldError('projectType')" id="contact-project-type-error" class="mt-1 text-sm text-red-300" role="alert">
          {{ fieldError('projectType') }}
        </p>
      </div>

      <template v-if="form.reason === 'learning'">
        <div>
          <label for="contact-learning-domain" class="mb-2 block text-sm font-semibold text-slate-200">Domaine souhaité <span aria-hidden="true">*</span></label>
          <Select
            id="contact-learning-domain"
            v-model="form.learningDomain"
            name="learningDomain"
            required
            :aria-invalid="Boolean(fieldError('learningDomain'))"
            :aria-describedby="fieldError('learningDomain') ? 'contact-learning-domain-error' : undefined"
          >
            <option value="" disabled>Sélectionnez un domaine</option>
            <option v-for="option in learningDomainOptions" :key="option" :value="option">{{ option }}</option>
          </Select>
          <p v-if="fieldError('learningDomain')" id="contact-learning-domain-error" class="mt-1 text-sm text-red-300" role="alert">
            {{ fieldError('learningDomain') }}
          </p>
        </div>

        <div class="grid gap-5 tablet:grid-cols-2">
          <div>
            <label for="contact-learning-level" class="mb-2 block text-sm font-semibold text-slate-200">Niveau actuel <span aria-hidden="true">*</span></label>
            <Select
              id="contact-learning-level"
              v-model="form.currentLevel"
              name="currentLevel"
              required
              :aria-invalid="Boolean(fieldError('currentLevel'))"
              :aria-describedby="fieldError('currentLevel') ? 'contact-learning-level-error' : undefined"
            >
              <option value="" disabled>Sélectionnez votre niveau</option>
              <option v-for="option in learningLevelOptions" :key="option" :value="option">{{ option }}</option>
            </Select>
            <p v-if="fieldError('currentLevel')" id="contact-learning-level-error" class="mt-1 text-sm text-red-300" role="alert">
              {{ fieldError('currentLevel') }}
            </p>
          </div>

          <div>
            <label for="contact-learning-format" class="mb-2 block text-sm font-semibold text-slate-200">Format souhaité <span aria-hidden="true">*</span></label>
            <Select
              id="contact-learning-format"
              v-model="form.learningFormat"
              name="learningFormat"
              required
              :aria-invalid="Boolean(fieldError('learningFormat'))"
              :aria-describedby="fieldError('learningFormat') ? 'contact-learning-format-error' : undefined"
            >
              <option value="" disabled>Sélectionnez un format</option>
              <option v-for="option in learningFormatOptions" :key="option" :value="option">{{ option }}</option>
            </Select>
            <p v-if="fieldError('learningFormat')" id="contact-learning-format-error" class="mt-1 text-sm text-red-300" role="alert">
              {{ fieldError('learningFormat') }}
            </p>
          </div>
        </div>

        <div>
          <label for="contact-learning-goal" class="mb-2 block text-sm font-semibold text-slate-200">Objectif d’apprentissage <span aria-hidden="true">*</span></label>
          <Textarea
            id="contact-learning-goal"
            v-model="form.learningGoal"
            name="learningGoal"
            :rows="3"
            required
            :aria-invalid="Boolean(fieldError('learningGoal'))"
            :aria-describedby="fieldError('learningGoal') ? 'contact-learning-goal-error' : undefined"
          />
          <p v-if="fieldError('learningGoal')" id="contact-learning-goal-error" class="mt-1 text-sm text-red-300" role="alert">
            {{ fieldError('learningGoal') }}
          </p>
        </div>
      </template>

      <div v-if="form.reason === 'collaboration'">
        <label for="contact-collaboration-type" class="mb-2 block text-sm font-semibold text-slate-200">Type de collaboration <span aria-hidden="true">*</span></label>
        <Select
          id="contact-collaboration-type"
          v-model="form.collaborationType"
          name="collaborationType"
          required
          :aria-invalid="Boolean(fieldError('collaborationType'))"
          :aria-describedby="fieldError('collaborationType') ? 'contact-collaboration-type-error' : undefined"
        >
          <option value="" disabled>Sélectionnez un type de collaboration</option>
          <option v-for="option in collaborationTypeOptions" :key="option" :value="option">{{ option }}</option>
        </Select>
        <p v-if="fieldError('collaborationType')" id="contact-collaboration-type-error" class="mt-1 text-sm text-red-300" role="alert">
          {{ fieldError('collaborationType') }}
        </p>
      </div>

      <div>
        <label for="contact-message" class="mb-2 block text-sm font-semibold text-slate-200">Message <span aria-hidden="true">*</span></label>
        <Textarea
          id="contact-message"
          v-model="form.message"
          name="message"
          :rows="5"
          required
          :aria-invalid="Boolean(fieldError('message'))"
          :aria-describedby="fieldError('message') ? 'contact-message-error' : undefined"
        />
        <p v-if="fieldError('message')" id="contact-message-error" class="mt-1 text-sm text-red-300" role="alert">
          {{ fieldError('message') }}
        </p>
      </div>

      <p v-if="submissionError" class="rounded-lg bg-red-950/60 p-3 text-sm text-red-200" role="alert">
        {{ submissionError }}
      </p>
      <p v-if="submissionSuccess" class="rounded-lg bg-emerald-950/60 p-3 text-sm text-emerald-200" role="status">
        {{ submissionSuccess }}
      </p>

      <div v-if="mailDraftHref" class="rounded-xl border border-nior-cyan/30 bg-nior-cyan/10 p-4" role="status">
        <p class="text-sm leading-6 text-slate-200">
          Aucun service d’envoi n’est configuré. Le message n’a pas été envoyé ; ouvrez le brouillon ci-dessous et envoyez-le depuis votre messagerie.
        </p>
        <a
          class="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-nior-primary px-5 py-2 text-sm font-heading font-semibold text-white transition hover:bg-nior-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nior-cyan"
          :href="mailDraftHref"
        >
          Ouvrir l’e-mail prérempli
        </a>
      </div>

      <Button type="submit" variant="primary" size="lg" :loading="isSubmitting" :disabled="isSubmitting">
        {{ hasSubmissionEndpoint ? 'Envoyer ma demande' : 'Préparer un e-mail' }}
      </Button>
    </form>
  </section>
</template>

<style scoped>
.contact-form :deep(input),
.contact-form :deep(select),
.contact-form :deep(textarea) {
  background-color: rgb(255 255 255 / 0.06) !important;
  color: #fff !important;
  border: 1px solid rgb(148 163 184 / 0.35) !important;
}

.contact-form :deep(textarea) {
  border-radius: 1rem !important;
}

.contact-form :deep(input::placeholder),
.contact-form :deep(textarea::placeholder) {
  color: rgb(148 163 184) !important;
}

.contact-form :deep(input:focus),
.contact-form :deep(select:focus),
.contact-form :deep(textarea:focus) {
  border-color: rgb(34 211 238) !important;
  outline: none;
  box-shadow: 0 0 0 3px rgb(34 211 238 / 0.2);
}

.contact-form :deep(input[aria-invalid='true']),
.contact-form :deep(select[aria-invalid='true']),
.contact-form :deep(textarea[aria-invalid='true']) {
  border-color: rgb(252 165 165) !important;
}

.contact-form :deep(select option) {
  background-color: #111827;
  color: #fff;
}
</style>
