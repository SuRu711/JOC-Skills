import { useI18n, type Language } from '../i18n'

const options: Array<{ value: Language; label: string }> = [
  { value: 'zh', label: '中' },
  { value: 'en', label: 'EN' },
]

export function LanguageToggle() {
  const { language, setLanguage } = useI18n()

  return (
    <div className="lang-toggle" role="group" aria-label="Language switch">
      {options.map((item) => (
        <button
          className={language === item.value ? 'is-active' : ''}
          type="button"
          key={item.value}
          data-lang={item.value}
          onClick={() => setLanguage(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
