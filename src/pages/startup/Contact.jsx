import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Seo from '../../components/Seo'
import { CheckIcon, InstagramIcon, MailIcon, MapPinIcon } from '../../components/icons'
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
    if (Object.keys(next).length > 0) {
      const firstInvalid = ['name', 'email', 'message'].find((key) => next[key])
      document.getElementById(`startup-${firstInvalid}`)?.focus()
      return
    }

    const subject = `${copy.mailSubject} — ${form.subject || copy.subjectPlaceholder}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <Seo page="startupContact" path="/startup/contact" />

      <PageHeader title={copy.title} lead={copy.lead} meta={copy.meta} />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <div data-stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={`mailto:${SITE.email}`}
              className="group border-t border-line pt-4 transition-colors hover:border-accent"
            >
              <span className="inline-grid h-9 w-9 place-items-center border border-line text-fg transition-colors group-hover:border-accent group-hover:text-accent-text">
                <MailIcon className="h-4 w-4" />
              </span>
              <p className="meta mt-4">{copy.emailTitle}</p>
              <p className="mt-2 break-all text-[15px] text-fg">
                <span className="link-quiet">{SITE.email}</span>
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.emailText}</p>
            </a>

            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-t border-line pt-4 transition-colors hover:border-accent"
            >
              <span className="inline-grid h-9 w-9 place-items-center border border-line text-fg transition-colors group-hover:border-accent group-hover:text-accent-text">
                <InstagramIcon className="h-4 w-4" />
              </span>
              <p className="meta mt-4">{copy.instagramTitle}</p>
              <p className="mt-2 text-[15px] text-fg">
                <span className="link-quiet">{SITE.instagramHandle}</span>
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.instagramText}</p>
            </a>

            <div className="border-t border-line pt-4">
              <span className="inline-grid h-9 w-9 place-items-center border border-line text-fg">
                <MapPinIcon className="h-4 w-4" />
              </span>
              <p className="meta mt-4">{copy.locationTitle}</p>
              <p className="mt-2 text-[15px] text-fg">{copy.locationText}</p>
            </div>
          </div>

          <div className="panel p-6 sm:p-8">
            <h2 className="display text-3xl sm:text-4xl">{copy.formTitle}</h2>
            <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-muted">
              {copy.formLead}
            </p>

            <form className="mt-7 grid gap-6" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="startup-name" className="text-[13px] font-semibold">
                    {copy.name} <span className="text-accent-text">*</span>
                  </label>
                  <input
                    id="startup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={`input mt-1 ${errors.name ? 'input-error' : ''}`}
                    placeholder={copy.namePlaceholder}
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'startup-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="startup-name-error" className="mt-2 font-mono text-[11.5px] text-accent-text">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="startup-email" className="text-[13px] font-semibold">
                    {copy.email} <span className="text-accent-text">*</span>
                  </label>
                  <input
                    id="startup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={`input mt-1 ${errors.email ? 'input-error' : ''}`}
                    placeholder={copy.emailPlaceholder}
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'startup-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="startup-email-error" className="mt-2 font-mono text-[11.5px] text-accent-text">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="startup-subject" className="text-[13px] font-semibold">
                  {copy.subject}
                </label>
                <select
                  id="startup-subject"
                  name="subject"
                  className="input mt-1 [&>option]:bg-ink [&>option]:text-fg"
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
                <label htmlFor="startup-message" className="text-[13px] font-semibold">
                  {copy.message} <span className="text-accent-text">*</span>
                </label>
                <textarea
                  id="startup-message"
                  name="message"
                  rows="6"
                  className={`input mt-1 resize-y ${errors.message ? 'input-error' : ''}`}
                  placeholder={copy.messagePlaceholder}
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'startup-message-error' : undefined}
                />
                {errors.message && (
                  <p id="startup-message-error" className="mt-2 font-mono text-[11.5px] text-accent-text">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs font-mono text-[12.5px] leading-relaxed text-muted">
                  {copy.requiredNote}
                </p>
                <button type="submit" className="btn-primary w-full shrink-0 sm:w-auto">
                  {copy.submit}
                </button>
              </div>

              {sent && (
                <p
                  role="status"
                  className="flex items-start gap-2 border-l-2 border-accent pl-4 text-[15px] leading-relaxed text-fg"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                  {copy.sentText}
                </p>
              )}

              <p className="text-[13px] leading-relaxed text-muted">{copy.privacy}</p>
            </form>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-line pt-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="display text-3xl">{copy.faqTitle}</h2>
            <p className="mt-3 flex items-start gap-2 text-[15px] leading-relaxed text-muted">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
              {copy.asideText}
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-3">
            {copy.faq.map((item) => (
              <div key={item.q} className="border-t border-line pt-4">
                <dt className="text-[14.5px] font-semibold leading-snug">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
