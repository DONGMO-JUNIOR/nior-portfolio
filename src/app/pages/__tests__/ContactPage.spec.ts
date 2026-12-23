import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter, RouterView } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DefaultLayout from '../../layouts/DefaultLayout.vue'
import ContactPage from '../contact/ContactPage.vue'
import ServicesPage from '../services/ServicesPage.vue'
import { i18n, setLocale, type SupportedLocale } from '../../i18n'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        component: DefaultLayout,
        children: [
          { path: 'contact', name: 'contact', component: ContactPage },
          { path: 'services', name: 'services', component: ServicesPage },
        ],
      },
    ],
  })

const mountRoute = async (path: string, locale: SupportedLocale = 'fr') => {
  setLocale(locale)
  const router = createTestRouter()
  await router.push(path)
  await router.isReady()
  const wrapper = mount(RouterView, { global: { plugins: [router, i18n] } })
  await flushPromises()
  return { wrapper, router }
}

const fillProjectForm = async (wrapper: ReturnType<typeof mount>) => {
  await wrapper.find('#contact-name').setValue('Amina N.')
  await wrapper.find('#contact-email').setValue('amina@example.com')
  await wrapper.find('#contact-subject').setValue('Création de site')
  await wrapper.find('#contact-project-type').setValue('wordpressWebsite')
  await wrapper.find('#contact-message').setValue('Bonjour, voici mon besoin.')
}

