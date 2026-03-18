import { NavLink, Outlet } from 'react-router-dom'
import type { ThemeMode } from '../App'
import { useI18n } from '../i18n'
import { LanguageToggle } from './LanguageToggle'
import { ThemeToggle } from './ThemeToggle'

function navClassName({ isActive }: { isActive: boolean }) {
  return isActive ? 'is-active' : ''
}

export function AppLayout(props: {
  themeMode: ThemeMode
  setThemeMode: (value: ThemeMode) => void
}) {
  const { themeMode, setThemeMode } = props
  const { dict } = useI18n()

  return (
    <div className="app-shell">
      <header className="site-nav">
        <div className="site-nav-inner">
          <NavLink className="brand" to="/">
            <span className="brand-mark">
              <img src="/joc-mark.svg" alt="" aria-hidden="true" />
            </span>
            <span className="brand-copy">
              <span className="brand-title">JOC Skills</span>
              <span className="brand-subtitle">{dict.layout.subtitle}</span>
            </span>
          </NavLink>

          <nav className="nav-links" aria-label="Primary">
            <NavLink className={navClassName} to="/">
              {dict.layout.navHome}
            </NavLink>
            <NavLink className={navClassName} to="/skills">
              {dict.layout.navSkills}
            </NavLink>
            <NavLink className={navClassName} to="/resources">
              {dict.layout.navResources}
            </NavLink>
          </nav>

          <div className="nav-actions">
            <LanguageToggle />
            <ThemeToggle themeMode={themeMode} setThemeMode={setThemeMode} />
            <a
              className="primary-link"
              href="https://github.com/openclaw/clawhub"
              target="_blank"
              rel="noreferrer"
            >
              {dict.layout.repo}
            </a>
          </div>
        </div>
      </header>

      <main className="page-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-divider" aria-hidden="true"></div>
          <p className="site-footer-copy">{dict.layout.footer}</p>
        </div>
      </footer>
    </div>
  )
}
