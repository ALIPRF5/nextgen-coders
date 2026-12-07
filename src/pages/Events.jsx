import CtaBand from '../components/CtaBand'
import EventCard from '../components/EventCard'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { InstagramIcon, MapPinIcon } from '../components/icons'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'
import { useEvents } from '../lib/EventsContext'

export default function Events() {
  const { t } = useI18n()
  const { events } = useEvents()
  const past = events.filter((event) => event.status === 'past')

  return (
    <>
      <Seo page="events" path="/club/events" />

      <PageHeader
        title={t.events.title}
        lead={t.events.lead}
        meta={`${past.length} ${t.events.unitEvents} · ${t.announcement.dateLabel}`}
      />

      <section className="border-b border-white/15 bg-night text-white">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="font-mono text-[11.5px] text-accent">{t.events.next}</p>
              <p className="display display-tight mt-5 text-[clamp(3rem,8vw,6rem)]">
                {t.announcement.badge}
              </p>
              <p className="display mt-4 max-w-2xl text-[clamp(1.25rem,2.4vw,1.8rem)] leading-[1.12]">
                {t.announcement.title}{' '}
                <span className="text-white/55">{t.announcement.titleLead}</span>
              </p>

              <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-white/55">
                <span>
                  {t.announcement.dateLabel}, {t.announcement.dateNote}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {t.announcement.location}
                </span>
              </p>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
                {t.announcement.intro}
              </p>

              <div className="mt-8 border-t border-white/15 pt-4">
                <p className="font-mono text-[11px] text-white/45">
                  {t.announcement.programmeLabel}
                </p>
                <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
                  {t.announcement.programme.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-center gap-3 border-t border-white/10 py-2.5 text-[13.5px] text-white/80"
                    >
                      <span className="h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 max-w-xl text-[12.5px] leading-relaxed text-white/45">
                {t.announcement.partnersText}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="font-mono text-[11px] text-accent">{t.announcement.soonLabel}</p>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12.5px] text-white/70 transition-colors hover:text-white"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {SITE.instagramHandle}
                </a>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-[300px] lg:justify-self-end">
              <img
                src="/images/announcement-autumn-school.webp"
                alt={t.announcement.posterAlt}
                width="760"
                height="1051"
                loading="lazy"
                decoding="async"
                className="w-full border border-white/25"
              />
              <figcaption className="mt-3 font-mono text-[11px] text-white/45">
                {t.announcement.posterCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <h2 className="display text-3xl sm:text-4xl">{t.events.pastTitle}</h2>
          <p className="max-w-sm font-mono text-[11px] leading-relaxed text-muted">
            {t.events.note}
          </p>
        </div>

        <div>
          {past.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <CtaBand eyebrow={t.events.eyebrow} title={t.events.ctaTitle} text={t.events.ctaText} />
    </>
  )
}
