const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)
const TOKEN_KEY = 'dapi-backoffice-access-token'

export interface BackofficeUser {
  id: number
  email: string
  username: string | null
}

interface AuthResponse {
  accessToken: string
  tokenType: 'Bearer'
  expiresIn: number
  user: BackofficeUser
}

export class ApiError extends Error {
  readonly status: number

  constructor(
    message: string,
    status: number,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function getStoredAccessToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
}

export async function login(email: string, password: string) {
  const result = await apiRequest<AuthResponse>('/auth/backoffice/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  if (
    typeof result.accessToken !== 'string' ||
    !result.accessToken ||
    !result.user ||
    typeof result.user.id !== 'number' ||
    typeof result.user.email !== 'string'
  ) {
    throw new ApiError(
      'Le serveur a renvoyé une réponse de connexion invalide.',
      502,
    )
  }

  localStorage.setItem(TOKEN_KEY, result.accessToken)
  return result.user
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers)
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const token = getStoredAccessToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_URL}${path}`, { ...options, headers })
  const responseBody = await response.text()
  let result: unknown = null
  if (responseBody) {
    try {
      result = JSON.parse(responseBody)
    } catch {
      if (response.ok) {
        throw new ApiError(
          'Le serveur a renvoyé une réponse invalide.',
          response.status,
        )
      }
    }
  }

  if (!response.ok) {
    if (response.status === 401) logout()
    throw new ApiError(getErrorMessage(response.status), response.status)
  }

  if (result === null) {
    throw new ApiError('Le serveur a renvoyé une réponse vide.', response.status)
  }

  return result as T
}

function getErrorMessage(status: number) {
  if (status === 400) {
    return 'Les informations saisies sont invalides. Vérifiez votre adresse e-mail et votre mot de passe.'
  }
  if (status === 401) return 'Adresse e-mail ou mot de passe incorrect.'
  if (status === 403) return 'Accès refusé.'
  if (status === 404) return 'La ressource demandée est introuvable.'
  if (status >= 500) {
    return `Le serveur a rencontré une erreur (HTTP ${status}). Réessayez plus tard.`
  }
  return `La requête a échoué (HTTP ${status}).`
}
