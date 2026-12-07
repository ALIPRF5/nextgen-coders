import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export default function CtaBand({ eyebrow, title, text, to = '/club/join', label, children }) {
  const { t } = useI18n()

  return (
    <section className="border-y border-white/15 bg-night text-white">
      <div className="shell grid gap-9 py-16 sm:py-20 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
        <div>
          {eyebrow && <p className="font-mono text-[11.5px] text-white/50">{eyebrow}</p>}
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.1rem,4.6vw,4rem)]">{title}</h2>
          {text && (
            <p className="mt-5 max-w-[52ch] text-[15.5px] leading-relaxed text-white/65">{text}</p>
          )}
        </div>
        <div className="lg:justify-self-end">
          {children ?? (
            <Link to={to} className="btn-primary">
              {label ?? t.common.joinCta}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
