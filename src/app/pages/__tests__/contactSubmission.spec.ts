import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  buildWeb3FormsPayload,
  ContactSubmissionError,
  submitContactMessage,
  WEB3FORMS_ENDPOINT,
  type ContactSubmissionPayload,
} from '../contact/contactSubmission'

const basePayload = (): ContactSubmissionPayload => ({
  name: 'Amina N.',
  email: 'amina@example.com',
  subject: 'Création de site',
  message: 'Bonjour, voici mon besoin.',
  reason: "J'ai un projet web.",
  projectType: 'Site WordPress',
})

describe('contactSubmission (Web3Forms)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('builds a flat JSON payload with expected fields and omits empty optional values', () => {
    const payload = buildWeb3FormsPayload(basePayload(), 'test-key-123')

    expect(payload).toEqual({
      access_key: 'test-key-123',
      name: 'Amina N.',
      email: 'amina@example.com',
      subject: 'Création de site',
      message: 'Bonjour, voici mon besoin.',
      reason: "J'ai un projet web.",
      projectType: 'Site WordPress',
    })
  })

  it('submits JSON to Web3Forms with Accept and Content-Type headers and resolves on success', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true, message: 'Email sent' }),
    })
    vi.stubGlobal('fetch', fetchMock)

    await expect(submitContactMessage(basePayload(), 'test-key-123')).resolves.toBeUndefined()

    expect(fetchMock).toHaveBeenCalledOnce()
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(WEB3FORMS_ENDPOINT)
    expect(init.method).toBe('POST')
    expect(init.headers).toEqual({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    })
    expect(JSON.parse(init.body as string)).toMatchObject({
      access_key: 'test-key-123',
      name: 'Amina N.',
      email: 'amina@example.com',
      subject: 'Création de site',
      message: 'Bonjour, voici mon besoin.',
      reason: "J'ai un projet web.",
      projectType: 'Site WordPress',
    })
  })

  it('throws missing_key without calling fetch when access key is empty', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    await expect(submitContactMessage(basePayload(), '   ')).rejects.toMatchObject({
      name: 'ContactSubmissionError',
      code: 'missing_key',
    } satisfies Partial<ContactSubmissionError>)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('throws http_error when response.ok is false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({ success: false, message: 'Server error' }),
      }),
    )

    await expect(submitContactMessage(basePayload(), 'test-key-123')).rejects.toMatchObject({
      code: 'http_error',
    })
  })

  it('throws api_error when response.ok is true but data.success is false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ success: false, message: 'Invalid access key' }),
      }),
    )

    await expect(submitContactMessage(basePayload(), 'test-key-123')).rejects.toMatchObject({
      code: 'api_error',
    })
  })

  it('throws network_error when fetch rejects', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    await expect(submitContactMessage(basePayload(), 'test-key-123')).rejects.toMatchObject({
      code: 'network_error',
    })
  })

  it('throws invalid_json when response.json() rejects', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => {
          throw new SyntaxError('Unexpected token')
        },
      }),
    )

    await expect(submitContactMessage(basePayload(), 'test-key-123')).rejects.toMatchObject({
      code: 'invalid_json',
    })
  })
})
