import { Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import { usePageReveal } from '../lib/usePageReveal'
import BackToTop from './BackToTop'
import StartupFooter from './StartupFooter'
import StartupNavbar from './StartupNavbar'

export default function StartupLayout() {
  const { t } = useI18n()
  const { pathname } = useLocation()

  usePageReveal(pathname)

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:border-2 focus:border-fg focus:bg-accent focus:px-5 focus:py-2 text-sm font-semibold text-black"
      >
        {t.common.skipToContent}
      </a>
      <StartupNavbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <StartupFooter />
      <BackToTop />
    </div>
  )
}
