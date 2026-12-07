export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <span
      className={`grid shrink-0 place-items-center border border-fg/20 bg-white ${className}`}
    >
      <img
        src="/images/logo-mark.png"
        alt=""
        width="32"
        height="32"
        className="h-[78%] w-[78%] object-contain"
        aria-hidden="true"
      />
    </span>
  )
}

export function Logo({ className = '', compactOnMobile = false }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8 w-8" />
      <span
        className={`text-[14px] font-semibold uppercase leading-none tracking-[-0.01em] sm:text-[15px] ${
          compactOnMobile ? 'hidden sm:inline' : ''
        }`}
      >
        Nextgen Coders<span className="text-accent">.</span>
      </span>
    </span>
  )
}
