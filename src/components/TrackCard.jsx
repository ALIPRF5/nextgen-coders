import { Link } from 'react-router-dom'
import { useI18n, pick } from '../i18n'
import { TrackIcon } from './icons'

export default function TrackCard({ track, detailed = false }) {
  const { t, lang } = useI18n()

  if (detailed) {
    return (
      <article id={track.id} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-line">
                <TrackIcon name={track.icon} className="h-4 w-4 text-accent-text" />
              </span>
              <span className="meta">{t.tracks.metaLevel}</span>
            </div>
            <h2 className="display mt-6 text-4xl sm:text-6xl">{pick(track.name, lang)}</h2>
            <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-muted">
              {pick(track.tagline, lang)}
            </p>
            <p className="mt-8 max-w-lg border-l-2 border-accent pl-4 text-[16px] leading-relaxed text-fg/80">
              <span className="meta mb-1 block">{t.tracks.forLabel}</span>
              {pick(track.forWho, lang)}
            </p>
          </div>

          <div className="border-t border-line pt-5">
            <p className="meta">{t.tracks.learnLabel}</p>
            <ul className="mt-2">
              {pick(track.learn, lang).map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-line py-3 text-[16px] leading-snug text-fg/85 first:border-t-0"
                >
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    )
  }

  return (
    <Link
      to="/club/tracks"
      className="group flex h-full flex-col border-t border-line py-5 transition-colors hover:border-accent"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center border border-line transition-colors group-hover:border-accent">
          <TrackIcon name={track.icon} className="h-4 w-4" />
        </span>
        <h3 className="display text-[1.55rem] leading-none sm:text-[1.7rem]">
          {pick(track.name, lang)}
        </h3>
      </div>

      <p className="mt-4 flex-1 text-[15.5px] leading-relaxed text-muted">
        {pick(track.tagline, lang)}
      </p>
    </Link>
  )
}
