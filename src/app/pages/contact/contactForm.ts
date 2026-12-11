export const contactReasonOptions = [
  { value: 'project', label: "J'ai un projet web." },
  { value: 'learning', label: 'Je souhaite apprendre ou progresser.' },
  { value: 'collaboration', label: 'Je souhaite collaborer.' },
  { value: 'other', label: 'Autre demande.' },
] as const;

export type ContactReason = (typeof contactReasonOptions)[number]['value'];

export interface ContactFormValues {
  reason: ContactReason;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  projectType: string;
  learningDomain: string;
  currentLevel: string;
  learningFormat: string;
  learningGoal: string;
  collaborationType: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export const projectTypeOptions = [
  'Application web',
  'Site WordPress',
  'Boutique PrestaShop',
  'Amélioration d’un site ou d’une application existante',
  'Autre projet',
];

export const learningDomainOptions = [
  'Frontend',
  'WordPress',
  'Outils du développeur',
  'Projets pratiques',
  'Initiation DevOps',
  'Autre domaine',
];

export const learningLevelOptions = [
  'Débutant',
  'Connaissances de base',
  'Intermédiaire',
  'Je ne sais pas encore',
];

export const learningFormatOptions = ['Individuel', 'Petit groupe', 'À discuter'];

export const collaborationTypeOptions = [
  'Partenariat',
  'Collaboration sur un projet',
  'Opportunité professionnelle',
  'Autre collaboration',
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isContactReason = (value: unknown): value is ContactReason =>
  typeof value === 'string' && contactReasonOptions.some((option) => option.value === value);

export const reasonFromQuery = (value: unknown): ContactReason => {
  const queryValue = Array.isArray(value) ? value[0] : value;
  return isContactReason(queryValue) ? queryValue : 'other';
};

export const createContactFormValues = (reason: ContactReason): ContactFormValues => ({
  reason,
  fullName: '',
  email: '',
  subject: '',
  message: '',
  projectType: '',
  learningDomain: '',
  currentLevel: '',
  learningFormat: '',
  learningGoal: '',
  collaborationType: '',
});

export const validateContactForm = (form: ContactFormValues): ContactFormErrors => {
  const errors: ContactFormErrors = {};
  if (!form.fullName.trim()) errors.fullName = 'Indiquez votre nom complet.';
  if (!form.email.trim()) errors.email = 'Indiquez votre adresse e-mail.';
  else if (!emailPattern.test(form.email.trim())) errors.email = 'Vérifiez le format de votre adresse e-mail.';
  if (!form.subject.trim()) errors.subject = 'Indiquez le sujet de votre demande.';
  if (!form.message.trim()) errors.message = 'Rédigez votre message.';

  if (form.reason === 'project' && !form.projectType) {
    errors.projectType = 'Choisissez le type de projet.';
  }
  if (form.reason === 'learning') {
    if (!form.learningDomain) errors.learningDomain = 'Choisissez un domaine d’apprentissage.';
    if (!form.currentLevel) errors.currentLevel = 'Indiquez votre niveau actuel.';
    if (!form.learningFormat) errors.learningFormat = 'Choisissez un format ou indiquez que vous souhaitez en discuter.';
    if (!form.learningGoal.trim()) errors.learningGoal = 'Précisez votre objectif d’apprentissage.';
  }
  if (form.reason === 'collaboration' && !form.collaborationType) {
    errors.collaborationType = 'Choisissez le type de collaboration.';
  }

  return errors;
};

export const buildContactMailto = (form: ContactFormValues, recipient: string): string => {
  const reasonLabel = contactReasonOptions.find((option) => option.value === form.reason)?.label ?? 'Autre demande.';
  const details: string[] = [
    `Nom : ${form.fullName.trim()}`,
    `E-mail : ${form.email.trim()}`,
    `Motif : ${reasonLabel}`,
  ];

  if (form.reason === 'project' && form.projectType) details.push(`Type de projet : ${form.projectType}`);
  if (form.reason === 'learning') {
    details.push(`Domaine souhaité : ${form.learningDomain}`);
    details.push(`Niveau actuel : ${form.currentLevel}`);
    details.push(`Format souhaité : ${form.learningFormat}`);
    details.push(`Objectif d’apprentissage : ${form.learningGoal.trim()}`);
  }
  if (form.reason === 'collaboration' && form.collaborationType) {
    details.push(`Type de collaboration : ${form.collaborationType}`);
  }

  details.push('', form.message.trim());
  const query = new URLSearchParams({ subject: form.subject.trim(), body: details.join('\n') });
  return `mailto:${recipient}?${query.toString()}`;
};
