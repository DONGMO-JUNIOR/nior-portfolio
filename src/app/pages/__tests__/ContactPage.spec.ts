import { flushPromises, mount } from '@vue/test-utils';
import { createMemoryHistory, createRouter, RouterView } from 'vue-router';
import { describe, expect, it } from 'vitest';
import ContactPage from '../contact/ContactPage.vue';
import ServicesPage from '../services/ServicesPage.vue';
import { i18n, setLocale } from '../../i18n';

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/contact', component: ContactPage },
      { path: '/services', component: ServicesPage },
    ],
  });

const mountRoute = async (path: string) => {
  setLocale('fr');
  const router = createTestRouter();
  await router.push(path);
  await router.isReady();
  const wrapper = mount(RouterView, { global: { plugins: [router, i18n] } });
  await flushPromises();
  return { wrapper, router };
};

describe('ContactPage', () => {
  it('shows the configured direct contact links and omits empty social profiles', async () => {
    const { wrapper } = await mountRoute('/contact');
    const links = wrapper.findAll('a').map((link) => link.attributes('href'));

    expect(links).toContain('tel:+237672409280');
    expect(links).toContain('tel:+237698640795');
    expect(links).toContain('mailto:dongmojunior010@gmail.com');

    const whatsapp = links.find((href) => href?.startsWith('https://wa.me/237672409280'));
    expect(whatsapp).toBeDefined();
    expect(new URL(whatsapp!).searchParams.get('text')).toBe(
      "Bonjour Junior, je vous contacte depuis votre portfolio. J'aimerais échanger avec vous au sujet de...",
    );

    expect(links).toContain('https://github.com/DONGMO-JUNIOR');
    expect(wrapper.text()).toContain('M. DONGMO Junior');
    expect(wrapper.text()).not.toContain('Instagram');
    expect(wrapper.text()).not.toContain('LinkedIn');
    expect(wrapper.text()).not.toContain('Facebook');
    expect(wrapper.text()).not.toContain('TikTok');
    expect(wrapper.find('a[href="https://github.com/DONGMO-JUNIOR"]').attributes('rel')).toBe('noopener noreferrer');
  });

  it('preselects the project reason from a service link and shows its project field', async () => {
    const { wrapper } = await mountRoute('/contact?reason=project');

    expect((wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe('project');
    expect(wrapper.find('#contact-project-type').exists()).toBe(true);
    expect(wrapper.find('#contact-learning-domain').exists()).toBe(false);
  });

  it('updates conditional fields when the reason changes', async () => {
    const { wrapper } = await mountRoute('/contact');
    const reason = wrapper.find('#contact-reason');

    await reason.setValue('learning');
    expect(wrapper.find('#contact-learning-domain').exists()).toBe(true);
    expect(wrapper.find('#contact-learning-level').exists()).toBe(true);
    expect(wrapper.find('#contact-learning-format').exists()).toBe(true);
    expect(wrapper.find('#contact-learning-goal').exists()).toBe(true);
    expect(wrapper.find('#contact-project-type').exists()).toBe(false);

    await reason.setValue('collaboration');
    expect(wrapper.find('#contact-collaboration-type').exists()).toBe(true);
    expect(wrapper.find('#contact-learning-domain').exists()).toBe(false);
  });

  it('validates the form and offers an honest mail draft when no sender is configured', async () => {
    const { wrapper } = await mountRoute('/contact?reason=project');
    const form = wrapper.find('form');

    await form.trigger('submit');
    expect(wrapper.text()).toContain('Vérifiez les champs signalés avant de continuer.');
    expect(wrapper.find('#contact-name-error').exists()).toBe(true);

    await wrapper.find('#contact-name').setValue('Amina N.');
    await wrapper.find('#contact-email').setValue('amina@example.com');
    await wrapper.find('#contact-subject').setValue('Création de site');
    await wrapper.find('#contact-project-type').setValue('Site WordPress');
    await wrapper.find('#contact-message').setValue('Bonjour, voici mon besoin.');
    await form.trigger('submit');
    await flushPromises();

    expect(wrapper.find('a[href^="mailto:dongmojunior010@gmail.com"]').exists()).toBe(true);
    expect(wrapper.text()).toContain('Le message n’a pas été envoyé');
    expect(wrapper.find('[role="status"]').text()).not.toContain('Votre demande a été transmise');
  });
});

describe('ServicesPage contact calls to action', () => {
  it('links the two service families to contact with the matching reason selected', async () => {
    const { wrapper } = await mountRoute('/services');
    const links = wrapper.findAll('a').map((link) => link.attributes('href'));

    expect(links).toContain('/contact?reason=project');
    expect(links).toContain('/contact?reason=learning');
  });
});
