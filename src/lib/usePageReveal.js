import { useLayoutEffect } from 'react'

/*
 * Sections print into the page as they enter the viewport.
 * The `motion-ready` class is only set once this hook runs, so content
 * stays visible if JavaScript or IntersectionObserver is unavailable.
 */
export function usePageReveal(pathname) {
  useLayoutEffect(() => {
    const root = document.getElementById('main')
    if (!root) return undefined

    const sections = Array.from(root.querySelectorAll('section')).filter(
      (section) => !section.hasAttribute('data-hero'),
    )
    if (sections.length === 0) return undefined

    const html = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    html.classList.add('motion-ready')

    if (reduce || typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('is-in'))
      return () => {
        html.classList.remove('motion-ready')
        sections.forEach((section) => section.classList.remove('is-in'))
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
      html.classList.remove('motion-ready')
      sections.forEach((section) => section.classList.remove('is-in'))
    }
  }, [pathname])
}
