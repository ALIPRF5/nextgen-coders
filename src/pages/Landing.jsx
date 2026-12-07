import { Link } from 'react-router-dom'
import LanguageToggle from '../components/LanguageToggle'
import { Logo } from '../components/Logo'
import Seo from '../components/Seo'
import ThemeToggle from '../components/ThemeToggle'
import { ArrowRight, ArrowUpRight, CheckIcon, InstagramIcon, MapPinIcon } from '../components/icons'
import { CLUB_BASE, STARTUP_BASE } from '../data/routes'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'
import { useReveal } from '../lib/useReveal'

const MAP_LAT = 27.1536
const MAP_LON = -13.2033
const MAP_BBOX = '-13.35,27.05,-13.05,27.26'
const MAP_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${MAP_BBOX}&layer=mapnik&marker=${MAP_LAT}%2C${MAP_LON}`
const MAP_LINK = `https://www.openstreetmap.org/?mlat=${MAP_LAT}&mlon=${MAP_LON}#map=13/${MAP_LAT}/${MAP_LON}`

function PortalPanel({ to, data, dark = false, delay = 0 }) {
  return (
    <Link
      to={to}
      aria-label={data.alt}
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className={`group relative flex min-h-[430px] flex-col justify-between rounded-card border p-6 transition-transform duration-300 hover:-translate-y-1.5 sm:min-h-[500px] sm:p-9 ${
        dark
          ? 'border-night bg-night text-white hover:border-accent'
          : 'border-fg/15 bg-surface text-fg hover:border-accent'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
              dark ? 'text-white/50' : 'text-muted'
            }`}
          >
            {data.number} / {data.kicker}
          </p>
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-night ${
              dark ? 'border-white/25 text-white' : 'border-fg/20 text-fg'
            }`}
          >
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        <h2 className="display mt-12 text-[clamp(3rem,7vw,5.4rem)] leading-none sm:mt-16">
          {data.title}
        </h2>
        <p
          className={`mt-4 max-w-md text-[15px] leading-relaxed ${
            dark ? 'text-white/65' : 'text-muted'
          }`}
        >
          {data.text}
        </p>

        <ul className="mt-7 space-y-2.5">
          {data.points.map((point) => (
            <li
              key={point}
              className={`flex items-center gap-2.5 text-[13.5px] font-medium ${
                dark ? 'text-white/85' : 'text-fg/85'
              }`}
            >
              <CheckIcon
                className={`h-4 w-4 shrink-0 ${dark ? 'text-accent' : 'text-accent-text'}`}
              />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <span
        className={`mt-10 inline-flex w-full items-center justify-between gap-2 rounded-full px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors sm:w-fit ${
          dark
            ? 'bg-accent text-night'
            : 'bg-fg text-ink group-hover:bg-accent group-hover:text-night'
        }`}
      >
        {data.cta}
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  )
}

export default function Landing() {
  const { t } = useI18n()
  useReveal('portal')

  const marqueeItems = [
    'NEXTGEN CODERS',
    t.landing.club.kicker,
    t.landing.startup.kicker,
    t.common.school,
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Seo page="landing" path="/" />

      <header className="border-b border-fg/10 bg-ink/90 backdrop-blur-md">
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Link to="/" aria-label={`NEXTGEN CODERS — ${t.landing.footerNote}`} className="shrink-0">
            <Logo compactOnMobile />
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div
        className="marquee-mask overflow-hidden border-b border-fg/10 bg-night py-2.5"
        aria-hidden="true"
      >
        <div className="marquee-track flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-5 whitespace-nowrap px-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent"
                >
                  {item}
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main id="main" className="flex-1">
        <section className="border-b border-fg/10">
          <div className="shell py-14 sm:py-20 lg:py-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow">
                <span
                  className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent"
                  aria-hidden="true"
                />
                {t.landing.eyebrow}
              </p>
              <p className="pill border-fg/15 text-muted">{t.common.school}</p>
            </div>

            <h1 className="display display-tight animate-rise mt-8 max-w-5xl text-[clamp(2.8rem,8.4vw,7.4rem)]">
              {t.landing.title}
            </h1>
            <p className="animate-rise mt-7 max-w-2xl text-[17px] leading-relaxed text-muted [animation-delay:140ms] sm:text-lg">
              {t.landing.lead}
            </p>
          </div>
        </section>

        <section className="shell py-10 sm:py-14" aria-label={t.landing.selectorLabel}>
          <div className="grid gap-5 lg:grid-cols-2">
            <PortalPanel to={CLUB_BASE} data={t.landing.club} />
            <PortalPanel to={STARTUP_BASE} data={t.landing.startup} dark delay={80} />
          </div>

          <div
            data-reveal
            className="mt-10 grid gap-4 border-t border-fg/10 pt-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12"
          >
            <h2 className="display text-2xl sm:text-3xl">{t.landing.noteTitle}</h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
              {t.landing.noteText}
            </p>
          </div>
        </section>

        <section className="border-y border-fg/10 bg-raised">
          <div className="shell py-12 sm:py-16">
            <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
              <div data-reveal>
                <p className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {t.landing.mapEyebrow}
                </p>
                <h2 className="display mt-4 text-[clamp(2rem,4.8vw,3.8rem)]">
                  {t.landing.mapTitle}
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                  {t.landing.mapText}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <p className="pill border-fg/15 bg-surface text-fg">
                    <MapPinIcon className="h-3.5 w-3.5 text-accent-text" />
                    {t.landing.mapCity}
                  </p>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-fg transition-colors hover:text-accent-text"
                  >
                    {t.landing.mapCta}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
                <p className="meta mt-4">{t.landing.mapNote}</p>
              </div>

              <figure
                data-reveal
                className="photo-frame m-0 w-full transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden rounded-[4px] bg-raised">
                  <iframe
                    title={t.landing.mapAlt}
                    src={MAP_EMBED}
                    className="h-[320px] w-full border-0 sm:h-[430px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-night bg-night px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    <MapPinIcon className="h-3.5 w-3.5 text-accent" />
                    {t.landing.mapLabel}
                  </span>
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-night">
                  <span>{t.landing.mapCity}</span>
                  <span className="text-night/50">{t.landing.mapLabel}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-fg/10">
        <div className="shell flex flex-col gap-3 py-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to={CLUB_BASE}
              className="font-semibold uppercase tracking-[0.14em] transition-colors hover:text-fg"
            >
              {t.common.clubSite}
            </Link>
            <Link
              to={STARTUP_BASE}
              className="font-semibold uppercase tracking-[0.14em] transition-colors hover:text-fg"
            >
              {t.common.startupSite}
            </Link>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={SITE.instagramHandle}
              className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.14em] transition-colors hover:text-fg"
            >
              <InstagramIcon className="h-4 w-4" />
              {SITE.instagramHandle}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold uppercase tracking-[0.14em] transition-colors hover:text-fg"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
