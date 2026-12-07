import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import {
  ArrowUpRight,
  CheckIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
} from '../../components/icons'
import { SITE } from '../../data/site'
import { useI18n } from '../../i18n'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const { t } = useI18n()
  const copy = t.startup.contact
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSent(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = copy.errors.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = copy.errors.email
    if (form.message.trim().length < 10) next.message = copy.errors.message

    setErrors(next)
    if (Object.keys(next).length > 0) return

    const subject = `${copy.mailSubject} � ${form.subject || copy.subjectPlaceholder}`
    const body = `${form.message.trim()}\n\n� ${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <Seo page="startupContact" path="/startup/contact" />

      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
        meta={copy.meta}
      />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={`mailto:${SITE.email}`}
              className="perk perk-yellow group flex min-h-[190px] flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6"
            >
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-night/20 bg-white/75 text-night">
                  <MailIcon className="h-5 w-5" />
                </span>
                <h2 className="display mt-5 text-2xl leading-none">{copy.emailTitle}</h2>
                <p className="mt-2 break-all text-[13px] leading-relaxed text-night/70">
                  {SITE.email}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.1em]">
                {copy.emailCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="perk perk-blue group flex min-h-[190px] flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6"
            >
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-night/20 bg-white/75 text-night">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <h2 className="display mt-5 text-2xl leading-none">{copy.instagramTitle}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-night/70">
                  {SITE.instagramHandle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.1em]">
                {copy.instagramCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <div className="perk perk-purple flex min-h-[190px] flex-col justify-between p-5 sm:p-6">
              <div>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-night/20 bg-white/75 text-night">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <h2 className="display mt-5 text-2xl leading-none">{copy.locationTitle}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-night/70">
                  {copy.locationText}
                </p>
              </div>
            </div>

            <div className="card flex min-h-[160px] flex-col justify-between gap-3 p-5 sm:p-6">
              <div>
                <p className="meta">{copy.phoneTitle}</p>
                <p className="display mt-2 text-2xl leading-none text-muted">{copy.phoneValue}</p>
              </div>
              <p className="text-[12.5px] leading-relaxed text-muted">{copy.phoneText}</p>
            </div>
          </div>

          <div data-reveal className="card p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="display text-3xl sm:text-4xl">{copy.formTitle}</h2>
                <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted">
                  {copy.formLead}
                </p>
              </div>
              <span
                className="mt-2 hidden h-2.5 w-2.5 shrink-0 rounded-full bg-accent sm:block"
                aria-hidden="true"
              />
            </div>

            <form className="mt-7 grid gap-4" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="startup-name" className="mb-1.5 block text-[12.5px] font-extrabold">
                    {copy.name} <span className="text-accent-text">*</span>
                  </label>
                  <input
                    id="startup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={`input ${errors.name ? 'input-error' : ''}`}
                    placeholder={copy.namePlaceholder}
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'startup-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="startup-name-error" className="mt-1.5 text-[12px] font-semibold text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="startup-email" className="mb-1.5 block text-[12.5px] font-extrabold">
                    {copy.email} <span className="text-accent-text">*</span>
                  </label>
                  <input
                    id="startup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={`input ${errors.email ? 'input-error' : ''}`}
                    placeholder={copy.emailPlaceholder}
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'startup-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="startup-email-error" className="mt-1.5 text-[12px] font-semibold text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="startup-subject" className="mb-1.5 block text-[12.5px] font-extrabold">
                  {copy.subject}
                </label>
                <select
                  id="startup-subject"
                  name="subject"
                  className="input"
                  value={form.subject}
                  onChange={(event) => update('subject', event.target.value)}
                >
                  <option value="">{copy.subjectPlaceholder}</option>
                  {copy.subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="startup-message" className="mb-1.5 block text-[12.5px] font-extrabold">
                  {copy.message} <span className="text-accent-text">*</span>
                </label>
                <textarea
                  id="startup-message"
                  name="message"
                  rows="6"
                  className={`input resize-y ${errors.message ? 'input-error' : ''}`}
                  placeholder={copy.messagePlaceholder}
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'startup-message-error' : undefined}
                />
                {errors.message && (
                  <p id="startup-message-error" className="mt-1.5 text-[12px] font-semibold text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-primary">
                  {copy.submit}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {copy.requiredNote}
                </p>
              </div>

              {sent && (
                <p className="flex items-start gap-2 rounded-control border border-green-600/30 bg-green-50 px-4 py-3 text-[13px] font-semibold leading-relaxed text-green-800">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  {copy.formLead}
                </p>
              )}

              <p className="text-[12px] leading-relaxed text-muted">{copy.privacy}</p>
            </form>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-fg/10 pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <div>
            <h2 className="display text-3xl">{copy.faqTitle}</h2>
            <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
              {copy.asideText}
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            {copy.faq.map((item) => (
              <div key={item.q} className="card p-5" data-reveal>
                <dt className="text-[13.5px] font-extrabold leading-snug">{item.q}</dt>
                <dd className="mt-2 text-[13px] leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
