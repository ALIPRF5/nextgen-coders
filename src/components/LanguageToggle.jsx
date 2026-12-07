import { useI18n } from '../i18n'

export default function LanguageToggle() {
  const { lang, setLang, t } = useI18n()

  return (
    <div
      className="flex items-center gap-1.5 font-mono text-[11px]"
      role="group"
      aria-label={t.common.language}
    >
      {[
        ['fr', 'FR'],
        ['en', 'EN'],
      ].map(([code, label], index) => (
        <span key={code} className="flex items-center gap-1.5">
          {index === 1 && (
            <span className="text-line" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            aria-label={code === 'fr' ? 'Français' : 'English'}
            className={`py-1 transition-colors ${
              lang === code
                ? 'text-fg underline decoration-accent decoration-2 underline-offset-4'
                : 'text-muted hover:text-fg'
            }`}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  )
}
