import { MailIcon } from './icons'
import { SITE } from '../data/site'

export default function BoardProfile({
  label,
  name,
  role,
  text,
  cta,
  photo,
  photoAlt,
  headingLevel = 3,
}) {
  const Heading = `h${headingLevel}`

  return (
    <div className="grid gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
      <figure>
        <img
          src={photo}
          alt={photoAlt ?? name}
          width="660"
          height="860"
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-full border border-line object-cover"
        />
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[10.5px] text-muted">
          <span>{name}</span>
          <span>{role}</span>
        </figcaption>
      </figure>

      <div className="border-t border-line pt-5">
        <p className="meta">{label}</p>
        <Heading className="display mt-3 text-3xl sm:text-5xl">{name}</Heading>
        <p className="mt-2 font-mono text-[11.5px] text-muted">{role}</p>
        <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-fg/80">{text}</p>

        <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line pt-5">
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-fg"
          >
            <MailIcon className="h-4 w-4 text-accent-text" />
            <span className="link-quiet">{cta}</span>
          </a>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11.5px] text-muted transition-colors hover:text-fg"
          >
            {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </div>
  )
}
