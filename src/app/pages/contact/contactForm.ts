export const contactReasonOptions = [
  { value: 'project', labelKey: 'contact.form.reasons.project' },
  { value: 'learning', labelKey: 'contact.form.reasons.learning' },
  { value: 'collaboration', labelKey: 'contact.form.reasons.collaboration' },
  { value: 'other', labelKey: 'contact.form.reasons.other' },
] as const

export type ContactReason = (typeof contactReasonOptions)[number]['value']

export interface ContactFormValues {
  reason: ContactReason
  fullName: string
  email: string
  subject: string
  message: string
  projectType: string
  learningDomain: string
  currentLevel: string
  learningFormat: string
  learningGoal: string
  collaborationType: string
}

export type ContactFormErrorKey =
  | 'fullNameRequired'
  | 'emailRequired'
  | 'emailInvalid'
  | 'subjectRequired'
  | 'messageRequired'
  | 'projectTypeRequired'
  | 'learningDomainRequired'
  | 'currentLevelRequired'
  | 'learningFormatRequired'
  | 'learningGoalRequired'
  | 'collaborationTypeRequired'

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, ContactFormErrorKey>>

export interface ContactOption {
  value: string
  labelKey: string
}

export const findOptionLabelKey = (
  options: readonly ContactOption[],
  value: string,
): string | undefined => options.find((option) => option.value === value)?.labelKey

export const projectTypeOptions: readonly ContactOption[] = [
  { value: 'webApplication', labelKey: 'contact.form.projectTypes.webApplication' },
  { value: 'wordpressWebsite', labelKey: 'contact.form.projectTypes.wordpressWebsite' },
  { value: 'prestashopStore', labelKey: 'contact.form.projectTypes.prestashopStore' },
  {
    value: 'existingSiteImprovement',
    labelKey: 'contact.form.projectTypes.existingSiteImprovement',
  },
  { value: 'otherProject', labelKey: 'contact.form.projectTypes.otherProject' },
]

export const learningDomainOptions: readonly ContactOption[] = [
  { value: 'frontend', labelKey: 'contact.form.learningDomains.frontend' },
  { value: 'wordpress', labelKey: 'contact.form.learningDomains.wordpress' },
  { value: 'developerTools', labelKey: 'contact.form.learningDomains.developerTools' },
  { value: 'handsOnProjects', labelKey: 'contact.form.learningDomains.handsOnProjects' },
  { value: 'devopsIntro', labelKey: 'contact.form.learningDomains.devopsIntro' },
  { value: 'otherDomain', labelKey: 'contact.form.learningDomains.otherDomain' },
]

export const learningLevelOptions: readonly ContactOption[] = [
  { value: 'beginner', labelKey: 'contact.form.learningLevels.beginner' },
  { value: 'basicKnowledge', labelKey: 'contact.form.learningLevels.basicKnowledge' },
  { value: 'intermediate', labelKey: 'contact.form.learningLevels.intermediate' },
  { value: 'notSureYet', labelKey: 'contact.form.learningLevels.notSureYet' },
]

export const learningFormatOptions: readonly ContactOption[] = [
  { value: 'oneOnOne', labelKey: 'contact.form.learningFormats.oneOnOne' },
  { value: 'smallGroup', labelKey: 'contact.form.learningFormats.smallGroup' },
  { value: 'toBeDiscussed', labelKey: 'contact.form.learningFormats.toBeDiscussed' },
]

export const collaborationTypeOptions: readonly ContactOption[] = [
  { value: 'partnership', labelKey: 'contact.form.collaborationTypes.partnership' },
  {
    value: 'projectCollaboration',
    labelKey: 'contact.form.collaborationTypes.projectCollaboration',
  },
  {
    value: 'professionalOpportunity',
    labelKey: 'contact.form.collaborationTypes.professionalOpportunity',
  },
  { value: 'otherCollaboration', labelKey: 'contact.form.collaborationTypes.otherCollaboration' },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isContactReason = (value: unknown): value is ContactReason =>
  typeof value === 'string' && contactReasonOptions.some((option) => option.value === value)

export const reasonFromQuery = (value: unknown): ContactReason => {
  const queryValue = Array.isArray(value) ? value[0] : value
  return isContactReason(queryValue) ? queryValue : 'other'
}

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
})

export const validateContactForm = (form: ContactFormValues): ContactFormErrors => {
  const errors: ContactFormErrors = {}
  if (!form.fullName.trim()) errors.fullName = 'fullNameRequired'
  if (!form.email.trim()) errors.email = 'emailRequired'
  else if (!emailPattern.test(form.email.trim())) errors.email = 'emailInvalid'
  if (!form.subject.trim()) errors.subject = 'subjectRequired'
  if (!form.message.trim()) errors.message = 'messageRequired'

  if (form.reason === 'project' && !form.projectType) {
    errors.projectType = 'projectTypeRequired'
  }
  if (form.reason === 'learning') {
    if (!form.learningDomain) errors.learningDomain = 'learningDomainRequired'
    if (!form.currentLevel) errors.currentLevel = 'currentLevelRequired'
    if (!form.learningFormat) errors.learningFormat = 'learningFormatRequired'
    if (!form.learningGoal.trim()) errors.learningGoal = 'learningGoalRequired'
  }
  if (form.reason === 'collaboration' && !form.collaborationType) {
    errors.collaborationType = 'collaborationTypeRequired'
  }

  return errors
}
