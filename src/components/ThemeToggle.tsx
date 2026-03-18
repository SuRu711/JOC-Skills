import type { ThemeMode } from '../App'

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === 'light') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.25" />
        <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
      </svg>
    )
  }

  if (mode === 'dark') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.4 14.1A8.5 8.5 0 1 1 10 3.7a7 7 0 1 0 10.4 10.4Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2.5" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  )
}

export function ThemeToggle(props: {
  themeMode: ThemeMode
  setThemeMode: (value: ThemeMode) => void
}) {
  const { themeMode, setThemeMode } = props
  const options: ThemeMode[] = ['system', 'light', 'dark']

  return (
    <div className="theme-toggle" role="group" aria-label="Theme mode">
      {options.map((mode) => (
        <button
          className={themeMode === mode ? 'is-active' : ''}
          key={mode}
          type="button"
          onClick={() => setThemeMode(mode)}
          aria-label={`${mode} theme`}
        >
          <ThemeIcon mode={mode} />
        </button>
      ))}
    </div>
  )
}
