import type { BackofficeUser } from '../lib/api'

interface DashboardPageProps {
  user: BackofficeUser
  onLogout: () => void
}

export function DashboardPage({ user, onLogout }: DashboardPageProps) {
  const displayName = user.username || user.email
  const initial = displayName.slice(0, 1).toUpperCase()

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <a className="sidebar-brand" href="/" aria-label="Accueil du back-office DAPI">
          <img src="/dapi-logo.png" alt="DAPI" />
          <span>BACK-OFFICE</span>
        </a>
        <div className="sidebar-section-label">ESPACE DE TRAVAIL</div>
        <nav aria-label="Navigation principale">
          <a
            className="nav-item nav-item-active"
            href="#overview"
            aria-current="page"
          >
            <span className="nav-icon" aria-hidden="true">▦</span>
            Vue d’ensemble
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-account">
            <div className="avatar">{initial}</div>
            <div className="sidebar-account-copy">
              <strong>{user.username || 'Compte du back-office'}</strong>
              <span>Équipe DAPI</span>
            </div>
          </div>
          <button className="sidebar-logout" type="button" onClick={onLogout}>
            <span aria-hidden="true">↪</span>
            Se déconnecter
          </button>
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="topbar">
          <div className="breadcrumb">
            Espace de travail <span>/</span> Vue d’ensemble
          </div>
          <div className="topbar-profile">
            <span className="topbar-status">
              <span className="status-dot" />
              Connecté
            </span>
            <div className="avatar avatar-small">{initial}</div>
            <button className="topbar-logout" type="button" onClick={onLogout}>
              Se déconnecter
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <span className="eyebrow">BACK-OFFICE DAPI</span>
              <h1>Ravi de vous revoir, {user.username || 'bienvenue'}.</h1>
              <p>Voici un aperçu de votre espace.</p>
            </div>
            <div className="today-label">
              <span className="today-label-dot" />
              Votre espace est prêt
            </div>
          </section>

          <section className="overview-grid" aria-label="Aperçu de votre compte">
            <article className="overview-card">
              <div className="card-icon card-icon-blue" aria-hidden="true">◉</div>
              <span className="card-label">COMPTE</span>
              <strong>{user.email}</strong>
              <span className="card-caption">
                Connecté en tant que {displayName}
              </span>
            </article>
            <article className="overview-card">
              <div className="card-icon card-icon-coral" aria-hidden="true">✓</div>
              <span className="card-label">SESSION</span>
              <strong>Authentifiée</strong>
              <span className="card-caption">
                Votre session sécurisée est active
              </span>
            </article>
            <article className="overview-card">
              <div className="card-icon card-icon-dark" aria-hidden="true">⌘</div>
              <span className="card-label">ACCÈS</span>
              <strong>Back-office</strong>
              <span className="card-caption">Espace réservé à l’équipe DAPI</span>
            </article>
          </section>

          <section className="workspace-card">
            <div className="workspace-card-copy">
              <span className="eyebrow">VOTRE ESPACE DAPI</span>
              <h2>Tout est prêt.</h2>
              <p>
                Vous êtes connecté au back-office. Votre espace est prêt à
                accueillir les outils et les vues opérationnelles à venir.
              </p>
            </div>
            <div className="workspace-illustration" aria-hidden="true">
              <div className="illustration-orbit illustration-orbit-outer" />
              <div className="illustration-orbit illustration-orbit-inner" />
              <div className="illustration-core">D</div>
              <span className="illustration-star star-one">✦</span>
              <span className="illustration-star star-two">✦</span>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>Back-office DAPI</span>
            <span>
              <span className="status-dot" />
              Session API vérifiée
            </span>
          </footer>
        </div>
      </main>
    </div>
  )
}
