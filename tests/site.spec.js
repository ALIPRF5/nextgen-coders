import { expect, test } from '@playwright/test'

const pages = [
  { name: 'portal', path: '/', heading: /Deux portes\. Une même ambition\./ },
  { name: 'home', path: '/club', heading: /On n'apprend pas seulement à coder/ },
  { name: 'about', path: '/club/about', heading: /Un club né pour construire/ },
  { name: 'tracks', path: '/club/tracks', heading: /Cinq façons d'entrer dans la tech/ },
  { name: 'events', path: '/club/events', heading: /ateliers, des compétitions, des hackathons/ },
  { name: 'gallery', path: '/club/gallery', heading: /Le club, en images/ },
  { name: 'board', path: '/club/board', heading: /Les visages derrière le club/ },
  { name: 'join', path: '/club/join', heading: /Rejoins NEXTGEN CODERS/ },
  { name: 'contact', path: '/club/contact', heading: /Parlons code/ },
  { name: 'privacy', path: '/privacy', heading: /Tes données, sans détour/ },
  { name: 'startup-home', path: '/startup', heading: /On conçoit\. On construit\./ },
  { name: 'startup-services', path: '/startup/services', heading: /Ce qu’on construit/ },
  { name: 'startup-projects', path: '/startup/projects', heading: /Ce qu’on a déjà construit/ },
  { name: 'startup-founders', path: '/startup/founders', heading: /Le président derrière NEXTGEN CODERS/ },
  { name: 'startup-contact', path: '/startup/contact', heading: /Parlons de ton projet/ },
]

for (const pageInfo of pages) {
  test(`${pageInfo.name} loads cleanly at every size`, async ({ page }, testInfo) => {
    const errors = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(pageInfo.path)

    const heading = page.getByRole('heading', { level: 1 })
    await expect(heading).toHaveCount(1)
    await expect(heading).toBeVisible()
    await expect(heading).toHaveText(pageInfo.heading)

    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()

    const instagram = page
      .getByRole('contentinfo')
      .getByRole('link', { name: /nextgen_coders_estl/ })
      .first()
    await expect(instagram).toBeVisible()
    await expect(instagram).toHaveAttribute('href', /instagram\.com\/nextgen_coders_estl/)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow, 'no horizontal scroll on this page').toBeLessThanOrEqual(1)

    await page.screenshot({
      path: `test-results/screens/${pageInfo.name}-${testInfo.project.name}.png`,
      fullPage: true,
    })

    expect(errors, 'no console or page errors').toEqual([])
  })
}

test('portal sends to both websites', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: /Ouvrir le site du club/ }).click()
  await expect(page).toHaveURL(/\/club$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText("On n'apprend")

  await page.goto('/')
  await page.getByRole('link', { name: /Ouvrir le site de la start-up/ }).click()
  await expect(page).toHaveURL(/\/startup$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('On conçoit')
})

test('portal locates the team in Laayoune with a map', async ({ page }) => {
  await page.goto('/')

  const section = page.locator('section', { has: page.getByRole('heading', { name: 'On est à Laâyoune.' }) })
  await expect(section).toBeVisible()

  const map = section.locator('iframe')
  await expect(map).toHaveAttribute('title', /Carte de Laâyoune/)
  await expect(map).toHaveAttribute(
    'src',
    /openstreetmap\.org\/export\/embed\.html\?bbox=.*marker=27\.1536%2C-13\.2033/,
  )

  const openMap = section.getByRole('link', { name: /Ouvrir la carte/ })
  await expect(openMap).toHaveAttribute('href', /openstreetmap\.org\/\?mlat=27\.1536&mlon=-13\.2033/)
  await expect(section.getByText('Laâyoune, Maroc').first()).toBeVisible()
})

