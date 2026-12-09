import { useCallback, useState } from 'react'
import CtaBand from '../components/CtaBand'
import Lightbox from '../components/Lightbox'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { GALLERY_CATEGORIES, gallery } from '../data/gallery'
import { pick, useI18n } from '../i18n'

export default function Gallery() {
  const { t, lang } = useI18n()
  const [active, setActive] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const photos = active === 'all' ? gallery : gallery.filter((photo) => photo.category === active)
  const countLabel = `${photos.length} photo${photos.length === 1 ? '' : 's'}`

  const openLightbox = useCallback((index) => setLightboxIndex(index), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const prevPhoto = useCallback(
    () => setLightboxIndex((i) => (i > 0 ? i - 1 : null)),
    [],
  )
  const nextPhoto = useCallback(
    () => setLightboxIndex((i) => (i < photos.length - 1 ? i + 1 : null)),
    [photos.length],
  )

  return (
    <>
      <Seo page="gallery" path="/club/gallery" />

      <PageHeader
        title={t.gallery.title}
        lead={t.gallery.lead}
        meta={`${gallery.length} ${t.gallery.unitPhotos} · 2026`}
      />

      <section className="shell overflow-x-clip py-10 sm:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label={t.gallery.filterLabel} className="flex flex-wrap gap-x-6 gap-y-2">
            {GALLERY_CATEGORIES.map((category) => {
              const label = category === 'all' ? t.gallery.all : t.gallery.categories[category]
              const isActive = active === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(category)}
                  className={`inline-flex min-h-11 items-center font-mono text-[11.5px] transition-colors ${
                    isActive ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  <span
                    className={`border-b-2 pb-1 ${
                      isActive ? 'border-accent' : 'border-transparent'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              )
            })}
          </div>

          <p role="status" className="meta">
            {countLabel}
          </p>
        </div>

        {photos.length === 0 ? (
          <p className="copy mt-10">{t.gallery.empty}</p>
        ) : (
          <div data-stagger className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <figure key={photo.src} className="group relative">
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
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="text-[14.5px] leading-snug text-fg">
                    {pick(photo.caption, lang)}
                  </span>
                  <span className="shrink-0 font-mono text-[11.5px] text-muted">
                    {t.gallery.categories[photo.category]}
                  </span>
                </figcaption>

                {/* A real button covers the whole figure: whole card clickable, keyboard-ready. */}
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`${t.gallery.openPhoto} — ${pick(photo.caption, lang)}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
                />
              </figure>
            ))}
          </div>
        )}
      </section>

      {lightboxIndex !== null && photos[lightboxIndex] && (
        <Lightbox
          photo={photos[lightboxIndex]}
          onClose={closeLightbox}
          onPrev={lightboxIndex > 0 ? prevPhoto : null}
          onNext={lightboxIndex < photos.length - 1 ? nextPhoto : null}
        />
      )}

      <CtaBand
        eyebrow={t.gallery.eyebrow}
        title={t.gallery.ctaTitle}
        text={t.gallery.ctaText}
      />
    </>
  )
}
