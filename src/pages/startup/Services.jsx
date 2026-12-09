import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { startupPath } from '../../data/routes'
import { useI18n } from '../../i18n'

export default function Services() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="startupServices" path="/startup/services" />

      <PageHeader
        title={t.startup.services.title}
        lead={t.startup.services.lead}
        meta={t.startup.services.meta}
      />

      <section className="shell pb-14 sm:pb-20">
        {t.startup.services.items.map((service, index) => (
          <article
            key={service.title}
            id={`service-${index + 1}`}
            className="grid scroll-mt-28 gap-8 border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
          >
            <div>
              <h2 className="display text-4xl sm:text-5xl">{service.title}</h2>
              <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-muted">
                {service.text}
              </p>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11.5px]">
                <span className="text-muted">{t.startup.services.priceLabel}</span>
                <span className="text-fg">{t.startup.services.priceValue}</span>
              </p>
            </div>

            <div className="border-t border-line pt-5">
              <p className="meta">{t.startup.services.deliverablesLabel}</p>
              <ul className="mt-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-t border-line py-3 text-[16px] leading-snug text-fg/85 first:border-t-0"
                  >
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to={startupPath('/contact')}
                className="mt-5 inline-block font-mono text-[11.5px] text-fg"
              >
                <span className="link-quiet">{t.startup.home.primaryCta}</span>
              </Link>
            </div>
          </article>
        ))}

        <p className="mt-8 max-w-2xl border-l-2 border-accent pl-4 font-mono text-[11.5px] leading-relaxed text-muted">
          {t.startup.services.note}
        </p>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="shell py-14 sm:py-20">
          <p className="meta">{t.startup.services.processEyebrow}</p>
          <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]">
            {t.startup.services.processTitle}
          </h2>

          <ol data-stagger className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.startup.services.process.map((step) => (
              <li key={step.title} className="border-t border-line pt-5">
                <h3 className="display text-2xl leading-none">{step.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="meta">{t.startup.services.priceLabel}</p>
              <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-fg">
                {t.startup.services.priceNote}
              </p>
            </div>
            <Link to={startupPath('/contact')} className="btn-primary shrink-0">
              {t.startup.services.ctaCta}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={t.startup.services.ctaTitle}
        text={t.startup.services.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-primary">
          {t.startup.services.ctaCta}
        </Link>
      </CtaBand>
    </>
  )
}
