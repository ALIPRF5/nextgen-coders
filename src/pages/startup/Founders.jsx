import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { MailIcon } from '../../components/icons'
import { president } from '../../data/board'
import { startupPath } from '../../data/routes'
import { SITE } from '../../data/site'
import { useI18n } from '../../i18n'

export default function Founders() {
  const { t } = useI18n()
  const copy = t.startup.founders

  return (
    <>
      <Seo page="startupFounders" path="/startup/founders" />

      <PageHeader title={copy.title} lead={copy.lead} meta={copy.meta} />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <figure className="mx-auto w-full max-w-[420px] self-start lg:mx-0">
            <img
              src={president.photo}
              alt={`${copy.photoAlt} ${president.name}`}
              width="660"
              height="860"
              loading="eager"
              decoding="async"
              className="aspect-[3/4] w-full border border-line object-cover"
            />
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
              <span>{president.name}</span>
              <span>{copy.presidentRole}</span>
            </figcaption>
          </figure>

          <div className="border-t border-line pt-5">
            <p className="meta">{copy.presidentLabel}</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,6vw,5rem)]">{president.name}</h2>
            <p className="mt-2 font-mono text-[11.5px] text-muted">{copy.presidentRole}</p>
            <p className="mt-6 max-w-xl text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.35] tracking-[-0.01em] text-fg">
              {copy.presidentText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line pt-5">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-fg"
              >
                <MailIcon className="h-4 w-4 text-accent-text" />
                <span className="link-quiet">{copy.ctaCta}</span>
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11.5px] text-muted transition-colors hover:text-fg"
              >
                {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={copy.ctaTitle}
        text={copy.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-primary">
          {copy.ctaCta}
        </Link>
      </CtaBand>
    </>
  )
}
