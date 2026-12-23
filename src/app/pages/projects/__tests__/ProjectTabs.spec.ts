import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { i18n, setLocale, type SupportedLocale } from '../../../i18n'
import ProjectTabs from '../ProjectTabs.vue'
import { getProjectBySlug } from '../projectsData'

const createTestRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/projets/:slug', component: { template: '<div />' } },
      { path: '/contact', component: { template: '<div />' } },
    ],
  })

const mountTabs = async (locale: SupportedLocale = 'fr') => {
  setLocale(locale)
  const router = createTestRouter()
  await router.push('/projets/kapi')
  await router.isReady()

  const project = getProjectBySlug('kapi')!
  const wrapper = mount(ProjectTabs, {
    props: { project },
    global: { plugins: [router, i18n] },
  })
  await flushPromises()
  return wrapper
}

const mockHorizontalMetrics = (
  element: HTMLElement,
  {
    clientWidth,
    scrollWidth,
    scrollLeft,
  }: { clientWidth: number; scrollWidth: number; scrollLeft: number },
) => {
  Object.defineProperty(element, 'clientWidth', { configurable: true, value: clientWidth })
  Object.defineProperty(element, 'scrollWidth', { configurable: true, value: scrollWidth })
  Object.defineProperty(element, 'scrollLeft', {
    configurable: true,
    writable: true,
    value: scrollLeft,
  })
}

describe('ProjectTabs responsive behavior', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('keeps all tabs on a single scrollable row without vertical overflow in French and English', async () => {
    for (const locale of ['fr', 'en'] as const) {
      const wrapper = await mountTabs(locale)
      const tablist = wrapper.get('[role="tablist"]')
      const triggers = wrapper.findAll('[role="tab"]')

      expect(triggers).toHaveLength(4)
      expect(tablist.classes()).toContain('flex-nowrap')
      expect(tablist.classes()).toContain('overflow-x-auto')
      expect(tablist.classes()).toContain('overflow-y-hidden')

      for (const trigger of triggers) {
        expect(trigger.classes()).toContain('min-h-11')
        expect(trigger.classes()).toContain('shrink-0')
        expect(trigger.classes()).toContain('whitespace-nowrap')
        expect(trigger.classes()).toContain('text-sm')
      }
    }
  })

  it.each([320, 360, 375, 390, 430])(
    'shows horizontal scroll indicator when tabs overflow at %dpx viewport width and hides it on desktop',
    async (mobileWidth) => {
      const wrapper = await mountTabs('fr')
      const tablistEl = wrapper.get('[role="tablist"]').element as HTMLElement
      const fullTabsWidth = 445

      // Mobile width: overflowing -> right fade indicator visible
      mockHorizontalMetrics(tablistEl, {
        clientWidth: mobileWidth - 32,
        scrollWidth: fullTabsWidth,
        scrollLeft: 0,
      })
      await wrapper.get('[role="tablist"]').trigger('scroll')
      expect(wrapper.find('[data-testid="tabs-fade-right"]').exists()).toBe(true)
      expect(wrapper.find('[data-testid="tabs-fade-left"]').exists()).toBe(false)

      // Scrolled to middle -> both left and right indicators visible
      tablistEl.scrollLeft = 40
      await wrapper.get('[role="tablist"]').trigger('scroll')
      expect(wrapper.find('[data-testid="tabs-fade-left"]').exists()).toBe(true)
      expect(wrapper.find('[data-testid="tabs-fade-right"]').exists()).toBe(true)

      // Desktop width: all tabs fit -> no fade indicators
      mockHorizontalMetrics(tablistEl, {
        clientWidth: 720,
        scrollWidth: fullTabsWidth,
        scrollLeft: 0,
      })
      await wrapper.get('[role="tablist"]').trigger('scroll')
      expect(wrapper.find('[data-testid="tabs-fade-left"]').exists()).toBe(false)
      expect(wrapper.find('[data-testid="tabs-fade-right"]').exists()).toBe(false)
    },
  )

  it('scrolls the active or focused tab into view on click and keyboard navigation', async () => {
    const wrapper = await mountTabs('fr')
    const scrollIntoViewMock = vi.fn()
    const triggers = wrapper.findAll('[role="tab"]')

    for (const trigger of triggers) {
      ;(trigger.element as HTMLElement).scrollIntoView = scrollIntoViewMock
    }

    await triggers[3].trigger('focusin')
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    })

    scrollIntoViewMock.mockClear()
    await triggers[2].trigger('mousedown', { button: 0 })
    await flushPromises()
    expect(triggers[2].attributes('data-state')).toBe('active')
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    })
  })
})