test('desktop navbar reaches every club page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'desktop navbar only')
  await page.goto('/club')

  const nav = page.getByRole('navigation', { name: 'Navigation principale' })
  const links = [
    ['À propos', '/club/about'],
    ['Parcours', '/club/tracks'],
    ['Événements', '/club/events'],
    ['Galerie', '/club/gallery'],
    ['Bureau', '/club/board'],
    ['Rejoindre', '/club/join'],
    ['Contact', '/club/contact'],
    ['Accueil', '/club'],
  ]

  for (const [label, path] of links) {
    await nav.getByRole('link', { name: label }).click()
    await expect(page).toHaveURL(new RegExp(`${path.replace('/', '\\/')}$`))
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  }
})

test('startup navbar reaches every startup page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'desktop navbar only')
  await page.goto('/startup')

  const nav = page.getByRole('navigation', { name: 'Navigation de la start-up' })
  const links = [
    ['Services', '/startup/services'],
    ['Projets', '/startup/projects'],
    ['Présidence', '/startup/founders'],
    ['Contact', '/startup/contact'],
    ['Accueil', '/startup'],
  ]

  for (const [label, path] of links) {
    await nav.getByRole('link', { name: label }).click()
    await expect(page).toHaveURL(new RegExp(`${path.replace('/', '\\/')}$`))
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  }
})

test('mobile menu opens, navigates and closes', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile menu only')
  await page.goto('/club')

  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  const menu = page.getByRole('navigation', { name: 'Navigation mobile' })
  await expect(menu).toBeVisible()

  await menu.getByRole('link', { name: 'Parcours' }).click()
  await expect(page).toHaveURL(/\/club\/tracks$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText("Cinq façons d'entrer")
  await expect(menu).toHaveCount(0)
})

test('language toggle switches to English and remembers it', async ({ page }) => {
  await page.goto('/club')
  await page.getByRole('button', { name: 'English' }).click()

  await expect(page.locator('h1')).toContainText("We don't just learn code")
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.reload()
  await expect(page.locator('h1')).toContainText("We don't just learn code")

  await page.getByRole('button', { name: 'Français' }).click()
  await expect(page.locator('h1')).toContainText("On n'apprend pas seulement")
})

test('startup pages switch to English', async ({ page }) => {
  await page.goto('/startup')
  await page.getByRole('button', { name: 'English' }).click()

  await expect(page.locator('h1')).toContainText('We design. We build.')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.goto('/startup/services')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/What we build/)
})

test('start-up pages stay photo-free for business use', async ({ page }) => {
  for (const path of [
    '/startup',
    '/startup/services',
    '/startup/projects',
    '/startup/founders',
    '/startup/contact',
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('main img')).toHaveCount(0)
    await expect(page.locator('main figure')).toHaveCount(0)
  }
})

test('theme toggle switches to dark mode and remembers it', async ({ page }) => {
  await page.goto('/club')
  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-theme', 'light')
  const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)

  await page.getByRole('button', { name: 'Activer le mode sombre' }).click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(darkBg).not.toBe(lightBg)

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')

  await page.getByRole('button', { name: 'Activer le mode clair' }).click()
  await expect(html).toHaveAttribute('data-theme', 'light')
})

test('English version fits a phone on every page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile viewport only')
  test.setTimeout(90_000)
  await page.goto('/club')
  await page.getByRole('button', { name: 'English' }).click()

  for (const path of [
    '/',
    '/club',
    '/club/about',
    '/club/tracks',
    '/club/events',
    '/club/gallery',
    '/club/board',
    '/club/join',
    '/club/contact',
    '/privacy',
    '/startup',
    '/startup/services',
    '/startup/projects',
    '/startup/founders',
    '/startup/contact',
  ]) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow, `no horizontal scroll on ${path} (EN)`).toBeLessThanOrEqual(1)
  }
})

test('gallery filters keep only the chosen category', async ({ page }) => {
  await page.goto('/club/gallery')

  const figures = page.locator('section figure')
  await expect(figures.first()).toBeVisible()
  const total = await figures.count()
  expect(total).toBeGreaterThan(0)

  await page.getByRole('button', { name: 'Ateliers' }).click()
  await expect.poll(async () => figures.count()).toBeLessThan(total)
  const filtered = await figures.count()
  expect(filtered).toBeGreaterThan(0)
  await expect(figures.first()).toBeVisible()

  await page.getByRole('button', { name: 'Tout' }).click()
  await expect(figures).toHaveCount(total)
})

