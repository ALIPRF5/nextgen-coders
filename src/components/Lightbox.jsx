import { useCallback, useEffect, useRef } from 'react'
import { pick, useI18n } from '../i18n'

export default function Lightbox({ photo, onClose, onPrev, onNext }) {
  const { lang, t } = useI18n()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  const handleKey = useCallback(
    (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft' && onPrev) onPrev()
      if (event.key === 'ArrowRight' && onNext) onNext()

      // Keep keyboard focus inside the dialog while it is open.
      if (event.key === 'Tab') {
        const buttons = dialogRef.current?.querySelectorAll('button')
        if (!buttons?.length) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    },
    [onClose, onPrev, onNext],
  )

  useEffect(() => {
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [handleKey])

  if (!photo) return null

  const control =
    'absolute z-10 grid h-11 w-11 place-items-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white hover:text-black'

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={pick(photo.alt, lang)}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t.gallery.lightboxClose}
        className={`${control} right-4 top-4`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {onPrev && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          aria-label={t.gallery.lightboxPrev}
          className={`${control} left-4 top-1/2 -translate-y-1/2`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}

      {onNext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          aria-label={t.gallery.lightboxNext}
          className={`${control} right-4 top-1/2 -translate-y-1/2`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}

      <figure className="max-h-[90vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
        <img
          src={photo.src}
          alt={pick(photo.alt, lang)}
          className="max-h-[82vh] max-w-full border border-white/20 object-contain"
        />
        <figcaption className="mt-3 text-center font-mono text-[11px] text-white/70">
          {pick(photo.caption, lang)}
        </figcaption>
      </figure>
    </div>
  )
}
