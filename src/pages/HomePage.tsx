import { Link } from 'react-router-dom'
import { skills } from '../data/skills'
import { useI18n } from '../i18n'
import { getStatusCounts } from '../lib/skills'

export function HomePage() {
  const { dict } = useI18n()
  const counts = getStatusCounts(skills)
  const top20Count = skills.filter((skill) => skill.top20).length

  return (
    <>
      <section className="section-block hero-panel fade-up">
        <p className="eyebrow">{dict.home.eyebrow}</p>
        <h1 className="hero-title">{dict.home.title}</h1>
        <p className="hero-copy">{dict.home.copy}</p>
        <div className="hero-actions">
          <Link className="primary-link" to="/skills">
            {dict.home.browse}
          </Link>
          <Link className="ghost-link" to="/resources">
            {dict.home.openResources}
          </Link>
        </div>
      </section>

      <section className="section-block stats-panel fade-up">
        <article className="stat-card">
          <span className="stat-label">{dict.home.totalSkills}</span>
          <strong>{skills.length}</strong>
          <span>{dict.home.fromList}</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">{dict.home.top20Tracked}</span>
          <strong>{top20Count}</strong>
          <span>{dict.home.top20Coverage}</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">{dict.home.activeNow}</span>
          <strong>{counts.active}</strong>
          <span>{dict.home.readyFlow}</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">{dict.home.notInstalled}</span>
          <strong>{counts.not_installed}</strong>
          <span>{dict.home.candidates}</span>
        </article>
      </section>
    </>
  )
}
