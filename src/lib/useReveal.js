import { useEffect } from 'react'

// Adds `.is-visible` to every [data-reveal] element as it enters the viewport.
// Shared by the club, portal and start-up layouts.
export function useReveal(pathname) {
  useEffect(() => {
    const root = document.getElementById('main')
    if (!root) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
    )

    const scan = () => {
      root.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => observer.observe(el))
    }

    scan()
    const mutations = new MutationObserver(scan)
    mutations.observe(root, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [pathname])
}
