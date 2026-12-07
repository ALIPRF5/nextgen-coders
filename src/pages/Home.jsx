import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import HeroSlideshow from '../components/HeroSlideshow'
import Seo from '../components/Seo'
import Terminal from '../components/Terminal'
import TrackCard from '../components/TrackCard'
import { InstagramIcon, MapPinIcon } from '../components/icons'
import { heroSlides } from '../data/hero'
import { SITE } from '../data/site'
import { tracks } from '../data/tracks'
import { useI18n } from '../i18n'

export default function Home() {
  const { t, lang } = useI18n()

  return (
    <>
      <Seo page="home" path="/club" />

      <section className="border-b border-line">
        <div className="shell pt-12 sm:pt-16">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <h1 className="display display-tight text-[clamp(2.7rem,7.4vw,6rem)]">
                <span className="block">{t.home.titleLine1}</span>
                <span className="block">{t.home.titleLine2}</span>
              </h1>

              <p className="mt-7 max-w-[52ch] text-[16.5px] leading-relaxed text-muted">
                {t.home.lead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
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
                <p className="display text-4xl leading-none sm:text-5xl">{stat.value}</p>
                <p className="mt-2 font-mono text-[11px] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="pb-10 font-mono text-[11px] text-muted sm:pb-14">{t.home.statsLabel}</p>
        </div>
      </section>

      <section id="announcement" className="border-b border-line">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <figure className="self-start">
              <img
                src="/images/announcement-autumn-school.webp"
                alt={t.announcement.posterAlt}
                width="760"
                height="1051"
                loading="lazy"
                decoding="async"
                className="w-full max-w-[320px] border border-line"
              />
              <figcaption className="mt-3 font-mono text-[11px] text-muted">
                {t.announcement.posterCaption}
              </figcaption>
            </figure>

            <div>
              <p className="meta">{t.announcement.eyebrow}</p>

              <h2 className="display mt-4 text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.9]">
                {t.announcement.badge}
              </h2>
              <p className="display mt-4 max-w-[24ch] text-[clamp(1.3rem,2.4vw,1.9rem)] leading-[1.1]">
                {t.announcement.title}{' '}
                <span className="text-muted">{t.announcement.titleLead}</span>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11.5px] text-muted">
                <span>
                  {t.announcement.dateLabel}, {t.announcement.dateNote}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                  {t.announcement.location}
                </span>
              </div>

              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-muted">
                {t.announcement.intro}
              </p>

              <p className="meta mt-8">{t.announcement.programmeLabel}</p>
              <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
                {t.announcement.programme.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-3 border-t border-line py-2.5 text-[13.5px] font-medium"
                  >
                    <span className="h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                    {item.title}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line pt-4">
                <p className="meta">{t.announcement.partnersLabel}</p>
                <p className="mt-2 max-w-[60ch] text-[13px] leading-relaxed text-muted">
                  {t.announcement.partnersText}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] text-accent-text">
                  <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                  {t.announcement.soonLabel}
                </p>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-fg"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {SITE.instagramHandle}
                </a>
              </div>
            </div>
          </div>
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

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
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

          <div className="mt-10 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="bg-night text-white">
        <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <p className="font-mono text-[11px] text-white/45">{t.home.nextEyebrow}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.9]">
              {t.announcement.badge}
            </h2>
            <p className="display mt-4 max-w-[26ch] text-[clamp(1.3rem,2.6vw,1.9rem)] leading-[1.1] text-white/90">
              {t.announcement.title}{' '}
              <span className="text-white/55">{t.announcement.titleLead}</span>
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-accent">
              <span>
                {t.announcement.dateLabel}, {t.announcement.dateNote}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {t.announcement.location}
              </span>
            </p>
            <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-white/65">
              {t.announcement.intro}
            </p>
            <p className="mt-4 font-mono text-[11px] text-white/40">{t.announcement.soonLabel}</p>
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

      <section className="border-b border-line">
        <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <figure>
            <img
              src="/images/home-about.webp"
              alt={t.home.aboutImageAlt}
              width="1000"
              height="667"
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full border border-line object-cover"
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