describe('ContactPage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('shows the configured direct contact links, non-clickable location, and omits empty social profiles', async () => {
    const { wrapper } = await mountRoute('/contact')
    const links = wrapper.findAll('a').map((link) => link.attributes('href'))

    expect(links).toContain('tel:+237672409280')
    expect(links).toContain('tel:+237698640795')
    expect(links).toContain('mailto:dongmojunior010@gmail.com')

    const whatsappLinks = links.filter((href) => href?.startsWith('https://wa.me/237672409280'))
    expect(whatsappLinks).toHaveLength(2)
    expect(wrapper.findAll('a.fixed[href^="https://wa.me/237672409280"]')).toHaveLength(1)
    expect(new URL(whatsappLinks[0]!).searchParams.get('text')).toBe(
      "Bonjour Junior, je vous contacte depuis votre portfolio. J'aimerais échanger avec vous au sujet de...",
    )

    expect(links).toContain('https://github.com/DONGMO-JUNIOR')
    expect(wrapper.text()).toContain('M. DONGMO Junior')
    expect(wrapper.text()).toContain('Douala, Cameroun')
    expect(wrapper.text()).not.toContain('Instagram')
    expect(wrapper.text()).not.toContain('LinkedIn')
    expect(wrapper.text()).not.toContain('Facebook')
    expect(wrapper.text()).not.toContain('TikTok')
    expect(wrapper.find('a[href="https://github.com/DONGMO-JUNIOR"]').attributes('rel')).toBe(
      'noopener noreferrer',
    )
  })

  it('preselects each supported reason from URL query and handles missing or invalid values', async () => {
    const project = await mountRoute('/contact?reason=project')
    expect((project.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe(
      'project',
    )
    expect(project.wrapper.find('#contact-project-type').exists()).toBe(true)
    expect(
      project.wrapper.find('a[href="/contact?reason=project"]').attributes('aria-current'),
    ).toBe('true')

    const learning = await mountRoute('/contact?reason=learning')
    expect((learning.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe(
      'learning',
    )
    expect(learning.wrapper.find('#contact-learning-domain').exists()).toBe(true)
    expect(
      learning.wrapper.find('a[href="/contact?reason=learning"]').attributes('aria-current'),
    ).toBe('true')

    const collaboration = await mountRoute('/contact?reason=collaboration')
    expect((collaboration.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe(
      'collaboration',
    )
    expect(collaboration.wrapper.find('#contact-collaboration-type').exists()).toBe(true)
    expect(
      collaboration.wrapper
        .find('a[href="/contact?reason=collaboration"]')
        .attributes('aria-current'),
    ).toBe('true')

    const other = await mountRoute('/contact?reason=other')
    expect((other.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe('other')
    expect(other.wrapper.find('#contact-project-type').exists()).toBe(false)
    expect(other.wrapper.find('#contact-learning-domain').exists()).toBe(false)
    expect(other.wrapper.find('#contact-collaboration-type').exists()).toBe(false)

    const noParam = await mountRoute('/contact')
    expect((noParam.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe(
      'other',
    )

    const invalidParam = await mountRoute('/contact?reason=invalid')
    expect((invalidParam.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe(
      'other',
    )
  })

  it('synchronizes reason changes between the form select, quick cards, and URL without loops while preserving other query params', async () => {
    const { wrapper, router } = await mountRoute('/contact?source=linkedin')
    const replaceSpy = vi.spyOn(router, 'replace')
    const reason = wrapper.find('#contact-reason')

    await reason.setValue('learning')
    await flushPromises()
    expect(router.currentRoute.value.query).toEqual({ source: 'linkedin', reason: 'learning' })
    expect(wrapper.find('#contact-learning-domain').exists()).toBe(true)
    expect(wrapper.find('#contact-learning-level').exists()).toBe(true)
    expect(wrapper.find('#contact-learning-format').exists()).toBe(true)
    expect(wrapper.find('#contact-learning-goal').exists()).toBe(true)
    expect(wrapper.find('#contact-project-type').exists()).toBe(false)
    expect(replaceSpy).toHaveBeenCalledTimes(1)

    await reason.setValue('collaboration')
    await flushPromises()
    expect(router.currentRoute.value.query).toEqual({ source: 'linkedin', reason: 'collaboration' })
    expect(wrapper.find('#contact-collaboration-type').exists()).toBe(true)
    expect(wrapper.find('#contact-learning-domain').exists()).toBe(false)
    expect(replaceSpy).toHaveBeenCalledTimes(2)

    await wrapper.find('a[href="/contact?source=linkedin&reason=project"]').trigger('click')
    await flushPromises()
    expect((wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe('project')
    expect(wrapper.find('#contact-project-type').exists()).toBe(true)

    const refreshed = await mountRoute(router.currentRoute.value.fullPath)
    expect((refreshed.wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe(
      'project',
    )
    expect(refreshed.wrapper.find('#contact-project-type').exists()).toBe(true)
  })

  it('submits to Web3Forms, disables button while sending, resets fields on success, and keeps reason', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', 'test-access-key')

    let resolveFetch!: (value: unknown) => void
    const fetchMock = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const { wrapper, router } = await mountRoute('/contact?reason=project', 'fr')
    const form = wrapper.find('form')
    const submitButton = form.find('button[type="submit"]')

    expect(submitButton.text()).toBe('Envoyer le message')

    await form.trigger('submit')
    expect(wrapper.text()).toContain('Vérifiez les champs signalés avant de continuer.')
    expect(wrapper.find('#contact-name-error').text()).toBe('Indiquez votre nom complet.')
    expect(fetchMock).not.toHaveBeenCalled()

    await fillProjectForm(wrapper)
    await form.trigger('submit')

    // Pending state: disabled, loading text, prevents duplicate submit
    expect(submitButton.attributes('disabled')).toBeDefined()
    expect(submitButton.text()).toBe('Envoi en cours…')
    await form.trigger('submit')
    expect(fetchMock).toHaveBeenCalledTimes(1)

    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    const sentData = JSON.parse(init.body as string) as Record<string, string>
    expect(sentData.access_key).toBe('test-access-key')
    expect(sentData.name).toBe('Amina N.')
    expect(sentData.projectType).toBe('Site WordPress')
    expect(sentData.reason).toBe("J'ai un projet web.")

    resolveFetch({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    })
    await flushPromises()

    expect(submitButton.attributes('disabled')).toBeUndefined()
    expect(submitButton.text()).toBe('Envoyer le message')
    expect(form.find('[role="status"]').text()).toBe(
      'Votre demande a été transmise. Merci pour votre message.',
    )
    expect((wrapper.find('#contact-name').element as HTMLInputElement).value).toBe('')
    expect((wrapper.find('#contact-email').element as HTMLInputElement).value).toBe('')
    expect((wrapper.find('#contact-subject').element as HTMLInputElement).value).toBe('')
    expect((wrapper.find('#contact-project-type').element as HTMLSelectElement).value).toBe('')
    expect((wrapper.find('#contact-message').element as HTMLTextAreaElement).value).toBe('')
    // Preserves selected reason and URL query
    expect((wrapper.find('#contact-reason').element as HTMLSelectElement).value).toBe('project')
    expect(router.currentRoute.value.query.reason).toBe('project')
  })

  it('preserves entered values on Web3Forms error and supports English labels', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', 'test-access-key')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ success: false, message: 'Internal API failure' }),
      }),
    )

    const { wrapper } = await mountRoute('/contact?reason=project', 'en')
    const form = wrapper.find('form')
    const submitButton = form.find('button[type="submit"]')

    expect(submitButton.text()).toBe('Send message')

    await fillProjectForm(wrapper)
    await form.trigger('submit')
    await flushPromises()

    expect(form.find('[role="alert"]').text()).toBe(
      'Sending failed. You can contact me directly by email or WhatsApp.',
    )
    // Does not leak raw API message
    expect(wrapper.text()).not.toContain('Internal API failure')
    // Preserves form values so user can retry
    expect((wrapper.find('#contact-name').element as HTMLInputElement).value).toBe('Amina N.')
    expect((wrapper.find('#contact-email').element as HTMLInputElement).value).toBe(
      'amina@example.com',
    )
    expect((wrapper.find('#contact-project-type').element as HTMLSelectElement).value).toBe(
      'wordpressWebsite',
    )
  })

  it('shows a distinct network error message when fetch rejects and preserves entered values', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', 'test-access-key')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    const { wrapper } = await mountRoute('/contact?reason=project', 'fr')
    const form = wrapper.find('form')

    await fillProjectForm(wrapper)
    await form.trigger('submit')
    await flushPromises()

    expect(form.find('[role="alert"]').text()).toBe(
      'Impossible de joindre le service d’envoi. Vérifiez votre connexion internet et réessayez.',
    )
    expect((wrapper.find('#contact-name').element as HTMLInputElement).value).toBe('Amina N.')
  })

  it('shows a configuration error without opening mailto when Web3Forms access key is missing', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', '')
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const { wrapper } = await mountRoute('/contact?reason=project', 'fr')
    const form = wrapper.find('form')

    await fillProjectForm(wrapper)
    await form.trigger('submit')
    await flushPromises()

    expect(fetchMock).not.toHaveBeenCalled()
    expect(form.find('a[href^="mailto:"]').exists()).toBe(false)
    expect(form.find('[role="alert"]').text()).toBe(
      'Le formulaire de contact n’est pas encore configuré. Vous pouvez me contacter directement par e-mail ou WhatsApp.',
    )
  })
})

describe('ServicesPage contact calls to action', () => {
  it('links the two service families to contact with the matching reason selected', async () => {
    const { wrapper } = await mountRoute('/services')
    const links = wrapper.findAll('a').map((link) => link.attributes('href'))

    expect(links).toContain('/contact?reason=project')
    expect(links).toContain('/contact?reason=learning')
  })
})
