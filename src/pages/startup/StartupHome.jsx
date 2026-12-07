import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import Seo from '../../components/Seo'
import { president } from '../../data/board'
import { startupPath } from '../../data/routes'
import { useI18n } from '../../i18n'

export default function StartupHome() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="startupHome" path="/startup" />

      <section className="border-b border-white/15 bg-night text-white">
        <div className="shell pb-12 pt-14 sm:pb-16 sm:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="font-mono text-[11.5px] text-white/45">
                {t.startup.home.eyebrow}
              </p>

              <h1 className="display display-tight mt-6 text-[clamp(2.7rem,7.4vw,6.2rem)]">
                <span className="block">{t.startup.home.titleLine1}</span>
                <span className="block">{t.startup.home.titleLine2}</span>
              </h1>

              <p className="mt-6 max-w-[52ch] text-[16.5px] leading-relaxed text-white/65">
                {t.startup.home.lead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={startupPath('/contact')} className="btn-primary">
                  {t.startup.home.primaryCta}
                </Link>
                <Link to={startupPath('/services')} className="btn-invert">
                  {t.startup.home.secondaryCta}
                </Link>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-[340px] lg:justify-self-end">
              <img
                src="/images/about-stage.webp"
                alt={t.startup.home.imageAlt}
                width="800"
                height="1000"
                loading="eager"
                decoding="async"
                className="aspect-[4/5] w-full border border-white/25 object-cover"
              />
              <figcaption className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px] text-white/45">
                <span>{t.startup.home.badge}</span>
                <span>2026</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:mt-16">
            {t.startup.home.stats.map((stat) => (
              <div key={stat.label}>
                <p className="display text-4xl leading-none sm:text-5xl">{stat.value}</p>
                <p className="mt-2 font-mono text-[10.5px] leading-relaxed text-white/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="display max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]">
            {t.startup.home.servicesTitle}
          </h2>
          <Link to={startupPath('/services')} className="font-mono text-[11.5px] text-fg">
            <span className="link-quiet">{t.startup.home.servicesCta}</span>
          </Link>
        </div>
        <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-muted">
          {t.startup.home.servicesLead}
        </p>

        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {t.startup.services.items.slice(0, 3).map((service) => (
            <Link
              key={service.title}
              to={startupPath('/services')}
              className="group border-t border-line pt-5 transition-colors hover:border-accent"
            >
              <h3 className="display text-[1.7rem] leading-none">{service.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{service.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="display text-[clamp(2rem,4.6vw,3.4rem)]">
                {t.startup.home.whyTitle}
              </h2>
              <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-muted">
                {t.startup.home.whyText}
              </p>
            </div>

            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
              {t.startup.home.values.map((value) => (
                <li key={value.title} className="border-t border-line pt-5">
                  <h3 className="display text-2xl leading-none">{value.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{value.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="display max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]">
            {t.startup.home.projectsTitle}
          </h2>
          <Link to={startupPath('/projects')} className="font-mono text-[11.5px] text-fg">
            <span className="link-quiet">{t.startup.home.projectsCta}</span>
          </Link>
        </div>
        <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-muted">
          {t.startup.home.projectsLead}
        </p>

        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {t.startup.projects.items.map((project) => (
            <article key={project.id} className="flex flex-col border-t border-line pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] text-muted">{project.kind}</span>
                <span className="font-mono text-[10.5px] text-accent-text">
                  {t.startup.projects.built}
                </span>
              </div>
              <h3 className="display mt-5 text-[1.7rem] leading-none">{project.title}</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{project.text}</p>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-3">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] text-muted">{fact.label}</dt>
                    <dd className="mt-0.5 text-[15px] font-semibold leading-tight">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-16">
            <figure className="mx-auto w-full max-w-[280px]">
              <img
                src={president.photo}
                alt={`${t.startup.founders.photoAlt} ${president.name}`}
                width="640"
                height="800"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full border border-line object-cover"
              />
              <figcaption className="mt-3 font-mono text-[11px] text-muted">
                {president.name}, {t.startup.founders.presidentRole}
              </figcaption>
            </figure>

            <div>
              <h2 className="display text-[clamp(2rem,4.6vw,3.4rem)]">
                {t.startup.home.foundersTitle}
              </h2>
              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-muted">
                {t.startup.home.foundersText}
              </p>
              <Link to={startupPath('/founders')} className="btn-outline mt-7">
                {t.startup.home.foundersCta}
              </Link>
              <p className="mt-5 flex items-start gap-2.5 font-mono text-[11px] leading-relaxed text-muted">
                <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                {t.startup.founders.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={t.startup.home.ctaEyebrow}
        title={t.startup.home.ctaTitle}
        text={t.startup.home.ctaText}
      >
        <Link to={startupPath('/contact')} className="btn-primary">
          {t.startup.home.ctaCta}
        </Link>
      </CtaBand>
    </>
  )
}
