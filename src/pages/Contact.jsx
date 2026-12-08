import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { InstagramIcon, MailIcon, MapPinIcon } from '../components/icons'
import { SITE } from '../data/site'
import { useI18n } from '../i18n'

export default function Contact() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="contact" path="/club/contact" />

      <PageHeader title={t.contact.title} lead={t.contact.lead} meta={t.contact.meta} />

      <section className="shell py-14 sm:py-20">
        <div data-stagger className="grid gap-10 md:grid-cols-3 md:gap-12">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-t border-line pt-5 transition-colors hover:border-accent"
          >
            <span className="inline-grid h-9 w-9 place-items-center border border-line text-fg transition-colors group-hover:border-accent group-hover:text-accent-text">
              <InstagramIcon className="h-4 w-4" />
            </span>
            <h2 className="display mt-6 text-3xl leading-none">{t.contact.instagramTitle}</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              {t.contact.instagramText}
            </p>
            <span className="mt-5 inline-block font-mono text-[11.5px] text-fg">
              <span className="link-quiet">{t.contact.instagramCta}</span>
            </span>
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="group border-t border-line pt-5 transition-colors hover:border-accent"
          >
            <span className="inline-grid h-9 w-9 place-items-center border border-line text-fg transition-colors group-hover:border-accent group-hover:text-accent-text">
              <MailIcon className="h-4 w-4" />
            </span>
            <h2 className="display mt-6 text-3xl leading-none">{t.contact.emailTitle}</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{t.contact.emailText}</p>
            <span className="mt-5 inline-block break-all font-mono text-[11.5px] text-fg">
              <span className="link-quiet">{t.contact.emailCta}</span>
            </span>
          </a>

          <div className="border-t border-line pt-5">
            <span className="inline-grid h-9 w-9 place-items-center border border-line text-fg">
              <MapPinIcon className="h-4 w-4" />
            </span>
            <h2 className="display mt-6 text-3xl leading-none">{t.contact.locationTitle}</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">
              {t.contact.locationText}
            </p>
            <p className="mt-5 font-mono text-[11px] text-muted">{t.common.location}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-line pt-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="display text-2xl sm:text-3xl">{t.contact.partnersTitle}</h2>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
            {t.contact.partnersText}{' '}
            <a href={`mailto:${SITE.email}`} className="link-underline font-medium text-fg">
              {SITE.email}
            </a>
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow={t.join.eyebrow}
        title={t.contact.joinTitle}
        text={t.contact.joinText}
      />
    </>
  )
}
