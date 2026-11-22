# Zendo

Site vitrine de Zendo, dépôt logistique en Belgique : on stocke la marchandise de vendeurs TikTok Shop et e-commerce et on expédie leurs commandes (transport facturé à part).

Le site est bilingue (FR / NL). Il n'est pas encore en ligne.

## Stack

- Laravel 12, PHP 8.4 ou plus
- Inertia 2 avec rendu serveur (SSR)
- React 19, TypeScript
- Tailwind CSS 4 (configuration dans `resources/css/app.css`)
- shadcn/ui, Motion (`motion/react`)
- Pas de base de données : session et cache sur fichiers, queue synchrone

## Prérequis

- PHP 8.4 ou plus, Composer
- Node.js et npm

## Installation

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
```

## Développement

Deux terminaux :

```bash
npm run dev          # Vite : compilation à la volée et rechargement automatique
php artisan serve    # serveur PHP
```

Avec Laravel Herd, `php artisan serve` peut planter (« Unable to start curl module »). Deux solutions :

- lancer `php artisan serve --no-reload` ;
- ou laisser Herd servir le site : `herd link zendo`, puis ouvrir `http://zendo.test`.

Sans `npm run dev`, le site affiche le dernier build présent dans `public/build`. Un changement dans un composant React n'apparaît alors qu'après un nouveau `npm run build`. Les textes de `lang/` s'affichent sans rebuild.

## Production locale avec SSR

Le SSR envoie au navigateur (et à Google) une page HTML déjà complète, ce qui sert le référencement.

```bash
npm run build:ssr
php artisan inertia:start-ssr   # serveur Node, à garder lancé
php artisan serve
```

Pour vérifier : afficher le code source de la page (pas l'inspecteur). Les textes doivent apparaître dans le HTML.

Si le serveur SSR est arrêté, le site continue de fonctionner, rendu côté navigateur uniquement.

En production, `inertia:start-ssr` doit tourner en permanence (Supervisor ou équivalent), ce qui demande un hébergement où Node est disponible.

Après un changement de chemin du projet ou de configuration : `php artisan optimize:clear`.

## Structure

| Dossier | Contenu |
| --- | --- |
| `config/site.php` | Langues, slugs par page, données de l'entreprise (JSON-LD) |
| `app/Support/Site.php` | Helper central : traductions, chemins, hreflang, SEO, typographie française |
| `app/Http/Controllers/` | `PageController`, `QuoteController`, `SitemapController` |
| `app/Http/Middleware/` | `SetLocale` (langue depuis l'URL), `HandleInertiaRequests` |
| `lang/fr/`, `lang/nl/` | Tous les textes, un fichier par page. Mêmes clés dans les deux langues |
| `resources/js/pages/` | Pages : accueil, TikTok Shop, E-commerce, devis, légal, erreur |
| `resources/js/components/site/` | Sections réutilisables (header, footer, FAQ, etc.) |
| `resources/js/components/ui/` | Composants shadcn/ui |
| `routes/web.php` | Une route nommée par page et par langue (`fr.home`, `nl.quote`…) |

## URLs

`/` redirige vers `/fr`. Chaque page a son slug par langue, par exemple `/fr/devis` et `/nl/offerte`. Le plan du site et `robots.txt` sont générés (`/sitemap.xml`, `/robots.txt`).

## Règles de contenu et de design

Les règles éditoriales (vouvoiement, ton, vocabulaire, faits à valider entre [CROCHETS]) sont dans [REGLES.md](REGLES.md). À lire avant de modifier un texte.

Palette : navy `#0D1B32`, orange `#F47D08`, crème `#F8F7F4`, blanc. Police : Outfit.

Aucun texte en dur dans les composants : tout passe par `lang/`.

## Commandes utiles

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur Vite de développement |
| `npm run build` | Build du front |
| `npm run build:ssr` | Build du front et du bundle SSR |
| `npm run lint` | Vérification et correction ESLint |
| `npm run format` | Formatage Prettier |
| `php artisan optimize:clear` | Vide les caches de configuration et de routes |

## Reste à faire

- Retravailler la section Tarifs
- Remplir les [CROCHETS] et faire relire les pages légales par un juriste
- Brancher l'enregistrement et l'e-mail du formulaire de devis
- Image de partage pour les réseaux sociaux (1200 × 630)
- Espace client (l'authentification du starter kit est conservée, non reliée au site public)
