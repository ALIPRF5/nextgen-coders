import { useEffect, useState } from 'react'
import { pick } from '../i18n'

const SLIDE_DURATION = 6500

export default function HeroSlideshow({ slides, lang, school }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || slides.length < 2) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, SLIDE_DURATION)

    return () => window.clearTimeout(timer)
  }, [index, paused, slides.length])

  const current = slides[index]

  return (
    <figure>
      <div
        className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-raised sm:aspect-[16/9]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index

          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={active ? pick(slide.alt, lang) : ''}
              width={slide.width}
              height={slide.height}
              fetchPriority={slideIndex === 0 ? 'high' : 'low'}
              loading={slideIndex === 0 ? 'eager' : 'lazy'}
              decoding="async"
              aria-hidden={active ? undefined : 'true'}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
                active ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )
        })}

        <div className="absolute bottom-1 right-1 z-10 flex items-center">
          {slides.map((slide, slideIndex) => {
            const active = slideIndex === index

            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setIndex(slideIndex)}
                aria-label={`${slideIndex + 1}, ${pick(slide.caption, lang)}`}
                aria-current={active ? 'true' : undefined}
                className="group grid h-11 w-9 place-items-center"
              >
                <span
                  className={`block h-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.45),0_1px_3px_rgba(0,0,0,0.5)] transition-all duration-300 motion-reduce:transition-none ${
                    active ? 'w-5 bg-accent' : 'w-1.5 bg-white/75 group-hover:bg-white'
                  }`}
                />
              </button>
            )
          })}
        </div>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 font-mono text-[11px] text-muted">
        <span>
          {String(index + 1).padStart(2, '0')} {pick(current.caption, lang)}
        </span>
        <span>{school}</span>
      </figcaption>
    </figure>
  )
}
