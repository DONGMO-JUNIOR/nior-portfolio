import type { ContactFormValues } from './contactForm.ts';

export const contactFormEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() ?? '';
export const hasContactFormEndpoint = contactFormEndpoint.length > 0;

export const submitContactMessage = async (form: ContactFormValues): Promise<void> => {
  if (!contactFormEndpoint) throw new Error('Contact form endpoint is not configured.');

  const response = await fetch(contactFormEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  });

  if (!response.ok) throw new Error(`Contact form submission failed (${response.status}).`);
};
