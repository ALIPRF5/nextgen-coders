import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp'
import CtaBand from '../components/CtaBand'
import HeroSlideshow from '../components/HeroSlideshow'
import Seo from '../components/Seo'
import Terminal from '../components/Terminal'
import TrackCard from '../components/TrackCard'
import { InstagramIcon, MapPinIcon } from '../components/icons'
import { heroSlides } from '../data/hero'
import { SITE } from '../data/site'
import { tracks } from '../data/tracks'
import { pick, useI18n } from '../i18n'
import { useEvents } from '../lib/EventsContext'

export default function Home() {
  const { t, lang } = useI18n()
  const { nextEvent } = useEvents()

  return (
    <>
      <Seo page="home" path="/club" />

      <section data-hero className="border-b border-line">
        <div className="shell pt-12 sm:pt-16">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <h1 className="display display-tight text-[clamp(2.4rem,5.8vw,4.8rem)]">
                <span className="block">{t.home.titleLine1}</span>
                <span className="block">{t.home.titleLine2}</span>
              </h1>

              <p className="hero-lead mt-7 max-w-[52ch] text-[16.5px] leading-relaxed text-muted">
                {t.home.lead}
              </p>

              <div className="hero-extra mt-8 flex flex-wrap gap-3">
                <Link to="/club/join" className="btn-primary">
                  {t.common.joinCta}
                </Link>
                <Link to="/club/events" className="btn-outline">
                  {t.common.seeEvents}
                </Link>
              </div>

              <p className="mt-8 font-mono text-[11.5px] text-muted">
                {t.common.location.replace(' · ', ', ')}
              </p>
            </div>

            <Terminal />
          </div>

          <div className="mt-12 sm:mt-16">
            <HeroSlideshow slides={heroSlides} lang={lang} school={t.common.school} />
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-line pt-6 pb-12 sm:pb-16">
            {t.home.stats.map((stat) => (
              <div key={stat.label}>
                <p className="display text-4xl leading-none sm:text-5xl">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-2 font-mono text-[11px] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="pb-10 font-mono text-[11px] text-muted sm:pb-14">{t.home.statsLabel}</p>
        </div>
      </section>

      <section className="bg-accent text-black">
        <div className="shell grid gap-5 py-10 sm:py-12 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-14">
          <p className="font-mono text-[11px] text-black/60">{t.home.mottoLabel}</p>
          <p className="display text-[clamp(2rem,5.6vw,4.4rem)] leading-[0.95]">{SITE.tagline}</p>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <h2 className="display text-4xl sm:text-5xl">{t.home.whatTitle}</h2>
            <Link
              to="/club/about"
              className="mt-6 inline-block font-mono text-[11.5px] text-fg"
            >
              <span className="link-quiet">{t.home.aboutCta}</span>
            </Link>
          </div>

          <div data-stagger className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {t.home.pillars.map((pillar) => (
              <div key={pillar.title} className="border-t border-line pt-5">
                <h3 className="display text-[1.6rem] leading-none">{pillar.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="shell py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="display text-4xl sm:text-5xl">{t.home.tracksTitle}</h2>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted">
                {t.home.tracksLead}
              </p>
            </div>
            <Link
              to="/club/tracks"
              className="hidden font-mono text-[11.5px] text-fg sm:inline-block"
            >
              <span className="link-quiet">{t.common.seeTracks}</span>
            </Link>
          </div>

          <div data-stagger className="mt-10 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => (
              <TrackCard key={track.id} track={track} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
            <div>
              <h3 className="display text-2xl">{t.tracks.ctaTitle}</h3>
              <p className="mt-1 max-w-[52ch] text-[13.5px] leading-relaxed text-muted">
                {t.tracks.ctaText}
              </p>
            </div>
            <Link to="/club/join" className="btn-primary">
              {t.common.joinCta}
            </Link>
          </div>
        </div>
      </section>

      {nextEvent && (
        <section className="bg-night text-white">
          <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <div>
              <p className="font-mono text-[11.5px] text-white/45">{t.home.nextEyebrow}</p>
              <h2 className="display mt-4 text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.9]">
                {nextEvent.badge.top}{' '}
                <span className="text-white/45">{nextEvent.badge.bottom}</span>
              </h2>
              <p className="display mt-4 max-w-[26ch] text-[clamp(1.3rem,2.6vw,1.9rem)] leading-[1.1] text-white/90">
                {pick(nextEvent.title, lang)}
              </p>
              <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-accent">
                <span>
                  {pick(nextEvent.date, lang)}
                  {nextEvent.dateNote ? `, ${pick(nextEvent.dateNote, lang)}` : ''}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.common.location.replace(' · ', ', ')}
                </span>
              </p>
              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-white/65">
                {pick(nextEvent.description, lang)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/club/events" className="btn-primary">
                {t.home.nextCta}
              </Link>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/30 text-white hover:border-white"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-line">
        <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <figure>
            <img
              src="/images/about-stage.webp"
              alt={t.home.aboutImageAlt}
              width="800"
              height="1000"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full max-w-[420px] border border-line object-cover"
            />
            <figcaption className="mt-3 font-mono text-[11px] text-muted">
              {t.home.aboutImageCaption}
            </figcaption>
          </figure>

          <div>
            <h2 className="display text-4xl sm:text-5xl">{t.home.aboutTitle}</h2>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-muted">
              {t.home.aboutText}
            </p>
            <Link to="/club/about" className="btn-outline mt-8">
              {t.home.aboutCta}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand eyebrow={t.home.ctaEyebrow} title={t.home.ctaTitle} text={t.home.ctaText}>
        <Link to="/club/join" className="btn-primary">
          {t.common.joinCta}
        </Link>
      </CtaBand>
    </>
  )
}
