# NEXTGEN CODERS — site officiel

Site du club de programmation **NEXTGEN CODERS** et de sa start-up, à l'EST
Laâyoune. Un seul domaine, trois entrées :

- `/` — le portail qui présente les deux sites ;
- `/club` — le club étudiant, ses parcours, événements, photos et bureau ;
- `/startup` — la start-up, ses services, projets et contact, sans photo
  (positionnement business : texte, chiffres et références uniquement).

**« Code smarter, not harder. »**

## Identité

Le site suit une direction « build log » : blanc pur, noir pur et orange signal
`#FF4D00`. Les titres sont en **Archivo Variable**, les métadonnées en **IBM Plex
Mono**. Les sections sont séparées par des filets plutôt que par des cartes ; les
formulaires et la carte sont les seuls vrais panneaux.

- Thème clair / sombre mémorisé dans le navigateur.
- Français / anglais mémorisé dans le navigateur.
- Animations discrètes (révélation des sections, titres, compteurs) qui
  respectent `prefers-reduced-motion`.
- Couleurs limitées au blanc, au noir et à l'orange.

## Pages

| Zone | Routes |
| --- | --- |
| Portail | `/` |
| Club | `/club`, `/club/about`, `/club/tracks`, `/club/events`, `/club/gallery`, `/club/board`, `/club/join`, `/club/contact` |
| Start-up | `/startup`, `/startup/services`, `/startup/projects`, `/startup/founders`, `/startup/contact` |
| Commun | `/privacy`, page 404 |

Les anciennes URL du club (`/about`, `/events`, etc.) redirigent vers `/club/…`.

## Démarrer

```bash
npm install
copy .env.example .env   # PowerShell ; cp sur macOS/Linux
npm run dev
```

Le site fonctionne sans `.env` : les demandes d'adhésion sont enregistrées dans
une base SQLite locale (`data/nextgen.sqlite`) et les événements viennent de
`src/data/events.js`.

### Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé **anon** publique (jamais `service_role`) |
| `VITE_SITE_URL` | URL publique, utilisée pour canonical / Open Graph |
| `JOIN_DB_PATH` | *(optionnel, shell)* chemin du fichier SQLite |