test('board page names the confirmed president', async ({ page }) => {
  await page.goto('/club/board')
  await expect(page.getByRole('heading', { name: 'Ali El Amrani', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Écrire au président' })).toHaveAttribute(
    'href',
    /mailto:/,
  )

  for (const name of [
    'Issam Brahmi',
    'Anas Errafiq',
    'Chaima Labsiri',
    'Nezha Azizi',
    'Adnan El Idrissi',
  ]) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
  }

  await expect(page.getByText('Adam Elmallaly')).toHaveCount(0)
})

test('startup projects list real work without empty placeholders', async ({ page }) => {
  await page.goto('/startup/projects')

  await expect(page.getByRole('heading', { name: 'Nouveau site de l’école' })).toBeVisible()
  await expect(page.getByText('À compléter', { exact: true })).toHaveCount(0)
  await expect(page.getByText('Projet à venir', { exact: true })).toHaveCount(0)
})

test('events page shows April 2027 as next and Autumn School as past', async ({ page }) => {
  await page.goto('/club/events')

  await expect(page.getByText('Prochain événement')).toBeVisible()
  await expect(page.getByText('Hackathon : le meilleur site de club').first()).toBeVisible()
  await expect(page.getByText('Autumn School : IA frugale et souveraine').first()).toBeVisible()
})

test('startup contact form validates before opening the email app', async ({ page }) => {
  await page.goto('/startup/contact')
  await page.getByRole('button', { name: /^Ouvrir l.email$/ }).click()

  await expect(page.getByText('Ton nom est trop court (2 caractères minimum).')).toBeVisible()
  await expect(page.getByText('Un email valide est nécessaire pour te répondre.')).toBeVisible()
  await expect(page.getByText('Écris au moins 10 caractères.')).toBeVisible()
  await expect(page.getByLabel(/Ton nom/)).toBeFocused()
})

test('old club URLs redirect under /club', async ({ page }) => {
  await page.goto('/about')
  await expect(page).toHaveURL(/\/club\/about$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Un club né pour construire')

  await page.goto('/join')
  await expect(page).toHaveURL(/\/club\/join$/)
})

test('unknown URL shows the 404 page with a way home', async ({ page }) => {
  await page.goto('/page-qui-nexiste-pas')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    "Cette page n'existe pas.",
  )
  await page.getByRole('link', { name: 'Retour au portail' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Deux portes')
})

test('every page fits a 360px phone', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'small-phone check runs once')
  test.setTimeout(120_000)
  await page.setViewportSize({ width: 360, height: 740 })

  for (const pageInfo of pages) {
    await page.goto(pageInfo.path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow, `${pageInfo.name} has no horizontal scroll at 360px`).toBeLessThanOrEqual(1)
  }
})

test('header controls are large enough to tap', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'touch targets only apply on phones')
  await page.goto('/club')

  for (const name of ['Ouvrir le menu', 'Activer le mode sombre', 'English']) {
    const box = await page.getByRole('button', { name }).boundingBox()
    expect(box, `${name} is rendered`).not.toBeNull()
    expect(box.height, `${name} is at least 44px tall`).toBeGreaterThanOrEqual(44)
  }
})

test('track list becomes visible when scrolled into view', async ({ page }) => {
  await page.goto('/club/tracks')

  const articles = page.locator('main article')
  await expect(articles).toHaveCount(5)

  // The tracks are staggered behind a reveal: make sure scrolling actually
  // brings them in instead of leaving the page blank.
  await page.evaluate(() => window.scrollTo(0, 600))
  await expect
    .poll(() => articles.evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity)))
    .toEqual(['1', '1', '1', '1', '1'])
})

test('gallery photos open by keyboard and return focus', async ({ page }) => {
  await page.goto('/club/gallery')

  const trigger = page.locator('figure button').first()
  await trigger.focus()
  await page.keyboard.press('Enter')

  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Fermer la photo' })).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
})
