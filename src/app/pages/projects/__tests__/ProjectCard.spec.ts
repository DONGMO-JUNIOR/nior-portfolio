import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { describe, expect, it } from 'vitest'
import ProjectCard from '../ProjectCard.vue'
import { getProjectBySlug } from '../projectsData'
import { i18n, setLocale } from '../../../i18n'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/projets', name: 'projects', component: { template: '<div />' } },
      { path: '/projets/:slug', name: 'project-detail', component: { template: '<div />' } },
    ],
  })

const mountCard = async (slug: string) => {
  setLocale('fr')
  const router = createTestRouter()
  await router.push('/projets')
  await router.isReady()
  const project = getProjectBySlug(slug)
  if (!project) throw new Error(`Unknown project slug: ${slug}`)
  return mount(ProjectCard, {
    props: { project },
    global: { plugins: [router, i18n] },
  })
}

describe('ProjectCard', () => {
  it('links the image to the project detail page', async () => {
    const wrapper = await mountCard('kapi')

    const imageLink = wrapper.find('a[aria-label="Voir les détails de KAPI"]')
    expect(imageLink.exists()).toBe(true)
    expect(imageLink.attributes('href')).toBe('/projets/kapi')
  })

  it('shows a single "Voir en ligne" external link with hardened rel', async () => {
    const wrapper = await mountCard('kapi')

    const liveLinks = wrapper.findAll('a[href="https://kapi.cm/"]')
    expect(liveLinks).toHaveLength(1)
    expect(liveLinks[0]!.attributes('rel')).toBe('noopener noreferrer')
    expect(wrapper.text()).toContain('Voir en ligne')
  })

  it('keeps a "Voir les détails" link to the detail page', async () => {
    const wrapper = await mountCard('kaboasi')

    const detailLinks = wrapper.findAll('a[href="/projets/kaboasi"]')
    expect(detailLinks.length).toBeGreaterThanOrEqual(2)
    expect(wrapper.text()).toContain('Voir les détails')
  })

  it('renders the project mockup image without temporary visual badge', async () => {
    const wrapper = await mountCard('kapi')

    const image = wrapper.find('img')
    expect(image.attributes('src')).toContain('mockup-kapi')
    expect(wrapper.text()).not.toContain('Visuel temporaire')
  })
})
