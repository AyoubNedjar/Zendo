# Zendo

Site vitrine de Zendo, dépôt logistique en Belgique : on stocke la marchandise de vendeurs TikTok Shop et e-commerce et on expédie leurs commandes (transport facturé à part). Le site n'est pas en ligne, le dépôt n'est pas encore signé.

**Le contenu et les règles éditoriales sont dans [REGLES.md](REGLES.md). Le lire avant de toucher à un texte.** Les textes FR et NL sont validés, sauf la section Tarifs (à retravailler plus tard, ne pas y toucher sans demande).

## Règles non négociables (résumé de REGLES.md)

- Vouvoiement partout (« vous » en FR, « u » en NL). Zendo dit « on » / « nous » (« wij » en NL).
- Aucun tiret cadratin ni demi-cadratin (— –), nulle part, ni dans les textes ni dans les réponses destinées au site.
- Pas de superlatifs creux, aucune preuve sociale inventée (logos, compteurs, témoignages).
- Tout fait non validé reste entre [CROCHETS] visibles.
- TikTok : nom en texte uniquement, jamais de logo, d'icône ni de couleurs TikTok. Jamais dans le H1 de l'accueil.
- Palette stricte : navy `#0D1B32`, orange `#F47D08`, crème `#F8F7F4`, blanc. Rien d'autre (pas de gris, pas de rouge, pas de dégradés). Police Outfit.
- Un seul bouton principal partout : « Demander un devis » / « Offerte aanvragen ».
- Zendo a un « dépôt » (NL « depot ») ; « entrepôt » (NL « magazijn ») est réservé à TikTok.
- Aucun texte en dur dans les composants : tout passe par `lang/`.
- Construire une section à la fois quand l'utilisateur le demande, ne rien ajouter d'autre.

## Stack

Laravel 12, Inertia 2 (SSR), React 19, TypeScript, Tailwind CSS 4 (config dans `resources/css/app.css`, pas de `tailwind.config.js`), shadcn/ui, Motion (`motion/react`) pour les animations. PHP 8.4, Windows. Pas de base de données, pas de Docker : drivers fichier (session, cache), queue sync.

**Toujours utiliser les composants shadcn installés** (`resources/js/components/ui/`) au lieu de refaire des composants à la main. Pour en ajouter un : `printf '\n' | npx shadcn@2.5.0 add <nom> --overwrite --yes` (vérifier ensuite que l'import `cn` pointe vers `@/lib/utils`).

## Commandes

- Développement : `npm run dev` et `php artisan serve` (deux terminaux).
- Production locale avec SSR : `npm run build:ssr`, puis `php artisan inertia:start-ssr` et `php artisan serve`.
- Après un changement de chemin du projet ou de config : `php artisan optimize:clear`.

## Architecture

- **Pages et URLs par langue** : `config/site.php` (locales `fr`, `nl` ; slugs par page, par ex. devis = `/fr/devis`, `/nl/offerte`). Une route nommée par page et par langue : `fr.home`, `nl.quote`… (`routes/web.php`). `/` redirige vers `/fr`, sans détection IP.
- **Helper central** : `app/Support/Site.php` (locales, traductions avec repli FR section par section, chemins, alternates hreflang, SEO, typographie française avec espace insécable avant `? ! : ;`).
- **Traductions** : `lang/{fr,nl}/` un fichier par page : `site.php` (nav, footer, erreurs, réponse TVA partagée), `home.php`, `tiktok.php`, `ecommerce.php`, `quote.php`, `legal.php`. FR et NL doivent garder exactement les mêmes clés. Dans les FAQ, `['shared' => 'vat']` est remplacé par la réponse TVA commune (`PageController::withSharedFaq`).
- **Contrôleurs** : `PageController` (accueil, TikTok Shop, E-commerce, légal), `QuoteController` (formulaire de devis, pas encore d'enregistrement ni d'e-mail), `SitemapController` (`/sitemap.xml`, `/robots.txt`).
- **Middleware** : `SetLocale` (langue depuis le 1er segment d'URL, canonical + hreflang via `View::share('seo')`). `HandleInertiaRequests` partage `locale`, `translations`, `paths`, `alternates` **en closures paresseuses** : `share()` s'exécute avant `SetLocale`, sinon la langue serait fausse.
- **Pages d'erreur** : `bootstrap/app.php` rend `pages/error.tsx` (404 toujours ; 500/503 seulement hors debug).
- **Front** : pages dans `resources/js/pages/` (`home`, `tiktok-shop`, `ecommerce`, `quote`, `legal`, `error`). Sections réutilisables dans `resources/js/components/site/` (`site-layout`, `site-header`, `site-footer`, `quote-button`, `steps-flow`, `pricing`, `faq-section`, `delivery-options`, `final-cta`, `landing-hero`, `prices-teaser`…). Types dans `resources/js/types/site.ts`.
- **SEO** : title/meta par page dans les fichiers `lang`, un seul H1 par page, canonical + hreflang FR/NL/x-default, JSON-LD LocalBusiness sur l'accueil (données dans `config/site.php` > `business`).
- L'authentification et `pages/dashboard.tsx` du starter kit sont gardés pour un futur espace client, non reliés au site public. Le thème sombre ne s'applique qu'à ces pages-là (`PUBLIC_PAGES` dans `resources/js/app.tsx`).

## Pièges déjà rencontrés

- Le header fixe porte la classe `right-scroll-bar-position` : sans elle, il se décale quand un Select ou le Sheet bloque le défilement.
- `resources/js/hooks/use-appearance.tsx` ne doit pas toucher `window` au chargement du module, sinon le serveur SSR plante.
- Pas de `<title>` dans `resources/views/app.blade.php` : chaque page le définit, un doublon serait lu par Google.
- Le CLI shadcn plante si `components.json` pointe vers un `tailwind.config.js` (laisser `"config": ""`).
- Disque C: presque plein : le projet est sur D:, les caches npm et Composer sont dans `D:\dev-cache`.
- PHP : en novembre 2026, `php` dans le PATH pointait vers XAMPP 8.2.12 (`C:\xampp\php`, PATH système, prioritaire sur Herd). Herd fournit PHP 8.5 (`C:\Users\Imagine-IT\.config\herd\bin\php85`). Avec le PHP de Herd, `php artisan serve` plante (« Unable to start curl module ») : le php.ini de Herd remplit `$_ENV`, Laravel retire alors `SystemRoot` au processus enfant. Utiliser `php artisan serve --no-reload`. PHP 8.5 affiche aussi des avertissements « Deprecated » venant de `config/database.php` (constante `PDO::MYSQL_ATTR_SSL_CA`), sans gravité.

## Reste à faire (rien n'est lancé tant que l'utilisateur ne le demande pas)

- Retravailler la section Tarifs.
- Remplir les [CROCHETS] (liste complète en bas de REGLES.md) et faire relire les pages légales par un juriste.
- Brancher l'enregistrement et l'e-mail du formulaire de devis.
- Image de partage réseaux sociaux (1200 × 630).
- Espace client, plus tard.
