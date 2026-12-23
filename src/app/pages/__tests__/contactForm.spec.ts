import { describe, expect, it } from 'vitest'
import {
  createContactFormValues,
  reasonFromQuery,
  validateContactForm,
  type ContactFormValues,
} from '../contact/contactForm'

const validBaseForm = (): ContactFormValues => ({
  ...createContactFormValues('other'),
  fullName: 'Amina N.',
  email: 'amina@example.com',
  subject: 'Question sur un projet',
  message: 'Bonjour, je souhaite échanger avec vous.',
})

describe('contact form helpers', () => {
  it('reads only supported contact reasons from route queries', () => {
    expect(reasonFromQuery('project')).toBe('project')
    expect(reasonFromQuery(['learning'])).toBe('learning')
    expect(reasonFromQuery('collaboration')).toBe('collaboration')
    expect(reasonFromQuery('other')).toBe('other')
    expect(reasonFromQuery('unknown')).toBe('other')
    expect(reasonFromQuery(undefined)).toBe('other')
  })

  it('validates common fields and email format with i18n error keys', () => {
    const form = validBaseForm()
    form.email = 'not-an-email'
    form.subject = ''

    expect(validateContactForm(form)).toMatchObject({
      email: 'emailInvalid',
      subject: 'subjectRequired',
    })
  })

  it('requires only the conditional fields for the selected reason', () => {
    const projectForm = validBaseForm()
    projectForm.reason = 'project'
    expect(validateContactForm(projectForm)).toHaveProperty('projectType', 'projectTypeRequired')
    projectForm.projectType = 'webApplication'
    expect(validateContactForm(projectForm)).not.toHaveProperty('projectType')

    const learningForm = validBaseForm()
    learningForm.reason = 'learning'
    expect(validateContactForm(learningForm)).toMatchObject({
      learningDomain: 'learningDomainRequired',
      currentLevel: 'currentLevelRequired',
      learningFormat: 'learningFormatRequired',
      learningGoal: 'learningGoalRequired',
    })
    learningForm.learningDomain = 'frontend'
    learningForm.currentLevel = 'beginner'
    learningForm.learningFormat = 'oneOnOne'
    learningForm.learningGoal = 'Apprendre Vue'
    expect(validateContactForm(learningForm)).toEqual({})

    const collaborationForm = validBaseForm()
    collaborationForm.reason = 'collaboration'
    expect(validateContactForm(collaborationForm)).toHaveProperty(
      'collaborationType',
      'collaborationTypeRequired',
    )
    collaborationForm.collaborationType = 'partnership'
    expect(validateContactForm(collaborationForm)).toEqual({})
  })
})
