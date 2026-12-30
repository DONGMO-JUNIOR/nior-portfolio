import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'
import HomePage from '../home/HomePage.vue'
import { i18n, setLocale } from '../../i18n'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomePage },
      { path: '/contact', name: 'contact', component: { template: '<div />' } },
      { path: '/a-propos', name: 'about', component: { template: '<div />' } },
      { path: '/services', name: 'services', component: { template: '<div />' } },
    ],
  })

const mountHome = async (locale: 'fr' | 'en') => {
  setLocale(locale)
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(HomePage, {
    global: { plugins: [router, i18n] },
  })
}

describe('HomePage', () => {
  it('places "Pourquoi travailler avec moi ?" between MANIFESTE and APPROCHE and FAQ before CTA in French', async () => {
    const wrapper = await mountHome('fr')
    const sections = wrapper.findAll('section')

    expect(sections).toHaveLength(6)
    expect(sections[1]!.text()).toContain('Manifeste NIOR')
    expect(sections[2]!.text()).toContain('Pourquoi travailler avec moi ?')
    expect(sections[2]!.text()).toContain('Comprendre les besoins')
    expect(sections[2]!.text()).toContain('Privilégier la qualité technique')
    expect(sections[2]!.text()).toContain('Garder le résultat au centre')
    expect(sections[2]!.text()).toContain('Progresser continuellement')
    expect(sections[3]!.text()).toContain('Trois mouvements, un seul cap.')
    expect(sections[4]!.text()).toContain('Questions fréquentes.')
    expect(sections[5]!.text()).toContain('Une idée à transformer en résultat ?')

    const grid = sections[2]!.find('.laptop\\:grid-cols-4')
    expect(grid.exists()).toBe(true)
    expect(grid.classes()).toContain('tablet:grid-cols-2')

    const triggers = sections[4]!.findAll('button[data-reka-collection-item]')
    expect(triggers).toHaveLength(8)
  })

  it('renders the English translations for both Why Me and FAQ sections', async () => {
    const wrapper = await mountHome('en')
    const sections = wrapper.findAll('section')

    expect(sections[2]!.text()).toContain('Why work with me?')
    expect(sections[2]!.text()).toContain('Understand the needs')
    expect(sections[2]!.text()).toContain('Prioritize technical quality')
    expect(sections[2]!.text()).toContain('Keep results at the center')
    expect(sections[2]!.text()).toContain('Keep growing continuously')

    expect(sections[4]!.text()).toContain('Frequently asked questions.')
    expect(sections[4]!.findAll('button[data-reka-collection-item]')).toHaveLength(8)
    expect(sections[4]!.text()).toContain('What types of projects can you build?')
    expect(sections[4]!.text()).toContain('How can I start a project with you?')
  })

  it('opens only one FAQ item at a time and allows collapsing the open item', async () => {
    const wrapper = await mountHome('fr')
    const faqSection = wrapper.findAll('section')[4]!
    const triggers = faqSection.findAll('button[data-reka-collection-item]')

    expect(triggers[0]!.attributes('data-state')).toBe('closed')
    expect(triggers[1]!.attributes('data-state')).toBe('closed')

    await triggers[0]!.trigger('click')
    expect(triggers[0]!.attributes('data-state')).toBe('open')
    expect(triggers[0]!.attributes('aria-expanded')).toBe('true')
    expect(faqSection.text()).toContain('Je réalise des sites vitrines, des sites WordPress')

    await triggers[1]!.trigger('click')
    expect(triggers[0]!.attributes('data-state')).toBe('closed')
    expect(triggers[0]!.attributes('aria-expanded')).toBe('false')
    expect(triggers[1]!.attributes('data-state')).toBe('open')
    expect(triggers[1]!.attributes('aria-expanded')).toBe('true')
    expect(faqSection.text()).toContain('Nous commençons par clarifier vos besoins.')

    await triggers[1]!.trigger('click')
    expect(triggers[1]!.attributes('data-state')).toBe('closed')
    expect(triggers[1]!.attributes('aria-expanded')).toBe('false')
  })
})
