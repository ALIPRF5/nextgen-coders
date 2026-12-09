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
    <span className={`flex items-center ${compactOnMobile ? 'gap-2 sm:gap-2.5' : 'gap-2.5'} ${className}`}>
      <LogoMark className={compactOnMobile ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-8 w-8'} />
      <span
        className={`font-semibold uppercase leading-none tracking-[-0.01em] ${
          compactOnMobile
            ? 'hidden text-[11px] min-[360px]:inline sm:text-[15px]'
            : 'text-[14px] sm:text-[15px]'
        }`}
      >
        Nextgen Coders<span className="logo-dot text-accent">.</span>
      </span>
    </span>
  )
}
