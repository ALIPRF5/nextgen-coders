import CtaBand from '../components/CtaBand'
import EventCard from '../components/EventCard'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { InstagramIcon, MapPinIcon } from '../components/icons'
import { SITE } from '../data/site'
import { pick, useI18n } from '../i18n'
import { useEvents } from '../lib/EventsContext'

export default function Events() {
  const { t, lang } = useI18n()
  const { events, nextEvent } = useEvents()
  const past = events.filter((event) => event.status === 'past')

  return (
    <>
      <Seo page="events" path="/club/events" />

      <PageHeader
        title={t.events.title}
        lead={t.events.lead}
        meta={`${past.length} ${t.events.unitEvents}${
          nextEvent ? ` · ${pick(nextEvent.date, lang)}` : ''
        }`}
      />

      {nextEvent && (
        <section className="border-b border-white/15 bg-night text-white">
          <div className="shell py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <p className="font-mono text-[11.5px] text-accent">{t.events.next}</p>
                <p className="display display-tight mt-5 text-[clamp(2.6rem,7vw,5.4rem)]">
                  {nextEvent.badge.top}{' '}
                  <span className="text-white/45">{nextEvent.badge.bottom}</span>
                </p>
                <p className="display mt-4 max-w-2xl text-[clamp(1.25rem,2.4vw,1.8rem)] leading-[1.12]">
                  {pick(nextEvent.title, lang)}
                </p>

                <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11.5px] text-white/55">
                  <span>
                    {pick(nextEvent.date, lang)}
                    {nextEvent.dateNote ? `, ${pick(nextEvent.dateNote, lang)}` : ''}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {t.common.location.replace(' · ', ', ')}
                  </span>
                </p>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
                  {pick(nextEvent.description, lang)}
                </p>

                {nextEvent.facts.length > 0 && (
                  <dl className="mt-8 grid max-w-sm grid-cols-2 gap-x-10 gap-y-4 border-t border-white/15 pt-5">
                    {nextEvent.facts.map((fact) => (
                      <div key={`${nextEvent.id}-${fact.value}`}>
                        <dd className="display text-3xl leading-none">{fact.value}</dd>
                        <dt className="mt-1 font-mono text-[11.5px] text-white/45">
                          {pick(fact.label, lang)}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <p className="max-w-sm font-mono text-[11.5px] leading-relaxed text-accent">
                    {t.events.takePartText}
                  </p>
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

              <figure className="mx-auto w-full max-w-[340px] lg:justify-self-end">
                <img
                  src={nextEvent.image}
                  alt={pick(nextEvent.imageAlt, lang)}
                  width="1000"
                  height="750"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full border border-white/25 object-cover"
                />
                <figcaption className="mt-3 font-mono text-[11px] text-white/45">
                  {pick(nextEvent.title, lang)}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <h2 className="display text-3xl sm:text-4xl">{t.events.pastTitle}</h2>
          <p className="max-w-sm font-mono text-[11px] leading-relaxed text-muted">
            {t.events.note}
          </p>
        </div>

        <div data-stagger>
          {past.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <CtaBand eyebrow={t.events.eyebrow} title={t.events.ctaTitle} text={t.events.ctaText} />
    </>
  )
}
