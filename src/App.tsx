import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { AppLayout } from './components/AppLayout'
import { I18nProvider } from './i18n'
import { HomePage } from './pages/HomePage'
import { ResourcesPage } from './pages/ResourcesPage'
import { SkillDetailPage } from './pages/SkillDetailPage'
import { SkillsPage } from './pages/SkillsPage'

export type ThemeMode = 'system' | 'light' | 'dark'

function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'system'
  }

  const saved = window.localStorage.getItem('joc-theme')
  if (saved === 'system' || saved === 'light' || saved === 'dark') {
    return saved
  }

  return 'system'
}

function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(readStoredTheme())

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem('joc-theme', themeMode)
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = () => {
      const resolved =
        themeMode === 'system'
          ? mediaQuery.matches
            ? 'dark'
            : 'light'
          : themeMode

      document.documentElement.dataset.theme = resolved
    }

    applyTheme()

    if (themeMode !== 'system') {
      return
    }

    mediaQuery.addEventListener('change', applyTheme)
    return () => mediaQuery.removeEventListener('change', applyTheme)
  }, [themeMode])

  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<AppLayout themeMode={themeMode} setThemeMode={setThemeMode} />}
          >
            <Route index element={<HomePage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="skills/:slug" element={<SkillDetailPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="*" element={<Navigate to="/skills" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}

export default App
