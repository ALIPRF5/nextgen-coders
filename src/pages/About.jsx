import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { timeline } from '../data/timeline'
import { pick, useI18n } from '../i18n'

export default function About() {
  const { t, lang } = useI18n()

  return (
    <>
      <Seo page="about" path="/club/about" />

      <PageHeader title={t.about.title} lead={t.about.lead} meta={t.about.meta} />

      <section className="shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-6">
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? 'max-w-3xl text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.25] tracking-[-0.02em] text-fg'
                    : 'max-w-2xl text-[16px] leading-relaxed text-muted'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="border-t border-line pt-5">
            <p className="meta">{t.about.presidentTitle}</p>
            <p className="display mt-4 text-3xl leading-none">{t.about.presidentName}</p>
            <p className="mt-2 font-mono text-[11.5px] text-muted">{t.about.presidentRole}</p>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-muted">
              {t.about.presidentText}
            </p>

            <div className="mt-8 border-t border-line pt-4">
              <p className="meta">{t.about.seasonTitle}</p>
              <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
                {t.about.seasonText}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="shell pb-14 sm:pb-20">
        <div className="flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="meta">{t.about.galleryEyebrow}</p>
            <h2 className="display mt-3 text-3xl sm:text-5xl">{t.about.galleryTitle}</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              {t.about.galleryTeaserText}
            </p>
          </div>
          <Link to="/club/gallery" className="btn-outline shrink-0">
            {t.about.galleryCta}
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="meta">{t.about.timelineEyebrow}</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">{t.about.timelineTitle}</h2>
          </div>

          <ol data-stagger>
            {timeline.map((item) => (
              <li
                key={item.id}
                className="grid gap-3 border-t border-line py-6 sm:grid-cols-[0.28fr_0.72fr] sm:gap-6"
              >
                <p className="font-mono text-[11.5px] text-fg">{pick(item.date, lang)}</p>
                <div>
                  <h3 className="display text-xl sm:text-2xl">{pick(item.title, lang)}</h3>
                  <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted">
                    {pick(item.text, lang)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="max-w-2xl">
          <p className="meta">{t.about.valuesEyebrow}</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">{t.about.valuesTitle}</h2>
        </div>
        <div data-stagger className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {t.about.values.map((value) => (
            <div key={value.title} className="border-t border-line pt-5">
              <h3 className="display text-[1.8rem] leading-none">{value.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand eyebrow={t.home.ctaEyebrow} title={t.about.ctaTitle} text={t.about.ctaText} />
    </>
  )
}
