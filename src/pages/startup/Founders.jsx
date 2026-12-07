import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { ArrowRight, MailIcon, SparkleIcon } from '../../components/icons'
import { boardMembers, president } from '../../data/board'
import { startupPath } from '../../data/routes'
import { SITE } from '../../data/site'
import { pick, useI18n } from '../../i18n'

const TINTS = ['perk-yellow', 'perk-blue', 'perk-purple', 'perk-mint', 'perk-pink']

export default function Founders() {
  const { t, lang } = useI18n()

  return (
    <>
      <Seo page="startupFounders" path="/startup/founders" />

      <PageHeader
        eyebrow={t.startup.founders.eyebrow}
        title={t.startup.founders.title}
        lead={t.startup.founders.lead}
        meta={t.startup.founders.meta}
      />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <figure
            data-reveal
            className="photo-frame relative mx-auto w-full max-w-[380px] -rotate-[1.25deg] self-start transition-transform duration-300 hover:rotate-0"
          >
            <img
              src={president.photo}
              alt={`${t.startup.founders.photoAlt} ${president.name}`}
              width="660"
              height="860"
              loading="eager"
              decoding="async"
              className="aspect-[3/4] w-full rounded-[4px] object-cover"
            />
            <figcaption className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-night">
              <span>{president.name}</span>
              <span className="text-night/50">01 / 06</span>
            </figcaption>
          </figure>

          <div data-reveal className="card flex flex-col justify-between p-6 sm:p-9">
            <div>
              <p className="eyebrow">{t.startup.founders.presidentLabel}</p>
              <h2 className="display mt-4 text-4xl sm:text-6xl">{president.name}</h2>
              <p className="meta mt-3">{t.startup.founders.presidentRole}</p>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-fg/80">
                {t.startup.founders.presidentText}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t-2 border-fg/10 pt-6">
              <a href={`mailto:${SITE.email}`} className="btn-outline btn-sm">
                <MailIcon className="h-4 w-4" />
                {t.startup.founders.ctaCta}
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-muted transition-colors hover:text-fg"
              >
                {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {boardMembers.map((member, index) => (
            <article
              key={member.id}
              data-reveal
              className={`perk ${TINTS[index % TINTS.length]} relative flex flex-col justify-between p-5 sm:p-6`}
            >
              <SparkleIcon
                className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 text-night/10"
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-night/55">
                    {String(index + 2).padStart(2, '0')} / 06
                  </p>
                  <h3 className="display mt-4 text-2xl leading-none">{member.name}</h3>
                  <p className="mt-2 text-[12.5px] font-bold leading-snug text-night/65">
                    {pick(member.role, lang)}
                  </p>
                </div>
                <img
                  src={member.photo}
                  alt={`${t.startup.founders.photoAlt} ${member.name}`}
                  width="240"
                  height="300"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-[38%] max-w-[120px] shrink-0 rounded-[12px] border-2 border-night/20 object-cover shadow-[0_10px_20px_-12px_rgba(23,23,29,0.8)]"
                />
              </div>
              <p className="relative mt-5 border-t-2 border-night/15 pt-3 text-[12px] leading-relaxed text-night/60">
                {t.startup.founders.memberText}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-4 rounded-card border-2 border-fg/15 bg-raised p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="meta">{t.startup.founders.teamEyebrow}</p>
            <h2 className="display mt-2 text-3xl">{t.startup.founders.teamTitle}</h2>
          </div>
          <div>
            <p className="max-w-2xl text-[14px] leading-relaxed text-muted">
              {t.startup.founders.teamText}
            </p>
            <p className="mt-3 max-w-2xl border-l-4 border-accent pl-4 text-[13px] leading-relaxed text-fg/75">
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
        <Link to={startupPath('/contact')} className="btn-on-accent">
          {t.startup.founders.ctaCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CtaBand>
    </>
  )
}
