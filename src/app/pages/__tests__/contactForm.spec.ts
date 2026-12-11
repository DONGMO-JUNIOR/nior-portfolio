import { describe, expect, it } from 'vitest';
import {
  buildContactMailto,
  createContactFormValues,
  reasonFromQuery,
  validateContactForm,
  type ContactFormValues,
} from '../contact/contactForm';

const validBaseForm = (): ContactFormValues => ({
  ...createContactFormValues('other'),
  fullName: 'Amina N.',
  email: 'amina@example.com',
  subject: 'Question sur un projet',
  message: 'Bonjour, je souhaite échanger avec vous.',
});

describe('contact form helpers', () => {
  it('reads only supported contact reasons from route queries', () => {
    expect(reasonFromQuery('project')).toBe('project');
    expect(reasonFromQuery(['learning'])).toBe('learning');
    expect(reasonFromQuery('unknown')).toBe('other');
  });

  it('validates common fields and email format', () => {
    const form = validBaseForm();
    form.email = 'not-an-email';
    form.subject = '';

    expect(validateContactForm(form)).toMatchObject({
      email: 'Vérifiez le format de votre adresse e-mail.',
      subject: 'Indiquez le sujet de votre demande.',
    });
  });

  it('requires only the conditional fields for the selected reason', () => {
    const projectForm = validBaseForm();
    projectForm.reason = 'project';
    expect(validateContactForm(projectForm)).toHaveProperty('projectType');
    projectForm.projectType = 'Application web';
    expect(validateContactForm(projectForm)).not.toHaveProperty('projectType');

    const learningForm = validBaseForm();
    learningForm.reason = 'learning';
    expect(validateContactForm(learningForm)).toMatchObject({
      learningDomain: expect.any(String),
      currentLevel: expect.any(String),
      learningFormat: expect.any(String),
      learningGoal: expect.any(String),
    });
    learningForm.learningDomain = 'Frontend';
    learningForm.currentLevel = 'Débutant';
    learningForm.learningFormat = 'Individuel';
    learningForm.learningGoal = 'Apprendre Vue';
    expect(validateContactForm(learningForm)).toEqual({});

    const collaborationForm = validBaseForm();
    collaborationForm.reason = 'collaboration';
    expect(validateContactForm(collaborationForm)).toHaveProperty('collaborationType');
    collaborationForm.collaborationType = 'Partenariat';
    expect(validateContactForm(collaborationForm)).toEqual({});
  });

  it('builds a mail draft with the selected reason and project details', () => {
    const form = validBaseForm();
    form.reason = 'project';
    form.projectType = 'Site WordPress';

    const draft = new URL(buildContactMailto(form, 'dongmojunior010@gmail.com'));

    expect(draft.protocol).toBe('mailto:');
    expect(draft.pathname).toBe('dongmojunior010@gmail.com');
    expect(draft.searchParams.get('subject')).toBe('Question sur un projet');
    expect(draft.searchParams.get('body')).toContain('Type de projet : Site WordPress');
    expect(draft.searchParams.get('body')).toContain('amina@example.com');
  });
});
