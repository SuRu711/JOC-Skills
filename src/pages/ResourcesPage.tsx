import { skills } from '../data/skills'
import { useI18n } from '../i18n'

export function ResourcesPage() {
  const { dict } = useI18n()
  const pending = skills.filter((skill) => skill.status === 'not_installed')

  const externalResources = [
    {
      name: dict.resources.repoName,
      url: 'https://github.com/openclaw/clawhub',
      note: dict.resources.repoNote,
    },
    {
      name: dict.resources.searchName,
      url: 'https://clawhub.ai/skills',
      note: dict.resources.searchNote,
    },
    {
      name: dict.resources.siteName,
      url: 'https://openclaw.ai',
      note: dict.resources.siteNote,
    },
  ]

  return (
    <section className="section-block resources-panel fade-up">
      <header className="directory-header">
        <div>
          <h2>{dict.resources.title}</h2>
          <p>{dict.resources.subtitle}</p>
        </div>
      </header>

      <div className="resource-grid">
        {externalResources.map((resource) => (
          <article className="resource-card" key={resource.url}>
            <h3>{resource.name}</h3>
            <p>{resource.note}</p>
            <a className="ghost-link" href={resource.url} target="_blank" rel="noreferrer">
              {dict.resources.open}
            </a>
          </article>
        ))}
      </div>

      <section className="pending-panel">
        <h3>
          {dict.resources.pendingTitle} ({pending.length})
        </h3>
        <p>{dict.resources.pendingDesc}</p>
        <div className="pending-list">
          {pending.map((skill) => (
            <a key={skill.slug} href={skill.clawhubUrl} target="_blank" rel="noreferrer">
              {skill.name} · {dict.skills.badges.notInstalled}
            </a>
          ))}
        </div>
      </section>
    </section>
  )
}
