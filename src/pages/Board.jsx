import { Link } from 'react-router-dom'
import BoardProfile from '../components/BoardProfile'
import CtaBand from '../components/CtaBand'
import CountUp from '../components/CountUp'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { boardMembers } from '../data/board'
import { gallery } from '../data/gallery'
import { pick, useI18n } from '../i18n'

const boardPhotos = ['/images/about-stage.webp', '/images/home-about.webp', '/images/event-n8n.webp']
  .map((src) => gallery.find((photo) => photo.src === src))
  .filter(Boolean)

export default function Board() {
  const { t, lang } = useI18n()

  return (
    <>
      <Seo page="board" path="/club/board" />

      <PageHeader title={t.board.title} lead={t.board.lead} meta={t.board.meta} />

      <section className="shell py-14 sm:py-20">
        <BoardProfile
          label={t.board.presidentLabel}
          name={t.board.presidentName}
          role={t.board.presidentRole}
          text={t.board.presidentText}
          cta={t.board.presidentCta}
          photo="/images/board/ali-el-amrani.webp"
          photoAlt={`${t.board.photoAlt} ${t.board.presidentName}`}
          headingLevel={2}
        />
      </section>

      <section className="border-t border-line">
        <div className="shell py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="meta">{t.board.teamEyebrow}</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">{t.board.teamTitle}</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">{t.board.teamText}</p>
          </div>

          <div data-stagger className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {boardMembers.map((member) => (
              <article key={member.id} className="border-t border-line pt-5">
                <img
                  src={member.photo}
                  alt={`${t.board.photoAlt} ${member.name}`}
                  width="660"
                  height="860"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full border border-line object-cover"
                />
                <h3 className="display mt-4 text-2xl leading-none">{member.name}</h3>
                <p className="mt-2 font-mono text-[11px] text-muted">{pick(member.role, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-raised">
        <div className="shell py-14 sm:py-20">
          <p className="meta">{t.board.statsTitle}</p>
          <div data-stagger className="mt-6 grid gap-8 sm:grid-cols-3">
            {t.board.stats.map((stat) => (
              <div key={stat.label} className="border-t border-line pt-5">
                <p className="display text-5xl leading-none sm:text-6xl">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-3 font-mono text-[11px] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell overflow-x-clip py-14 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="meta">{t.board.photosEyebrow}</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">{t.board.photosTitle}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{t.board.photosText}</p>
          </div>
          <Link to="/club/gallery" className="btn-outline shrink-0">
            {t.board.photosCta}
          </Link>
        </div>

        <div data-stagger className="mt-10 grid gap-8 sm:grid-cols-3">
          {boardPhotos.map((photo) => (
            <figure key={photo.src} className="group">
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-raised">
                <img
                  src={photo.src}
                  alt={pick(photo.alt, lang)}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
                {pick(photo.caption, lang)}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBand eyebrow={t.board.eyebrow} title={t.board.ctaTitle} text={t.board.ctaText} />
    </>
  )
}
