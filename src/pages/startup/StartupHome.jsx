import { Link } from 'react-router-dom'
import CtaBand from '../../components/CtaBand'
import Seo from '../../components/Seo'
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  SparkleIcon,
} from '../../components/icons'
import { president } from '../../data/board'
import { startupPath } from '../../data/routes'
import { useI18n } from '../../i18n'

const TINTS = ['perk-yellow', 'perk-blue', 'perk-purple', 'perk-mint', 'perk-pink']

export default function StartupHome() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="startupHome" path="/startup" />

      <section className="relative overflow-hidden bg-night text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden="true"
        />
        <SparkleIcon
          className="pointer-events-none absolute -right-10 top-10 h-48 w-48 text-accent/20"
          aria-hidden="true"
        />

        <div className="shell relative pb-12 pt-14 sm:pb-16 sm:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-[11.5px] font-extrabold uppercase tracking-[0.2em] text-white/55">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {t.startup.home.eyebrow}
              </p>

              <h1 className="display display-tight mt-7 text-[clamp(2.9rem,7.6vw,6.6rem)]">
                <span className="block">{t.startup.home.titleLine1}</span>
                <span className="block text-accent">{t.startup.home.titleLine2}</span>
              </h1>

              <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-white/70 sm:text-lg">
                {t.startup.home.lead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={startupPath('/contact')} className="btn-primary">
                  {t.startup.home.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to={startupPath('/services')} className="btn-invert">
                  {t.startup.home.secondaryCta}
                </Link>
              </div>
            </div>

            <figure className="photo-frame mx-auto w-full max-w-[360px] rotate-[1.5deg] transition-transform duration-300 hover:rotate-0 lg:justify-self-end">
              <img
                src="/images/about-stage.webp"
                alt={t.startup.home.imageAlt}
                width="800"
                height="1000"
                loading="eager"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[4px] object-cover"
              />
              <figcaption className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-night">
                <span>{t.startup.home.badge}</span>
                <span className="text-night/50">2026</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-7 sm:mt-16">
            {t.startup.home.stats.map((stat) => (
              <div key={stat.label}>
                <p className="display text-4xl leading-none text-white sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10.5px] font-bold uppercase leading-relaxed tracking-[0.12em] text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
              {t.startup.home.servicesEyebrow}
            </p>
            <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]">
              {t.startup.home.servicesTitle}
            </h2>
          </div>
          <Link
            to={startupPath('/services')}
            className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.12em] text-fg hover:text-accent-text"
          >
            {t.startup.home.servicesCta}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          {t.startup.home.servicesLead}
        </p>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {t.startup.services.items.slice(0, 3).map((service, index) => (
            <Link
              key={service.title}
              to={startupPath('/services')}
              data-reveal
              className={`perk ${TINTS[index % TINTS.length]} group flex min-h-[260px] flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-1.5`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-night/55">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-night/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="display mt-8 text-[1.8rem] leading-none">{service.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-night/70">{service.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="paper border-y-2 border-fg/10">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="eyebrow">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                {t.startup.home.whyEyebrow}
              </p>
              <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.6rem)]">
                {t.startup.home.whyTitle}
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                {t.startup.home.whyText}
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-3">
              {t.startup.home.values.map((value, index) => (
                <li key={value.title} className="card flex flex-col p-5" data-reveal>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent-text">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="display mt-5 text-2xl leading-none">{value.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{value.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
              {t.startup.home.projectsEyebrow}
            </p>
            <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,4.6vw,3.6rem)]">
              {t.startup.home.projectsTitle}
            </h2>
          </div>
          <Link
            to={startupPath('/projects')}
            className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.12em] text-fg hover:text-accent-text"
          >
            {t.startup.home.projectsCta}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          {t.startup.home.projectsLead}
        </p>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {t.startup.projects.items.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              className={`perk ${TINTS[(index + 2) % TINTS.length]} flex min-h-[250px] flex-col justify-between p-6`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-night/55">
                    {project.kind}
                  </span>
                  <span className="pill border-night/20 bg-white/70 text-night/80">
                    {t.startup.projects.built}
                  </span>
                </div>
                <h3 className="display mt-6 text-[1.7rem] leading-none">{project.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-night/70">{project.text}</p>
              </div>
              <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t-2 border-night/15 pt-3">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-night/50">
                      {fact.label}
                    </dt>
                    <dd className="text-[15px] font-extrabold leading-tight">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="paper border-y-2 border-fg/10">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <figure className="photo-frame mx-auto w-full max-w-[300px] -rotate-[1.5deg] transition-transform duration-300 hover:rotate-0">
              <img
                src={president.photo}
                alt={`${t.startup.founders.photoAlt} ${president.name}`}
                width="640"
                height="800"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[4px] object-cover"
              />
              <figcaption className="px-1 pb-1 pt-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-night">
                {president.name} · {t.startup.founders.presidentRole}
              </figcaption>
            </figure>

            <div>
              <p className="eyebrow">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                {t.startup.home.foundersEyebrow}
              </p>
              <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.6rem)]">
                {t.startup.home.foundersTitle}
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
                {t.startup.home.foundersText}
              </p>
              <Link to={startupPath('/founders')} className="btn-outline mt-7">
                {t.startup.home.foundersCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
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
        <Link to={startupPath('/contact')} className="btn-on-accent">
          {t.startup.home.ctaCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CtaBand>
    </>
  )
}
