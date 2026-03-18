import { createContext, createElement, useContext, useMemo, useState, type ReactNode } from 'react'

export type Language = 'zh' | 'en'

type I18nDictionary = {
  layout: {
    subtitle: string
    navHome: string
    navSkills: string
    navResources: string
    repo: string
    footer: string
  }
  home: {
    eyebrow: string
    title: string
    copy: string
    browse: string
    openResources: string
    totalSkills: string
    fromList: string
    top20Tracked: string
    top20Coverage: string
    activeNow: string
    readyFlow: string
    notInstalled: string
    candidates: string
  }
  skills: {
    title: string
    subtitle: string
    placeholder: string
    status: string
    sort: string
    top20Only: string
    showing: string
    emptyTitle: string
    emptyDesc: string
    detail: string
    clawhub: string
    github: string
    badges: {
      top20: string
      active: string
      installed: string
      notInstalled: string
      deferred: string
    }
    options: {
      all: string
      active: string
      installed: string
      notInstalled: string
      deferred: string
      priority: string
      name: string
    }
  }
  detail: {
    title: string
    notFoundTitle: string
    notFoundDesc: string
    back: string
    top20: string
    lastChecked: string
    openClawHub: string
    searchGithub: string
  }
  resources: {
    title: string
    subtitle: string
    open: string
    pendingTitle: string
    pendingDesc: string
    repoName: string
    repoNote: string
    searchName: string
    searchNote: string
    siteName: string
    siteNote: string
  }
}

const dictionaries: Record<Language, I18nDictionary> = {
  en: {
    layout: {
      subtitle: 'Personal skill sharing site',
      navHome: 'Home',
      navSkills: 'Skills',
      navResources: 'Resources',
      repo: 'ClawHub Repo',
      footer:
        'Personal curated skill library. Sources are linked per skill card and detail page.',
    },
    home: {
      eyebrow: 'Curated by JOC',
      title: 'A personal sharing site for practical agent skills.',
      copy:
        'This site tracks your skill stack, shows what is active right now, and links to external sources for each item.',
      browse: 'Browse Skills',
      openResources: 'Open Resources',
      totalSkills: 'Total skills',
      fromList: 'From your current list',
      top20Tracked: 'Top20 tracked',
      top20Coverage: 'Market list coverage',
      activeNow: 'Active now',
      readyFlow: 'Ready in your workflow',
      notInstalled: 'Not installed',
      candidates: 'Candidates to evaluate',
    },
    skills: {
      title: 'Skills',
      subtitle: 'Share list, notes, and source links for each skill.',
      placeholder: 'Filter by name, summary, notes, or tags...',
      status: 'Status',
      sort: 'Sort',
      top20Only: 'Top20 only',
      showing: 'Showing',
      emptyTitle: 'No skills match this filter.',
      emptyDesc: 'Clear query or switch status to see more items.',
      detail: 'Detail',
      clawhub: 'ClawHub',
      github: 'GitHub',
      badges: {
        top20: 'Top20',
        active: 'Active',
        installed: 'Installed',
        notInstalled: 'Not installed',
        deferred: 'Deferred',
      },
      options: {
        all: 'All',
        active: 'Active',
        installed: 'Installed',
        notInstalled: 'Not installed',
        deferred: 'Deferred',
        priority: 'Priority',
        name: 'Name',
      },
    },
    detail: {
      title: 'Skill Detail',
      notFoundTitle: 'Skill not found',
      notFoundDesc: 'The requested slug does not exist in your list.',
      back: 'Back to Skills',
      top20: 'Top20 list',
      lastChecked: 'Last checked',
      openClawHub: 'Open in ClawHub',
      searchGithub: 'Search GitHub',
    },
    resources: {
      title: 'Resources',
      subtitle: 'External links for source lookup, attribution, and follow-up installation.',
      open: 'Open link',
      pendingTitle: 'Not installed yet',
      pendingDesc: 'These are currently tracked but not installed in your environment.',
      repoName: 'ClawHub repository',
      repoNote: 'Main upstream project and reference implementation.',
      searchName: 'ClawHub skill search',
      searchNote: 'Browse and discover skills in the public registry.',
      siteName: 'OpenClaw site',
      siteNote: 'Project context and ecosystem links.',
    },
  },
  zh: {
    layout: {
      subtitle: '个人技能分享站',
      navHome: '首页',
      navSkills: '技能',
      navResources: '资源',
      repo: 'ClawHub 仓库',
      footer: '个人整理的技能库。每个技能卡片和详情页都附了来源链接。',
    },
    home: {
      eyebrow: 'JOC 个人整理',
      title: '一个专注实用 Agent Skill 的个人分享站。',
      copy: '这里记录我的技能栈、当前激活项，以及每个技能对应的外部来源链接。',
      browse: '浏览技能',
      openResources: '打开资源',
      totalSkills: '技能总数',
      fromList: '来自你的当前清单',
      top20Tracked: 'Top20 跟踪',
      top20Coverage: '热门清单覆盖',
      activeNow: '当前活跃',
      readyFlow: '可直接用于工作流',
      notInstalled: '未安装',
      candidates: '可评估候选项',
    },
    skills: {
      title: '技能列表',
      subtitle: '展示技能清单、个人备注和来源链接。',
      placeholder: '按名称、摘要、备注或标签筛选...',
      status: '状态',
      sort: '排序',
      top20Only: '仅看 Top20',
      showing: '显示',
      emptyTitle: '没有匹配当前筛选条件的技能。',
      emptyDesc: '请清空关键词或切换状态后重试。',
      detail: '详情',
      clawhub: 'ClawHub',
      github: 'GitHub',
      badges: {
        top20: 'Top20',
        active: '活跃',
        installed: '已安装',
        notInstalled: '未安装',
        deferred: '暂缓',
      },
      options: {
        all: '全部',
        active: '活跃',
        installed: '已安装',
        notInstalled: '未安装',
        deferred: '暂缓',
        priority: '按清单顺序',
        name: '按名称',
      },
    },
    detail: {
      title: '技能详情',
      notFoundTitle: '未找到该技能',
      notFoundDesc: '当前清单中不存在这个 slug。',
      back: '返回技能列表',
      top20: 'Top20 清单',
      lastChecked: '最近检查',
      openClawHub: '在 ClawHub 中打开',
      searchGithub: '搜索 GitHub',
    },
    resources: {
      title: '资源链接',
      subtitle: '用于查源、归档和后续安装的外部链接。',
      open: '打开链接',
      pendingTitle: '尚未安装',
      pendingDesc: '这些技能已纳入跟踪，但当前环境尚未安装。',
      repoName: 'ClawHub 仓库',
      repoNote: '主仓库与参考实现。',
      searchName: 'ClawHub 技能搜索',
      searchNote: '在公开技能库中检索技能。',
      siteName: 'OpenClaw 官网',
      siteNote: '项目背景与生态入口。',
    },
  },
}

type I18nContextType = {
  language: Language
  setLanguage: (value: Language) => void
  dict: I18nDictionary
}

const I18nContext = createContext<I18nContextType | null>(null)

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const stored = window.localStorage.getItem('joc-language')
  if (stored === 'zh' || stored === 'en') {
    return stored
  }

  return window.navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(detectInitialLanguage())

  const value = useMemo(
    () => ({
      language,
      setLanguage: (next: Language) => {
        setLanguage(next)
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('joc-language', next)
        }
      },
      dict: dictionaries[language],
    }),
    [language],
  )

  return createElement(I18nContext.Provider, { value }, children)
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider')
  }

  return context
}
