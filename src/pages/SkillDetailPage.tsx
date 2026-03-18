import { Link, useParams } from 'react-router-dom'
import { getSkillBySlug, type SkillStatus } from '../data/skills'
import { useI18n } from '../i18n'

const statusClassMap: Record<SkillStatus, string> = {
  active: 'status-chip is-good',
  installed: 'status-chip is-stable',
  not_installed: 'status-chip is-muted',
  deferred: 'status-chip is-warn',
}

export function SkillDetailPage() {
  const { dict, language } = useI18n()
  const { slug = '' } = useParams()
  const skill = getSkillBySlug(slug)

  const statusLabelMap: Record<SkillStatus, string> = {
    active: dict.skills.badges.active,
    installed: dict.skills.badges.installed,
    not_installed: dict.skills.badges.notInstalled,
    deferred: dict.skills.badges.deferred,
  }

  if (!skill) {
    return (
      <section className="section-block detail-panel fade-up">
        <h2>{dict.detail.notFoundTitle}</h2>
        <p>{dict.detail.notFoundDesc}</p>
        <Link className="ghost-link" to="/skills">
          {dict.detail.back}
        </Link>
      </section>
    )
  }

  return (
    <section className="section-block detail-panel fade-up">
      <p className="eyebrow">{dict.detail.title}</p>
      <h1 className="detail-title">{skill.name}</h1>

      <div className="detail-meta">
        <span className={statusClassMap[skill.status]}>{statusLabelMap[skill.status]}</span>
        {skill.top20 ? <span className="status-chip is-top20">{dict.detail.top20}</span> : null}
        <span className="detail-date">
          {dict.detail.lastChecked}: {skill.lastCheckedAt}
        </span>
      </div>

      <p className="detail-summary">
        {language === 'zh' ? skill.summaryZh : skill.summary}
      </p>
      <p className="detail-notes">{language === 'zh' ? skill.notesZh : skill.notes}</p>

      <div className="tag-row">
        {skill.tags.map((tag) => (
          <span className="skill-tag" key={`${skill.slug}-${tag}`}>
            {tag}
          </span>
        ))}
      </div>

      <div className="detail-links">
        <a className="primary-link" href={skill.clawhubUrl} target="_blank" rel="noreferrer">
          {dict.detail.openClawHub}
        </a>
        <a className="ghost-link" href={skill.githubSearchUrl} target="_blank" rel="noreferrer">
          {dict.detail.searchGithub}
        </a>
        <Link className="ghost-link" to="/skills">
          {dict.detail.back}
        </Link>
      </div>
    </section>
  )
}
