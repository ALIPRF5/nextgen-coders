import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import TrackCard from '../components/TrackCard'
import { tracks } from '../data/tracks'
import { pick, useI18n } from '../i18n'

export default function Tracks() {
  const { t, lang } = useI18n()

  return (
    <>
      <Seo page="tracks" path="/club/tracks" />

      <PageHeader
        title={t.tracks.title}
        lead={t.tracks.lead}
        meta={`${tracks.length} ${t.tracks.unitTracks} · ${t.tracks.metaLevel}`}
      >
        <nav
          aria-label={t.tracks.eyebrow}
          className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5"
        >
          {tracks.map((track) => (
            <a
              key={track.id}
              href={`#${track.id}`}
              className="inline-flex min-h-11 items-center font-mono text-[12.5px] text-fg"
            >
              <span className="link-quiet">{pick(track.name, lang)}</span>
            </a>
          ))}
        </nav>
      </PageHeader>

      <section className="shell pb-14 sm:pb-20">
        <div data-stagger>
          {tracks.map((track) => (
            <TrackCard key={track.id} track={track} detailed />
          ))}
        </div>
      </section>

      <CtaBand eyebrow={t.tracks.eyebrow} title={t.tracks.ctaTitle} text={t.tracks.ctaText} />
    </>
  )
}
