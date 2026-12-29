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
  it('places "Pourquoi travailler avec moi ?" between MANIFESTE and APPROCHE in French', async () => {
    const wrapper = await mountHome('fr')
    const sections = wrapper.findAll('section')

    expect(sections).toHaveLength(5)
    expect(sections[1]!.text()).toContain('Manifeste NIOR')
    expect(sections[2]!.text()).toContain('Pourquoi travailler avec moi ?')
    expect(sections[2]!.text()).toContain('Comprendre les besoins')
    expect(sections[2]!.text()).toContain('Privilégier la qualité technique')
    expect(sections[2]!.text()).toContain('Garder le résultat au centre')
    expect(sections[2]!.text()).toContain('Progresser continuellement')
    expect(sections[3]!.text()).toContain('Trois mouvements, un seul cap.')

    const grid = sections[2]!.find('.laptop\\:grid-cols-4')
    expect(grid.exists()).toBe(true)
    expect(grid.classes()).toContain('tablet:grid-cols-2')
  })

  it('renders the English translations for the section', async () => {
    const wrapper = await mountHome('en')
    const sections = wrapper.findAll('section')

    expect(sections[2]!.text()).toContain('Why work with me?')
    expect(sections[2]!.text()).toContain('Understand the needs')
    expect(sections[2]!.text()).toContain('Prioritize technical quality')
    expect(sections[2]!.text()).toContain('Keep results at the center')
    expect(sections[2]!.text()).toContain('Keep growing continuously')
  })
})
