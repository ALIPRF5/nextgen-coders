import { useEffect, useMemo, useState } from 'react'

const CLUB_LINES = [
  { prompt: true, text: 'whoami' },
  { text: 'nextgen coders, est laâyoune' },
  { prompt: true, text: 'ls' },
  { text: 'club/   startup/' },
  { prompt: true, text: 'cat stack.txt' },
  { text: 'react, vite, supabase' },
]

export default function Terminal({ lines = CLUB_LINES, label = 'nextgen@laayoune: ~' }) {
  const full = useMemo(
    () => lines.map((line) => `${line.prompt ? '$ ' : ''}${line.text}`).join('\n'),
    [lines],
  )
  const [count, setCount] = useState(0)
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) {
      setCount(full.length)
      return undefined
    }

    setCount(0)
    const timer = window.setInterval(() => {
      setCount((current) => {
        if (current >= full.length) {
          window.clearInterval(timer)
          return current
        }
        return current + 1
      })
    }, 26)

    return () => window.clearInterval(timer)
  }, [full, reduced])

  const rows = full.slice(0, count).split('\n')

  return (
    <div className="terminal overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10.5px] text-white/40">
        <span>{label}</span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 bg-white/20" />
          <span className="h-1.5 w-1.5 bg-white/20" />
          <span className="h-1.5 w-1.5 bg-accent" />
        </span>
      </div>
      <div className="min-h-[188px] px-4 py-4 font-mono text-[12.5px] leading-[1.75] sm:px-5">
        {rows.map((row, index) => {
          const isPrompt = row.startsWith('$ ')
          return (
            <p key={index} className={isPrompt ? 'text-white' : 'text-white/60'}>
              {isPrompt ? (
                <>
                  <span className="text-accent">$</span> {row.slice(2)}
                </>
              ) : (
                row
              )}
              {index === rows.length - 1 && (
                <span className="type-cursor" aria-hidden="true" />
              )}
            </p>
          )
        })}
      </div>
    </div>
  )
}
