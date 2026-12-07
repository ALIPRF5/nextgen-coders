import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { CLUB_BASE, PORTAL_PATH } from '../data/routes'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <>
      <Seo page="notFound" path="/404" />

      <section className="border-b border-line">
        <div className="shell py-16 sm:py-24">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="meta">HTTP 404</p>
            <p className="meta">{t.notFound.eyebrow}</p>
          </div>

          <p
            className="display display-tight mt-8 select-none text-[clamp(6rem,24vw,20rem)] leading-none text-accent"
            aria-hidden="true"
          >
            404
          </p>

          <h1 className="display mt-4 text-4xl sm:text-6xl lg:text-7xl">{t.notFound.title}</h1>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted sm:text-base">
            {t.notFound.text}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={PORTAL_PATH} className="btn-primary">
              {t.common.backToPortal}
            </Link>
            <Link to={CLUB_BASE} className="btn-outline">
              {t.common.clubSite}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
