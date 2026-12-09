import { useI18n } from '../i18n'
import { useTheme } from '../lib/theme'
import { MoonIcon, SunIcon } from './icons'

export default function ThemeToggle({ withLabel = false }) {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()
  const isDark = theme === 'dark'
  const label = isDark ? t.common.switchToLight : t.common.switchToDark

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex min-h-11 items-center justify-center gap-2 border border-line text-fg transition-colors hover:border-fg ${
        withLabel ? 'px-3' : 'h-11 w-11'
      }`}
    >
      {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
      {withLabel && (
        <span className="font-mono text-[11px]">{isDark ? t.common.lightMode : t.common.darkMode}</span>
      )}
    </button>
  )
}