La configuration Supabase complète est dans
[`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md).

### Formulaire d'adhésion

Sans clés Supabase, chaque demande envoyée depuis `/club/join` est validée côté
client puis enregistrée dans `data/nextgen.sqlite` via `POST /api/join`. Avec les
clés Supabase, elle part dans la table `join_requests` protégée par RLS.

```bash
npm run join:list                 # les 50 dernières demandes
npm run join:list -- --limit 200  # en afficher davantage
npm run join:export               # CSV dans data/join-requests-AAAA-MM-JJ.csv
npm run join:export -- --out data/demandes.csv
```

Le dossier `data/` est créé au premier envoi et ignoré par Git. Sur un hébergement
100 % statique comme Vercel, utilise Supabase pour la production.

### Contact start-up

Le formulaire de `/startup/contact` n'a pas de backend : il ouvre l'application
email du visiteur avec le message prérempli. Aucune donnée n'est stockée sur le
site. Aucun numéro de téléphone public n'est affiché tant qu'il n'a pas été
confirmé.

## Contenu et données

- Textes visibles : `src/i18n/fr.js` et `src/i18n/en.js`.
- Parcours, événements, galerie, bureau, dates : `src/data/`.
- Les événements sont lus depuis Supabase quand il est configuré, avec repli sur
  `src/data/events.js`.
- Aucun faux client, aucune métrique inventée, aucun prix inventé. Les
  informations non confirmées restent absentes plutôt que d'être complétées au
  hasard.
- Le hackathon d'avril 2027 est le prochain événement (date à confirmer). Ses
  équipes et participants (6 équipes, 25 participants) viennent du brief du club.
- L'Autumn School des 4–5 décembre 2026 est classée dans les événements passés.

## Scripts

```bash
npm run dev         # serveur local Vite + API /api/join
npm run build       # build de production dans dist/
npm run preview     # prévisualiser le build (avec l'API locale)
npm test            # tests Playwright (mobile + desktop)
npm run images      # régénérer les WebP depuis les dossiers photos du club
npm run poster      # régénérer l'affiche du hackathon
npm run og          # régénérer l'image Open Graph 1200×630
npm run join:list   # lire les demandes enregistrées en local
npm run join:export # exporter ces demandes en CSV
```

Les tests utilisent Microsoft Edge déjà installé (`channel: 'msedge'`). Pour
Chromium : `npx playwright install chromium`, puis retire `channel` dans
`playwright.config.js`.

## Structure

```text
src/
  components/     Navbar, Footer, PageHeader, EventCard, Terminal, CountUp…
  data/           parcours, événements, galerie, timeline, bureau, routes (FR + EN)
  i18n/           dictionnaires fr.js / en.js et provider de langue
  lib/            client Supabase, envoi du formulaire, contexte événements, révélation
  pages/          une page par route, dont pages/startup/ et Privacy.jsx
server/              API /api/join et stockage SQLite (node:sqlite)
scripts/             optimisation des images, affiche, image OG, admin des demandes
data/                base locale nextgen.sqlite (créée à la volée, ignorée par Git)
supabase/schema.sql  tables, contraintes, RLS, données d'exemple
tests/               tests Playwright
public/              favicons, robots.txt, sitemap.xml, og-image.png, images/
```

## Photos et logo

Les originaux restent dans les dossiers `LOGO OF THE CLUB/` et `PHOTOS OF …/`.
`scripts/optimize-images.mjs` produit les versions du site :

| Fichier | Usage |
| --- | --- |
| `logo-mark.png`, `favicon-*.png`, `apple-touch-icon.png` | logo réel |
| `hero-*.webp` | diaporama d'accueil |
| `home-about.webp`, `about-stage.webp`, `about-team.webp`, `about-partners.webp` | photos du club |
| `gallery-*.webp` | page Galerie |
| `event-*.webp` | vignettes des événements |
| `upcoming-hackathon.webp` | affiche du hackathon d'avril 2027 |
| `announcement-autumn-school.webp` | affiche de l'Autumn School |

Chaque image est recadrée, passée en WebP et pèse moins de 200 Ko. Les textes
alternatifs FR / EN sont dans `src/data/` et `src/i18n/`.

## Confidentialité

La page [`/privacy`](https://nextgencoders.eu.cc/privacy) décrit les données
collectées par le formulaire d'adhésion, leur finalité, leur durée de conservation
et les droits prévus par la loi marocaine 09-08. Le site n'utilise ni publicité,
ni traceur, ni outil d'analyse.

## Déploiement (Vercel, gratuit)

Le dépôt est sur GitHub : <https://github.com/ALIPRF5/nextgen-coders>. `.env` et
`data/` sont ignorés par Git.

1. Sur Vercel : **Add New → Project**, importe `ALIPRF5/nextgen-coders`.
2. Preset **Vite**, Root `./`, Build `npm run build`, Output `dist`.
3. Ajoute ces variables pour **Production, Preview et Development** :
   - `VITE_SUPABASE_URL` = l'URL du projet Supabase ;
   - `VITE_SUPABASE_ANON_KEY` = la clé publique ;
   - `VITE_SITE_URL` = `https://nextgencoders.eu.cc`.
4. Le domaine public est `https://nextgencoders.eu.cc`. Il est aussi utilisé dans
   `index.html`, `public/sitemap.xml` et `public/robots.txt`.
5. Chaque `git push` sur `main` redéploie automatiquement.
6. `vercel.json` ajoute le rewrite SPA pour que les routes fonctionnent après un
   rafraîchissement.
7. Après un changement de domaine, mets à jour `VITE_SITE_URL`, le sitemap,
   `robots.txt` et les balises canonical / OG. L'image OG se régénère avec
   `npm run og`.

## Limites assumées

- Le site est une application React : JavaScript est nécessaire pour afficher le
  contenu. Le pré-rendu des pages reste une amélioration à faire pour les liens
  partagés.
- Les photos fournies sont utilisées telles quelles, sans retouche mensongère.
- Le visuel du hackathon d'avril 2027 est une affiche typographique, pas une
  photo d'un événement qui n'a pas encore eu lieu.
- Pas d'écran admin : les demandes se lisent avec `npm run join:list`, s'exportent
  en CSV, ou se consultent dans Supabase.
- Aucun numéro de téléphone, aucun prix de départ et aucun client supplémentaire
  ne sont affichés tant que ces informations ne sont pas confirmées.
- Les tests vérifient l'écriture réelle dans la base SQLite locale (puis
  suppriment la ligne de test) et la validation des formulaires ; le test
  d'écriture locale est ignoré quand Supabase est configuré.

## Skills pack

Le dossier `.agents/skills/` et le brief `DEEPSEEK.md` sont conservés tels quels :
ils décrivent le projet, le design system, le frontend, le backend, les tests, le
déploiement et le SEO. Ce site est leur implémentation.

La règle `frontend-ui-ux` (`.agents/skills/frontend-ui-ux/SKILL.md`) s'applique à
chaque écran :

- HTML sémantique (`header`, `nav`, `main`, `section`, `article`, `footer`) et un
  seul `h1` par page ;
- cibles tactiles d'au moins 44 px, focus clavier toujours visible, libellés de
  formulaires visibles et messages d'erreur actionnables ;
- texte de lecture à 16 px, libellés mono à 11,5 px minimum, contraste AA
  (le gris `--muted` reste à 6:1 sur blanc et 8:1 sur noir) ;
- états vide, chargement, erreur et succès explicites, jamais d'écran blanc.
