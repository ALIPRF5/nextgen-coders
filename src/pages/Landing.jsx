import { Link, useLocation } from 'react-router-dom'
import LanguageToggle from '../components/LanguageToggle'
import { Logo, LogoMark } from '../components/Logo'
import Seo from '../components/Seo'
import ThemeToggle from '../components/ThemeToggle'
import { CheckIcon, InstagramIcon, MapPinIcon } from '../components/icons'
import { CLUB_BASE, STARTUP_BASE } from '../data/routes'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'
import { usePageReveal } from '../lib/usePageReveal'

const MAP_LAT = 27.1536
const MAP_LON = -13.2033
const MAP_BBOX = '-13.35,27.05,-13.05,27.26'
const MAP_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${MAP_BBOX}&layer=mapnik&marker=${MAP_LAT}%2C${MAP_LON}`
const MAP_LINK = `https://www.openstreetmap.org/?mlat=${MAP_LAT}&mlon=${MAP_LON}#map=13/${MAP_LAT}/${MAP_LON}`

function PortalPanel({ to, data, inverse = false }) {
  return (
    <Link
      to={to}
      aria-label={data.alt}
      className={`group flex min-h-[430px] flex-col justify-between p-7 transition-colors sm:min-h-[480px] sm:p-10 ${
        inverse ? 'bg-fg text-ink' : 'bg-ink text-fg hover:bg-raised'
      }`}
    >
      <div>
        <p className="font-mono text-[11px] opacity-60">{data.kicker}</p>

        <h2 className="display mt-14 text-[clamp(3rem,7vw,5.2rem)] leading-none sm:mt-20">
          {data.title}
        </h2>
        <p className={`mt-5 max-w-[38ch] text-[15px] leading-relaxed ${inverse ? 'opacity-70' : 'text-muted'}`}>
          {data.text}
        </p>

        <ul className="mt-8 space-y-2.5">
          {data.points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-[13.5px] font-medium">
              <CheckIcon className="h-3.5 w-3.5 shrink-0 text-accent" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <span className="mt-10 inline-block w-fit border-b border-current pb-1 text-[13px] font-medium">
        {data.cta}
      </span>
    </Link>
  )
}

export default function Landing() {
  const { t } = useI18n()
  const { pathname } = useLocation()

  usePageReveal(pathname)

  const facts = [
    'NEXTGEN CODERS',
    t.common.location.replace(' · ', ', '),
    ...t.home.stats.map((stat) => `${stat.value} ${stat.label}`),
    t.landing.club.points[0],
    t.landing.startup.points[0],
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Seo page="landing" path="/" />

      <header className="border-b border-line">
        <div className="shell flex h-[76px] items-center justify-between gap-4">
          <Link to="/" aria-label={`NEXTGEN CODERS — ${t.landing.footerNote}`} className="shrink-0">
            <Logo compactOnMobile />
          </Link>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="marquee-mask overflow-hidden border-b border-white/15 bg-night py-2.5" aria-hidden="true">
        <div className="marquee-track flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {facts.map((fact) => (
                <span
                  key={`${copy}-${fact}`}
                  className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-[10.5px] text-white/55"
                >
                  {fact}
                  <span className="h-1 w-1 bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main id="main" className="flex-1">
        <section data-hero className="border-b border-line">
          <div className="shell py-14 sm:py-20 lg:py-24">
            <p className="hero-extra font-mono text-[11.5px] text-muted">
              {t.common.location.replace(' · ', ', ')}
            </p>

            <h1 className="display display-tight mt-7 max-w-5xl text-[clamp(2.7rem,7.6vw,6.6rem)]">
              {t.landing.title}
            </h1>
            <p className="hero-lead mt-7 max-w-[56ch] text-[16.5px] leading-relaxed text-muted">
              {t.landing.lead}
            </p>
          </div>
        </section>

        <section className="shell py-10 sm:py-14" aria-label={t.landing.selectorLabel}>
          <div data-stagger className="grid border border-line lg:grid-cols-2">
            <PortalPanel to={CLUB_BASE} data={t.landing.club} />
            <div className="border-t border-line lg:border-l lg:border-t-0">
              <PortalPanel to={STARTUP_BASE} data={t.landing.startup} inverse />
            </div>
          </div>

          <div className="mt-12 grid gap-4 border-t border-line pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="display text-2xl sm:text-3xl">{t.landing.noteTitle}</h2>
            <p className="max-w-[58ch] text-[15px] leading-relaxed text-muted">
              {t.landing.noteText}
            </p>
          </div>
        </section>

        <section className="border-y border-line">
          <div className="shell py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
              <div>
                <h2 className="display text-[clamp(2rem,4.8vw,3.6rem)]">{t.landing.mapTitle}</h2>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
                  {t.landing.mapText}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <p className="inline-flex items-center gap-2 font-mono text-[11.5px] text-fg">
                    <MapPinIcon className="h-3.5 w-3.5 text-accent-text" />
                    {t.landing.mapCity}
                  </p>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-[11.5px] text-fg"
                  >
                    <span className="link-quiet">{t.landing.mapCta}</span>
                  </a>
                </div>
                <p className="mt-4 font-mono text-[11px] text-muted">{t.landing.mapNote}</p>
              </div>

              <div className="panel overflow-hidden">
                <div className="relative">
                  <iframe
                    title={t.landing.mapAlt}
                    src={MAP_EMBED}
                    className="h-[320px] w-full border-0 sm:h-[420px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 border border-black bg-black px-2.5 py-1 font-mono text-[10px] text-white">
                    <MapPinIcon className="h-3 w-3 text-accent" />
                    {t.landing.mapLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="flex items-center gap-2.5" aria-label="NEXTGEN CODERS">
            <LogoMark className="h-7 w-7" />
            <span className="text-[13px] font-semibold uppercase tracking-[-0.01em]">
              Nextgen Coders<span className="text-accent">.</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] text-muted">
            <Link to={CLUB_BASE} className="transition-colors hover:text-fg">
              {t.common.clubSite}
            </Link>
            <Link to={STARTUP_BASE} className="transition-colors hover:text-fg">
              {t.common.startupSite}
            </Link>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-fg"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              {SITE.instagramHandle}
            </a>
            <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-fg">
              {SITE.email}
            </a>
          </div>
        </div>
        <div className="shell border-t border-line py-4 font-mono text-[10.5px] text-muted">
          {t.footer.rights}
        </div>
      </footer>
    </div>
  )
}
