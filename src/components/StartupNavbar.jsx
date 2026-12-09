import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CLUB_BASE, PORTAL_PATH, startupPath } from '../data/routes'
import { useI18n } from '../i18n'
import LanguageToggle from './LanguageToggle'
import { Logo } from './Logo'
import ThemeToggle from './ThemeToggle'
import { CloseIcon, MenuIcon } from './icons'

export default function StartupNavbar() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    function handleKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const links = [
    { to: startupPath(''), label: t.startup.nav.home },
    { to: startupPath('/services'), label: t.startup.nav.services },
    { to: startupPath('/projects'), label: t.startup.nav.projects },
    { to: startupPath('/founders'), label: t.startup.nav.founders },
    { to: startupPath('/contact'), label: t.startup.nav.contact },
  ]

  const desktopLink = ({ isActive }) =>
    `nav-link whitespace-nowrap text-[13.5px] font-medium transition-colors ${
      isActive ? 'text-fg' : 'text-muted hover:text-fg'
    }`

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md">
        <div className="shell flex h-[76px] items-center justify-between gap-3 sm:gap-6">
          <Link
            to={startupPath('')}
            aria-label={`NEXTGEN CODERS — ${t.startup.nav.home}`}
            className="shrink-0"
          >
            <Logo compactOnMobile />
          </Link>

          <nav aria-label={t.startup.nav.mainNav} className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === startupPath('')}
                className={desktopLink}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <Link to={CLUB_BASE} className="btn-primary btn-sm hidden xl:inline-flex">
              {t.startup.nav.clubSite}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="startup-mobile-menu"
              aria-label={open ? t.common.closeMenu : t.common.menu}
              className="grid h-11 w-11 place-items-center border border-fg/20 text-fg transition-colors hover:border-fg lg:hidden"
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="startup-mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto border-t border-line bg-ink lg:hidden"
        >
          <nav aria-label={t.startup.nav.mobileNav} className="shell flex min-h-full flex-col py-6">
            <div className="flex-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === startupPath('')}
                  className={({ isActive }) =>
                    `flex items-center justify-between gap-4 border-b border-line py-4 ${
                      isActive ? 'text-accent-text' : 'text-fg'
                    }`
                  }
                >
                  <span className="display text-[2rem] leading-none sm:text-4xl">{link.label}</span>
                </NavLink>
              ))}
            </div>
            <Link to={CLUB_BASE} className="btn-primary mt-8 w-full">
              {t.startup.nav.clubSite}
            </Link>
            <Link
              to={PORTAL_PATH}
              className="mt-5 text-center font-mono text-[11.5px] text-muted transition-colors hover:text-fg"
            >
              {t.common.portal}
            </Link>
            <p className="mt-2 text-center font-mono text-[11.5px] text-muted">est laâyoune, maroc</p>
          </nav>
        </div>
      )}
    </>
  )
}
