import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter, RouterView } from 'vue-router'
import { describe, expect, it } from 'vitest'
import ProjectsPage from '../ProjectsPage.vue'
import { i18n, setLocale } from '../../../i18n'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/projets', name: 'projects', component: ProjectsPage },
      { path: '/projets/:slug', name: 'project-detail', component: { template: '<div />' } },
    ],
  })

const mountPage = async (locale: 'fr' | 'en') => {
  setLocale(locale)
  const router = createTestRouter()
  await router.push('/projets')
  await router.isReady()
  const wrapper = mount(RouterView, { global: { plugins: [router, i18n] } })
  await flushPromises()
  return wrapper
}

describe('ProjectsPage localization', () => {
  it('renders French project content for the French locale', async () => {
    const wrapper = await mountPage('fr')

    expect(wrapper.text()).toContain('KAPI est une application web')
    expect(wrapper.text()).not.toContain('KAPI is a web application')
  })

  it('renders English project content once the locale switches to English', async () => {
    const wrapper = await mountPage('en')

    expect(wrapper.text()).toContain('KAPI is a web application')
    expect(wrapper.text()).not.toContain('KAPI est une application web')
  })
})
