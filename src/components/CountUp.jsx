import { useEffect, useRef, useState } from 'react'

const NUMBER = /^(\d+)(.*)$/

/*
 * Counts a number up when it enters the viewport. Values that are not
 * plain numbers ("48 h", "2026", "—") keep their suffix and still count.
 */
export default function CountUp({ value, className = '', duration = 1100 }) {
  const text = String(value)
  const match = text.match(NUMBER)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''

  const ref = useRef(null)
  const [display, setDisplay] = useState(target === null ? text : `0${suffix}`)

  useEffect(() => {
    if (target === null) {
      setDisplay(text)
      return undefined
    }

    const node = ref.current
    if (!node) return undefined

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setDisplay(text)
      return undefined
    }

    let frame = 0
    let started = false

    const run = () => {
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - (1 - progress) ** 3
        setDisplay(`${Math.round(target * eased)}${suffix}`)
        if (progress < 1) frame = window.requestAnimationFrame(tick)
      }
      frame = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || started) continue
          started = true
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [text, target, suffix, duration])

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {display}
    </span>
  )
}
