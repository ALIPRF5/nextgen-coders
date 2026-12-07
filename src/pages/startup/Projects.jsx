import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { ArrowRight, CheckIcon } from '../../components/icons'
import { startupPath } from '../../data/routes'
import { useI18n } from '../../i18n'

const TINTS = ['perk-yellow', 'perk-blue', 'perk-purple']

export default function Projects() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="startupProjects" path="/startup/projects" />

      <PageHeader
        eyebrow={t.startup.projects.eyebrow}
        title={t.startup.projects.title}
        lead={t.startup.projects.lead}
        meta={t.startup.projects.meta}
      />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {t.startup.projects.items.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              className={`perk ${TINTS[index % TINTS.length]} flex min-h-[420px] flex-col justify-between p-6 sm:p-7`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-night/55">
                    {project.kind} · {project.year}
                  </span>
                  <span className="pill border-night/25 bg-white/75 text-night/85">
                    <CheckIcon className="h-3 w-3" />
                    {t.startup.projects.built}
                  </span>
                </div>

                <h2 className="display mt-8 text-[2rem] leading-none">{project.title}</h2>
                <p className="mt-4 text-[14px] leading-relaxed text-night/75">{project.text}</p>
              </div>

              <dl className="mt-8 border-t border-night/15 pt-4">
                <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-night/45">
                  {t.startup.projects.factsLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
                  {project.facts.map((fact) => (
                    <div key={fact.label}>
                      <dd className="display text-2xl leading-none">{fact.value}</dd>
                      <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.1em] text-night/55">
                        {fact.label}
                      </dt>
                    </div>
                  ))}
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <article
              key={index}
              data-reveal
              className="flex min-h-[280px] flex-col justify-between rounded-card border border-dashed border-fg/25 bg-raised/60 p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="meta">{t.startup.projects.placeholderTag}</span>
                  <span className="pill border-fg/20 bg-surface text-muted">
                    <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                    {t.startup.projects.placeholder}
                  </span>
                </div>
                <h2 className="display mt-7 text-3xl leading-none text-fg/70">
                  {t.startup.projects.placeholderTitle}
                </h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  {t.startup.projects.placeholderText}
                </p>
              </div>
              <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                0{index + 4} / 06
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-2xl border-l-4 border-accent pl-4 text-[13px] leading-relaxed text-muted">
          {t.startup.projects.note}
        </p>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={t.startup.projects.ctaTitle}
        text={t.startup.projects.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-on-accent">
          {t.startup.projects.ctaCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CtaBand>
    </>
  )
}
