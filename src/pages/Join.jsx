import JoinForm from '../components/JoinForm'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { InstagramIcon, MailIcon } from '../components/icons'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'

export default function Join() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="join" path="/club/join" />

      <PageHeader title={t.join.title} lead={t.join.lead} meta={t.join.meta} />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-16">
          <JoinForm />

          <aside className="space-y-10 lg:sticky lg:top-28">
            <div className="border-t border-line pt-5">
              <h2 className="meta">{t.join.afterTitle}</h2>
              <ol data-stagger className="mt-3">
                {t.join.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-4 border-t border-line py-4 first:border-t-0"
                  >
                    <span className="shrink-0 font-mono text-[11px] text-accent-text">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[14px] leading-relaxed text-fg/80">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-line pt-5">
              <h2 className="display text-2xl leading-none">{t.join.asideTitle}</h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{t.join.asideText}</p>
              <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4">
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11.5px] text-fg"
                >
                  <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-accent-text" />
                  <span className="link-quiet">{SITE.instagramHandle}</span>
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 break-all font-mono text-[11.5px] text-fg"
                >
                  <MailIcon className="h-3.5 w-3.5 shrink-0 text-accent-text" />
                  <span className="link-quiet">{SITE.email}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
