import { useI18n, pick } from '../i18n'

export default function EventCard({ event, highlight = false, priority = false }) {
  const { t, lang } = useI18n()
  const isPast = event.status === 'past'

  return (
    <article
      className={`group grid gap-6 border-t border-line py-7 sm:grid-cols-[130px_1fr] lg:grid-cols-[150px_1fr_220px] lg:gap-10 ${
        highlight ? 'border-l-2 border-l-accent pl-5 sm:pl-6' : ''
      }`}
    >
      <div className="font-mono text-[11.5px] leading-relaxed text-muted">
        <p className={highlight ? 'text-accent-text' : ''}>
          {isPast ? t.events.past : t.events.upcoming}
        </p>
        <p className="mt-1 text-fg">{pick(event.date, lang)}</p>
        {event.dateNote && <p className="mt-1">{pick(event.dateNote, lang)}</p>}
      </div>

      <div>
        <h3 className="display text-[1.7rem] leading-[1.02] sm:text-[2.1rem]">
          {pick(event.title, lang)}
        </h3>
        <p className="mt-3 max-w-[58ch] text-[14.5px] leading-relaxed text-muted">
          {pick(event.description, lang)}
        </p>

        {event.facts.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {event.facts.map((fact) => (
              <div key={`${event.id}-${fact.value}`}>
                <dt className="font-mono text-[10.5px] text-muted">{pick(fact.label, lang)}</dt>
                <dd className="display mt-1 text-2xl leading-none">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {event.image ? (
        <div className="overflow-hidden border border-line">
          <img
            src={event.image}
            alt={pick(event.imageAlt, lang)}
            width="1000"
            height="750"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        </div>
      ) : (
        <div className="hidden border border-line p-4 lg:block" aria-hidden="true">
          <p className="display text-5xl leading-none">{event.badge.top}</p>
          <p className="mt-2 font-mono text-[11px] text-muted">{event.badge.bottom}</p>
        </div>
      )}
    </article>
  )
}
