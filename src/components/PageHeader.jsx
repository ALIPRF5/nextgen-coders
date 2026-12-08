export default function PageHeader({ title, lead, meta, children }) {
  const metaLines = meta
    ? meta
        .split(' · ')
        .map((line) => line.trim())
        .filter(Boolean)
    : []

  return (
    <section data-hero className="border-b border-line">
      <div className="shell pb-10 pt-14 sm:pb-14 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h1 className="display max-w-4xl text-[clamp(2.55rem,6vw,5.1rem)]">{title}</h1>
          {metaLines.length > 0 && (
            <div className="hero-extra mb-2 space-y-1 text-left font-mono text-[11.5px] leading-relaxed text-muted sm:text-right">
              {metaLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
        </div>
        {lead && (
          <p className="hero-lead mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-muted">
            {lead}
          </p>
        )}
        {children && <div className="hero-extra">{children}</div>}
      </div>
    </section>
  )
}
