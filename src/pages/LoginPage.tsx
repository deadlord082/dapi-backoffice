import { useState, type FormEvent } from 'react'
import { ApiError } from '../lib/api'

interface LoginPageProps {
  initialError: string
  onLogin: (email: string, password: string) => Promise<void>
}

export function LoginPage({ initialError, onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(initialError)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await onLogin(email.trim(), password)
    } catch (loginError: unknown) {
      setError(
        loginError instanceof ApiError
          ? loginError.message
          : 'Impossible de joindre le serveur. Vérifiez votre connexion.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-brand-panel">
        <div className="brand-lockup">
          <img src="/dapi-logo.png" alt="DAPI" />
          <span>BACK-OFFICE</span>
        </div>
        <div className="brand-copy">
          <span className="eyebrow">VOS OPÉRATIONS, AU MÊME ENDROIT</span>
          <h1>Bienvenue dans votre espace.</h1>
          <p>
            Une vision claire de votre plateforme DAPI, pour celles et ceux qui
            la font avancer.
          </p>
        </div>
        <div className="brand-panel-footer">

        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-card">
          <img className="mobile-logo" src="/dapi-logo.png" alt="DAPI" />
          <span className="eyebrow">ACCÈS AU BACK-OFFICE</span>
          <h2>Connexion</h2>
          <p className="login-description">
            Utilisez votre compte back-office pour continuer.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Adresse e-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              placeholder="nom@entreprise.fr"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <div className="password-label-row">
              <label htmlFor="password">Mot de passe</label>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Saisissez votre mot de passe"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="primary-button login-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Connexion en cours…' : 'Se connecter'}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="login-security-note">
            <span aria-hidden="true">▣</span>
            Votre session est protégée par un jeton d’accès sécurisé.
          </p>
        </div>
        <span className="copyright">© {new Date().getFullYear()} DAPI</span>
      </section>
    </main>
  )
}
