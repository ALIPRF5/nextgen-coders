import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { startupPath } from '../../data/routes'
import { useI18n } from '../../i18n'

export default function Projects() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="startupProjects" path="/startup/projects" />

      <PageHeader
        title={t.startup.projects.title}
        lead={t.startup.projects.lead}
        meta={t.startup.projects.meta}
      />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {t.startup.projects.items.map((project) => (
            <article key={project.id} className="border-t border-line pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10.5px]">
                <span className="text-muted">
                  {project.kind}, {project.year}
                </span>
                <span className="text-accent-text">{t.startup.projects.built}</span>
              </div>

              <h2 className="display mt-5 text-[2rem] leading-none">{project.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{project.text}</p>

              <dl className="mt-6 border-t border-line pt-3">
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {project.facts.map((fact) => (
                    <div key={fact.label}>
                      <dd className="display text-2xl leading-none">{fact.value}</dd>
                      <dt className="mt-1 font-mono text-[10px] text-muted">{fact.label}</dt>
                    </div>
                  ))}
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <article key={index} className="border-t border-line pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10.5px]">
                <span className="text-muted">{t.startup.projects.placeholderTag}</span>
                <span className="text-accent-text">{t.startup.projects.placeholder}</span>
              </div>
              <h2 className="display mt-5 text-3xl leading-none text-muted">
                {t.startup.projects.placeholderTitle}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                {t.startup.projects.placeholderText}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-2xl border-l-2 border-accent pl-4 font-mono text-[11.5px] leading-relaxed text-muted">
          {t.startup.projects.note}
        </p>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={t.startup.projects.ctaTitle}
        text={t.startup.projects.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-primary">
          {t.startup.projects.ctaCta}
        </Link>
      </CtaBand>
    </>
  )
}
