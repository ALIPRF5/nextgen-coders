import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { ArrowRight, ArrowUpRight, CheckIcon } from '../../components/icons'
import { startupPath } from '../../data/routes'
import { useI18n } from '../../i18n'

const TINTS = ['perk-yellow', 'perk-blue', 'perk-purple', 'perk-mint', 'perk-pink']

export default function Services() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="startupServices" path="/startup/services" />

      <PageHeader
        eyebrow={t.startup.services.eyebrow}
        title={t.startup.services.title}
        lead={t.startup.services.lead}
        meta={t.startup.services.meta}
      />

      <section className="shell py-10 sm:py-14">
        {t.startup.services.items.map((service, index) => (
          <article
            key={service.title}
            id={`service-${index + 1}`}
            data-reveal
            className="scroll-mt-28 border-t-2 border-fg/10 py-10 first:border-t-0 sm:py-14"
          >
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`sticker h-12 w-12 text-[13px] font-extrabold ${TINTS[index % TINTS.length]}`}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="meta">/ 05</span>
                </div>
                <h2 className="display mt-6 text-4xl sm:text-5xl">{service.title}</h2>
                <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-muted">
                  {service.text}
                </p>

                <div className="mt-7 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-card border-2 border-fg/15 bg-raised px-4 py-3">
                  <span className="meta">{t.startup.services.priceLabel}</span>
                  <span className="text-[15px] font-extrabold">{t.startup.services.priceValue}</span>
                </div>
              </div>

              <div className="card p-5 sm:p-7">
                <p className="meta">{t.startup.services.deliverablesLabel}</p>
                <ul className="mt-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-t-2 border-fg/10 py-3 text-[15px] leading-snug text-fg/85 first:border-t-0"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={startupPath('/contact')}
                  className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[0.1em] text-fg hover:text-accent-text"
                >
                  {t.startup.home.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}

        <p className="mt-6 max-w-2xl border-l-4 border-accent pl-4 text-[13px] leading-relaxed text-muted">
          {t.startup.services.note}
        </p>
      </section>

      <section className="paper border-y-2 border-fg/10">
        <div className="shell py-14 sm:py-20">
          <p className="eyebrow">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            {t.startup.services.processEyebrow}
          </p>
          <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]">
            {t.startup.services.processTitle}
          </h2>

          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.startup.services.process.map((step, index) => (
              <li key={step.title} className="card flex flex-col p-5" data-reveal>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent-text">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="display mt-5 text-2xl leading-none">{step.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-card border-2 border-fg/15 bg-surface p-6">
            <div>
              <p className="meta">{t.startup.services.priceLabel}</p>
              <p className="mt-2 max-w-xl text-[15px] font-semibold leading-relaxed">
                {t.startup.services.priceNote}
              </p>
            </div>
            <Link to={startupPath('/contact')} className="btn-primary">
              {t.startup.services.ctaCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={t.startup.services.ctaTitle}
        text={t.startup.services.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-on-accent">
          {t.startup.services.ctaCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CtaBand>
    </>
  )
}
