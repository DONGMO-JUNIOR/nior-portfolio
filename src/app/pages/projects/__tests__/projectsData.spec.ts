import { describe, expect, it } from 'vitest'
import { getProjectBySlug, localizeProject } from '../projectsData'

const kapi = getProjectBySlug('kapi')
if (!kapi) throw new Error('KAPI project fixture is missing')

describe('localizeProject', () => {
  it('applies localized fields and detail entries from message objects', () => {
    const localized = localizeProject(kapi, (key) =>
      key === 'projects.items.kapi'
        ? {
            category: 'Web application',
            summary: 'Manage association members and finances.',
            description: 'KAPI is a web application.',
            imageAlt: 'KAPI screenshot',
            features: ['Member management'],
            role: 'Frontend developer',
            context: 'Built within a company.',
            areas: [{ title: 'Public pages', items: ['Landing page'] }],
            challenges: [
              { title: 'API errors', problem: 'Opaque failures', solution: 'Request tracing' },
            ],
          }
        : undefined,
    )

    expect(localized.category).toBe('Web application')
    expect(localized.description).toBe('KAPI is a web application.')
    expect(localized.image?.alt).toBe('KAPI screenshot')
    expect(localized.features).toEqual(['Member management'])
    expect(localized.detail?.role).toBe('Frontend developer')
    expect(localized.detail?.context).toBe('Built within a company.')
    expect(localized.detail?.areas).toEqual([{ title: 'Public pages', items: ['Landing page'] }])
    expect(localized.detail?.challenges).toEqual([
      { title: 'API errors', problem: 'Opaque failures', solution: 'Request tracing' },
    ])
  })

  it('keeps source data untouched when the key resolves to a non-object (e.g. t() on a section key)', () => {
    const localized = localizeProject(kapi, () => 'projects.items.kapi')

    expect(localized).toBe(kapi)
  })

  it('keeps source data when the key resolves to nothing', () => {
    const localized = localizeProject(kapi, () => undefined)

    expect(localized).toBe(kapi)
  })

  it('does not leak non-detail message keys into detail and preserves unlocalized detail fields', () => {
    const localized = localizeProject(kapi, () => ({
      description: 'Localized description',
      role: 'Frontend developer',
    }))

    expect(localized.detail).toBeDefined()
    expect(localized.detail).not.toHaveProperty('description')
    expect(localized.detail?.role).toBe('Frontend developer')
    expect(localized.detail?.context).toBe(kapi.detail?.context)
  })

  it('rejects malformed localized structures field by field', () => {
    const localized = localizeProject(kapi, () => ({
      features: ['ok', 42],
      areas: [{ title: 'Broken area' }],
    }))

    expect(localized.features).toEqual(kapi.features)
    expect(localized.detail?.areas).toEqual(kapi.detail?.areas)
    expect(localized.detail?.contributions).toEqual(kapi.detail?.contributions)
  })
})
