import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter, RouterView } from 'vue-router'
import { describe, expect, it } from 'vitest'
import ProjectDetailPage from '../ProjectDetailPage.vue'
import { i18n, setLocale } from '../../../i18n'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/projets', name: 'projects', component: { template: '<div />' } },
      { path: '/projets/:slug', name: 'project-detail', component: ProjectDetailPage },
    ],
  })

type DetailSlug = 'kapi' | 'lifekora'

const mountPage = async (locale: 'fr' | 'en', slug: DetailSlug) => {
  setLocale(locale)
  const router = createTestRouter()
  await router.push(`/projets/${slug}`)
  await router.isReady()
  const wrapper = mount(RouterView, { global: { plugins: [router, i18n] } })
  await flushPromises()
  return wrapper
}

describe('ProjectDetailPage localization', () => {
  it('renders localized tab labels and detail fields for KAPI in English', async () => {
    const wrapper = await mountPage('en', 'kapi')

    expect(wrapper.text()).toContain('Overview')
    expect(wrapper.text()).toContain('My contribution')
    expect(wrapper.text()).toContain('Challenges')
    expect(wrapper.text()).toContain('Outcome')
    expect(wrapper.text()).toContain('My role')
    expect(wrapper.text()).toContain('Frontend developer')
    expect(wrapper.text()).toContain('KAPI is a web application')
    expect(wrapper.text()).not.toContain('Développeur frontend')
  })

  it('keeps French labels and fields for the French locale', async () => {
    const wrapper = await mountPage('fr', 'kapi')

    expect(wrapper.text()).toContain('Aperçu')
    expect(wrapper.text()).toContain('Ma contribution')
    expect(wrapper.text()).toContain('Défis')
    expect(wrapper.text()).toContain('Bilan')
    expect(wrapper.text()).toContain('Mon rôle')
    expect(wrapper.text()).toContain('Développeur frontend')
  })

  it('localizes the LifeKora detail that used to fall back to the source data', async () => {
    const wrapper = await mountPage('en', 'lifekora')

    expect(wrapper.text()).toContain('Frontend developer')
    expect(wrapper.text()).not.toContain('Développeur frontend')
    expect(wrapper.text()).toContain('LifeKora is a web platform dedicated to blood donation')
  })

  it('renders the project mockup without temporary visual badge and keeps prev/next nav on one row', async () => {
    const wrapper = await mountPage('fr', 'lifekora')

    const image = wrapper.find('img')
    expect(image.attributes('src')).toContain('mockup-lifekora')
    expect(wrapper.text()).not.toContain('Visuel temporaire')

    const nav = wrapper.find('nav[aria-label="Autres projets"]')
    expect(nav.exists()).toBe(true)
    expect(nav.classes()).toContain('grid-cols-2')
    expect(nav.findAll('a')).toHaveLength(2)
  })
})
