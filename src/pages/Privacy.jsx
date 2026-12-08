import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { MailIcon } from '../components/icons'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'

export default function Privacy() {
  const { t } = useI18n()
  const copy = t.privacy

  return (
    <>
      <Seo page="privacy" path="/privacy" />

      <PageHeader
        title={copy.title}
        lead={copy.lead}
        meta={`${copy.eyebrow} · ${copy.meta}`}
      />

      <section className="shell py-12 sm:py-16">
        <p className="font-mono text-[11.5px] text-muted">{copy.updated}</p>

        <div data-stagger className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {copy.sections.map((section, index) => (
            <article key={section.title} className="border-t border-line pt-5">
              <p className="font-mono text-[11.5px] text-accent-text">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="display mt-3 text-2xl sm:text-3xl">{section.title}</h2>
              <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-muted">
                {section.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <div>
            <h2 className="display text-3xl">{copy.contactTitle}</h2>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-muted">
              {copy.contactText}
            </p>
          </div>
          <a href={`mailto:${SITE.email}`} className="btn-primary">
            <MailIcon className="h-4 w-4" />
            {copy.contactCta}
          </a>
        </div>
      </section>
    </>
  )
}
