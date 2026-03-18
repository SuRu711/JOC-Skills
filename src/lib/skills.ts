import type { SkillEntry, SkillStatus } from '../data/skills'

export type SkillSort = 'priority' | 'name'

export function matchesQuery(skill: SkillEntry, query: string) {
  if (!query) {
    return true
  }

  const token = query.trim().toLowerCase()
  const corpus = [
    skill.name,
    skill.slug,
    skill.summary,
    skill.summaryZh,
    skill.notes,
    skill.notesZh,
    ...skill.tags,
    skill.status,
  ]
    .join(' ')
    .toLowerCase()

  return corpus.includes(token)
}

export function filterAndSortSkills(options: {
  source: SkillEntry[]
  query: string
  status: SkillStatus | 'all'
  top20Only: boolean
  sort: SkillSort
}) {
  const { source, query, status, top20Only, sort } = options

  const filtered = source.filter((skill) => {
    if (status !== 'all' && skill.status !== status) {
      return false
    }

    if (top20Only && !skill.top20) {
      return false
    }

    return matchesQuery(skill, query)
  })

  if (sort === 'name') {
    return filtered.sort((a, b) =>
      a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }),
    )
  }

  return filtered.sort((a, b) => a.id - b.id)
}

export function getStatusCounts(source: SkillEntry[]) {
  return source.reduce(
    (acc, item) => {
      acc[item.status] += 1
      return acc
    },
    { active: 0, installed: 0, not_installed: 0, deferred: 0 },
  )
}
