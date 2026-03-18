import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { skills, type SkillStatus } from '../data/skills'
import { useI18n } from '../i18n'
import { filterAndSortSkills, type SkillSort } from '../lib/skills'

const statusClassMap: Record<SkillStatus, string> = {
  active: 'status-chip is-good',
  installed: 'status-chip is-stable',
  not_installed: 'status-chip is-muted',
  deferred: 'status-chip is-warn',
}

function parseStatus(value: string | null): SkillStatus | 'all' {
  if (
    value === 'active' ||
    value === 'installed' ||
    value === 'not_installed' ||
    value === 'deferred'
  ) {
    return value
  }

  return 'all'
}

function parseSort(value: string | null): SkillSort {
  return value === 'name' ? 'name' : 'priority'
}

export function SkillsPage() {
  const { dict, language } = useI18n()
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const status = parseStatus(searchParams.get('status'))
  const top20Only = searchParams.get('top20') === '1'
  const sort = parseSort(searchParams.get('sort'))

  const statusOptions: Array<{ value: SkillStatus | 'all'; label: string }> = [
    { value: 'all', label: dict.skills.options.all },
    { value: 'active', label: dict.skills.options.active },
    { value: 'installed', label: dict.skills.options.installed },
    { value: 'not_installed', label: dict.skills.options.notInstalled },
    { value: 'deferred', label: dict.skills.options.deferred },
  ]

  const sortOptions: Array<{ value: SkillSort; label: string }> = [
    { value: 'priority', label: dict.skills.options.priority },
    { value: 'name', label: dict.skills.options.name },
  ]

  const statusLabelMap: Record<SkillStatus, string> = {
    active: dict.skills.badges.active,
    installed: dict.skills.badges.installed,
    not_installed: dict.skills.badges.notInstalled,
    deferred: dict.skills.badges.deferred,
  }

  const visibleSkills = useMemo(
    () =>
      filterAndSortSkills({
        source: [...skills],
        query,
        status,
        top20Only,
        sort,
      }),
    [query, sort, status, top20Only],
  )

  const setParam = (next: {
    q?: string
    status?: SkillStatus | 'all'
    top20?: boolean
    sort?: SkillSort
  }) => {
    const params = new URLSearchParams(searchParams)

    if (next.q !== undefined) {
      if (next.q.trim()) {
        params.set('q', next.q.trim())
      } else {
        params.delete('q')
      }
    }

    if (next.status !== undefined) {
      if (next.status === 'all') {
        params.delete('status')
      } else {
        params.set('status', next.status)
      }
    }

    if (next.top20 !== undefined) {
      if (next.top20) {
        params.set('top20', '1')
      } else {
        params.delete('top20')
      }
    }

    if (next.sort !== undefined) {
      if (next.sort === 'priority') {
        params.delete('sort')
      } else {
        params.set('sort', next.sort)
      }
    }

    setSearchParams(params, { replace: true })
  }

  return (
    <section className="section-block directory-panel fade-up">
      <header className="directory-header">
        <div>
          <h2>{dict.skills.title}</h2>
          <p>{dict.skills.subtitle}</p>
        </div>
      </header>

      <div className="toolbar">
        <label className="search-field">
          <input
            className="skills-search-input"
            type="search"
            value={query}
            placeholder={dict.skills.placeholder}
            onChange={(event) => setParam({ q: event.target.value })}
          />
        </label>

        <div className="toolbar-controls">
          <label className="sort-field">
            <span>{dict.skills.status}</span>
            <select
              value={status}
              onChange={(event) => setParam({ status: parseStatus(event.target.value) })}
            >
              {statusOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="sort-field">
            <span>{dict.skills.sort}</span>
            <select
              value={sort}
              onChange={(event) => setParam({ sort: parseSort(event.target.value) })}
            >
              {sortOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <button
            className={`filter-chip ${top20Only ? 'is-active' : ''}`}
            type="button"
            onClick={() => setParam({ top20: !top20Only })}
          >
            {dict.skills.top20Only}
          </button>
        </div>
      </div>

      <div className="results-head" aria-live="polite">
        <p>
          {dict.skills.showing} {visibleSkills.length} / {skills.length}{' '}
          {language === 'zh' ? '项' : 'skills'}
        </p>
      </div>

      {visibleSkills.length === 0 ? (
        <div className="empty-state">
          <h3>{dict.skills.emptyTitle}</h3>
          <p>{dict.skills.emptyDesc}</p>
        </div>
      ) : (
        <div className="share-grid">
          {visibleSkills.map((skill) => (
            <article className="share-card" key={skill.slug}>
              <div className="share-topline">
                <span className="skill-index">#{skill.id}</span>
                <span className={statusClassMap[skill.status]}>
                  {statusLabelMap[skill.status]}
                </span>
                {skill.top20 ? (
                  <span className="status-chip is-top20">{dict.skills.badges.top20}</span>
                ) : null}
              </div>

              <h3>{skill.name}</h3>
              <p className="share-summary">
                {language === 'zh' ? skill.summaryZh : skill.summary}
              </p>
              <p className="share-notes">
                {language === 'zh' ? skill.notesZh : skill.notes}
              </p>

              <div className="tag-row">
                {skill.tags.map((tag) => (
                  <span className="skill-tag" key={`${skill.slug}-${tag}`}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="share-links">
                <Link className="ghost-link" to={`/skills/${skill.slug}`}>
                  {dict.skills.detail}
                </Link>
                <a
                  className="ghost-link"
                  href={skill.clawhubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {dict.skills.clawhub}
                </a>
                <a
                  className="ghost-link"
                  href={skill.githubSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {dict.skills.github}
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
