export const  WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export type ContactSubmissionErrorCode =
  | 'missing_key'
  | 'network_error'
  | 'invalid_json'
  | 'http_error'
  | 'api_error'

export class ContactSubmissionError extends Error {
  readonly code: ContactSubmissionErrorCode

  constructor(code: ContactSubmissionErrorCode, message: string) {
    super(message)
    this.name = 'ContactSubmissionError'
    this.code = code
  }
}

export interface ContactSubmissionPayload {
  name: string
  email: string
  subject: string
  message: string
  reason: string
  projectType?: string
  learningDomain?: string
  currentLevel?: string
  learningFormat?: string
  learningGoal?: string
  collaborationType?: string
}

interface Web3FormsResponse {
  success?: boolean
  message?: string
}

export const getWeb3FormsAccessKey = (): string =>
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? ''

export const buildWeb3FormsPayload = (
  payload: ContactSubmissionPayload,
  accessKey: string,
): Record<string, string> => {
  const body: Record<string, string> = {
    access_key: accessKey,
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    reason: payload.reason,
  }

  const optionalFields = [
    'projectType',
    'learningDomain',
    'currentLevel',
    'learningFormat',
    'learningGoal',
    'collaborationType',
  ] as const

  for (const field of optionalFields) {
    const value = payload[field]?.trim()
    if (value) {
      body[field] = value
    }
  }

  return body
}

export const submitContactMessage = async (
  payload: ContactSubmissionPayload,
  accessKey = getWeb3FormsAccessKey(),
): Promise<void> => {
  const trimmedKey = accessKey.trim()
  if (!trimmedKey) {
    throw new ContactSubmissionError('missing_key', 'Web3Forms access key is not configured.')
  }

  const body = buildWeb3FormsPayload(payload, trimmedKey)

  let response: Response
  try {
    response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })
  } catch {
    throw new ContactSubmissionError(
      'network_error',
      'Network error while submitting contact form.',
    )
  }

  let data: Web3FormsResponse
  try {
    const parsed: unknown = await response.json()
    if (typeof parsed !== 'object' || parsed === null) {
      throw new Error('Unexpected response payload.')
    }
    data = parsed as Web3FormsResponse
  } catch {
    throw new ContactSubmissionError('invalid_json', 'Invalid JSON response from Web3Forms.')
  }

  if (!response.ok) {
    throw new ContactSubmissionError(
      'http_error',
      `Web3Forms request failed with status ${response.status}.`,
    )
  }

  if (data.success !== true) {
    throw new ContactSubmissionError('api_error', data.message ?? 'Web3Forms submission failed.')
  }
}
