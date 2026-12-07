import { Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import { useReveal } from '../lib/useReveal'
import BackToTop from './BackToTop'
import StartupFooter from './StartupFooter'
import StartupNavbar from './StartupNavbar'

export default function StartupLayout() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  useReveal(pathname)

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:border focus:border-night focus:bg-sun focus:px-5 focus:py-2 focus:text-sm focus:font-bold focus:text-night"
      >
        {t.common.skipToContent}
      </a>
      <StartupNavbar />
      <main id="main" key={pathname} className="flex-1 animate-fade-in">
        <Outlet />
      </main>
      <StartupFooter />
      <BackToTop />
    </div>
  )
}
