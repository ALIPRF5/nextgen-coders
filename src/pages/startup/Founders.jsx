import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { MailIcon } from '../../components/icons'
import { boardMembers, president } from '../../data/board'
import { startupPath } from '../../data/routes'
import { SITE } from '../../data/site'
import { pick, useI18n } from '../../i18n'

export default function Founders() {
  const { t, lang } = useI18n()

  return (
    <>
      <Seo page="startupFounders" path="/startup/founders" />

      <PageHeader
        title={t.startup.founders.title}
        lead={t.startup.founders.lead}
        meta={t.startup.founders.meta}
      />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <figure className="mx-auto w-full max-w-[360px] self-start lg:mx-0">
            <img
              src={president.photo}
              alt={`${t.startup.founders.photoAlt} ${president.name}`}
              width="660"
              height="860"
              loading="eager"
              decoding="async"
              className="aspect-[3/4] w-full border border-line object-cover"
            />
            <figcaption className="mt-3 font-mono text-[11px] text-muted">
              {president.name}, {t.startup.founders.presidentRole}
            </figcaption>
          </figure>

          <div className="border-t border-line pt-5">
            <p className="meta">{t.startup.founders.presidentLabel}</p>
            <h2 className="display mt-3 text-4xl sm:text-6xl">{president.name}</h2>
            <p className="mt-2 font-mono text-[11.5px] text-muted">
              {t.startup.founders.presidentRole}
            </p>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted">
              {t.startup.founders.presidentText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line pt-5">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-fg"
              >
                <MailIcon className="h-4 w-4 text-accent-text" />
                <span className="link-quiet">{t.startup.founders.ctaCta}</span>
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

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {boardMembers.map((member) => (
            <article key={member.id} className="border-t border-line pt-5">
              <img
                src={member.photo}
                alt={`${t.startup.founders.photoAlt} ${member.name}`}
                width="660"
                height="860"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full border border-line object-cover"
              />
              <h3 className="display mt-4 text-2xl leading-none">{member.name}</h3>
              <p className="mt-2 font-mono text-[11px] text-muted">{pick(member.role, lang)}</p>
              <p className="mt-3 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted">
                {t.startup.founders.memberText}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="meta">{t.startup.founders.teamEyebrow}</p>
            <h2 className="display mt-2 text-3xl">{t.startup.founders.teamTitle}</h2>
          </div>
          <div>
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted">
              {t.startup.founders.teamText}
            </p>
            <p className="mt-3 max-w-2xl border-l-2 border-accent pl-4 font-mono text-[11.5px] leading-relaxed text-muted">
              {t.startup.founders.note}
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={t.startup.founders.ctaTitle}
        text={t.startup.founders.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-primary">
          {t.startup.founders.ctaCta}
        </Link>
      </CtaBand>
    </>
  )
}
