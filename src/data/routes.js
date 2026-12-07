// The site is split into three areas:
//   /         general landing (portal)
//   /club     the existing NEXTGEN CODERS club site
//   /startup  the NEXTGEN CODERS start-up site
export const PORTAL_PATH = '/'
export const CLUB_BASE = '/club'
export const STARTUP_BASE = '/startup'

export const clubPath = (path = '') => `${CLUB_BASE}${path}`
export const startupPath = (path = '') => `${STARTUP_BASE}${path}`
