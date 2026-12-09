import { Link } from 'react-router-dom'
import { CLUB_BASE, PORTAL_PATH, startupPath } from '../data/routes'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'
import { LogoMark } from './Logo'
import { InstagramIcon, MailIcon } from './icons'

export default function StartupFooter() {
  const { t } = useI18n()

  const links = [
    { to: startupPath('/services'), label: t.startup.nav.services },
    { to: startupPath('/projects'), label: t.startup.nav.projects },
    { to: startupPath('/founders'), label: t.startup.nav.founders },
    { to: startupPath('/contact'), label: t.startup.nav.contact },
  ]

  return (
    <footer className="border-t border-white/15 bg-night text-white">
      <div className="shell pt-14 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.9fr] lg:gap-16">
          <div>
            <Link to={startupPath('')} className="flex items-center gap-3" aria-label="NEXTGEN CODERS">
              <LogoMark className="h-9 w-9" />
              <span className="display text-2xl leading-none text-white">
                Nextgen Coders<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[15.5px] leading-relaxed text-white/70">
              {t.startup.footer.blurb}
            </p>
            <p className="mt-3 font-mono text-[12px] text-white/60">{t.startup.footer.label}</p>

            <div className="mt-7 flex items-center gap-2">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                aria-label={SITE.instagramHandle}
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="grid h-11 w-11 place-items-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                aria-label={SITE.email}
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label={t.startup.footer.navTitle}>
            <h2 className="font-mono text-[11.5px] text-white/60">{t.startup.footer.navTitle}</h2>
            <ul className="mt-3 space-y-1">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 items-center text-[14px] text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[11.5px] text-white/60">{t.startup.footer.contactTitle}</h2>
            <ul className="mt-3 space-y-1">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-11 items-center gap-2.5 break-all text-[14px] text-white/80 transition-colors hover:text-white"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 text-[14px] text-white/80 transition-colors hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <Link
                  to={CLUB_BASE}
                  className="inline-flex min-h-11 items-center text-[14px] text-white/80 transition-colors hover:text-white"
                >
                  {t.startup.nav.clubSite}
                </Link>
              </li>
            </ul>
            <p className="mt-3 max-w-[16rem] font-mono text-[12px] leading-relaxed text-white/60">
              {t.common.location}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 py-5 font-mono text-[12px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.startup.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link
              to="/privacy"
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              {t.footer.privacy}
            </Link>
            <Link
              to={CLUB_BASE}
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              {t.startup.nav.clubSite}
            </Link>
            <Link
              to={PORTAL_PATH}
              className="inline-flex min-h-11 items-center transition-colors hover:text-white"
            >
              {t.common.portal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
