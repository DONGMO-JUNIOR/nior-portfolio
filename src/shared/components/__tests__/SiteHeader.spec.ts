import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'
import { i18n, setLocale, type SupportedLocale } from '../../../app/i18n'
import SiteHeader from '../SiteHeader.vue'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: { template: '<div />' } },
      { path: '/a-propos', name: 'about', component: { template: '<div />' } },
      { path: '/competences', name: 'skills', component: { template: '<div />' } },
      { path: '/projets', name: 'projects', component: { template: '<div />' } },
      { path: '/projets/:slug', name: 'project-detail', component: { template: '<div />' } },
      { path: '/nior', name: 'nior', component: { template: '<div />' } },
      { path: '/services', name: 'services', component: { template: '<div />' } },
      { path: '/contact', name: 'contact', component: { template: '<div />' } },
    ],
  })

const mountHeader = async (path: string, locale: SupportedLocale = 'fr') => {
  setLocale(locale)
  const router = createTestRouter()
  await router.push(path)
  await router.isReady()

  const wrapper = mount(SiteHeader, {
    global: { plugins: [router, i18n] },
  })
  await flushPromises()
  return { wrapper, router }
}

const getDesktopNavLinks = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('header nav a')

describe('SiteHeader active navigation state', () => {
  it.each([
    { path: '/projets', locale: 'fr' as const, activeLabel: 'Projets' },
    { path: '/projets/kapi', locale: 'fr' as const, activeLabel: 'Projets' },
    { path: '/projets/lifekora', locale: 'fr' as const, activeLabel: 'Projets' },
    { path: '/projets', locale: 'en' as const, activeLabel: 'Projects' },
    { path: '/projets/kapi', locale: 'en' as const, activeLabel: 'Projects' },
    { path: '/projets/lifekora', locale: 'en' as const, activeLabel: 'Projects' },
  ])(
    'keeps Projects active on $path ($locale) without activating other sections',
    async ({ path, locale, activeLabel }) => {
      const { wrapper } = await mountHeader(path, locale)
      const links = getDesktopNavLinks(wrapper)
      const activeLinks = links.filter((link) => link.attributes('aria-current') === 'page')

      expect(activeLinks).toHaveLength(1)
      expect(activeLinks[0].text()).toBe(activeLabel)
      expect(activeLinks[0].classes()).toContain('underline')
      expect(activeLinks[0].classes()).toContain('decoration-nior-cyan')
    },
  )

  it('activates only the matching section on non-project routes', async () => {
    const home = await mountHeader('/', 'fr')
    const homeActive = getDesktopNavLinks(home.wrapper).filter(
      (link) => link.attributes('aria-current') === 'page',
    )
    expect(homeActive).toHaveLength(1)
    expect(homeActive[0].text()).toBe('Accueil')

    const services = await mountHeader('/services', 'en')
    const servicesActive = getDesktopNavLinks(services.wrapper).filter(
      (link) => link.attributes('aria-current') === 'page',
    )
    expect(servicesActive).toHaveLength(1)
    expect(servicesActive[0].text()).toBe('Services')
  })
})
