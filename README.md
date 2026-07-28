# NK STAT CONSULTING — Site officiel

Site web professionnel pour **NK STAT CONSULTING**, cabinet de conseil en
Data Science, Intelligence Artificielle, Statistiques et Business
Intelligence. Développé avec Next.js 15 (App Router), React 19, TypeScript
et Tailwind CSS, avec un design premium inspiré des meilleurs cabinets de
conseil internationaux.

## Stack technique

- **Next.js 15** (App Router) — framework React full-stack
- **React 19** / **TypeScript**
- **Tailwind CSS v4** — design system utilitaire
- **shadcn/ui** (sur Base UI) — composants d'interface accessibles
- **Framer Motion** — animations et micro-interactions
- **GSAP** (ScrollTrigger) — effet de parallax premium sur le hero
- **Lucide React** — icônes
- **React Hook Form** + **Zod** — formulaire de contact validé
- **Resend** — envoi d'emails depuis le formulaire de contact
- **Vercel Analytics** + **Speed Insights** — mesure d'audience et de performance
- **gray-matter** / **remark** — moteur de blog basé sur des fichiers Markdown

## Structure du projet

```
src/
  app/                    Pages (App Router)
    page.tsx              Accueil
    a-propos/             À propos
    services/              Services
    formations/             Formations
    portfolio/            Portfolio / études de cas
    blog/                  Blog (liste + [slug])
    contact/               Contact
    api/contact/route.ts  Route API d'envoi d'email (Resend)
    sitemap.ts             Génération automatique de sitemap.xml
    robots.ts               Génération automatique de robots.txt
    opengraph-image.tsx     Image Open Graph générée dynamiquement
    icon.tsx                 Favicon généré dynamiquement
  components/
    layout/                Navbar, Footer, ThemeToggle, ScrollToTop...
    home/                    Sections de la page d'accueil
    shared/                  Composants réutilisables (cards, animations, SEO...)
    services/, formations/, portfolio/, blog/, contact/
    ui/                      Composants shadcn/ui
  data/                    Contenu du site (voir "Modifier le contenu")
  content/blog/            Articles de blog au format Markdown
  lib/                     Utilitaires (SEO, blog, validations, cn)
public/
  images/                  Images statiques (portfolio, blog...)
```

## Démarrage local

### Prérequis

- Node.js 20 ou supérieur
- npm (ou pnpm/yarn si vous préférez adapter les commandes)

### Installation

```bash
npm install
```

### Variables d'environnement

Copiez `.env.example` vers `.env.local` et renseignez vos propres valeurs :

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com) utilisée pour l'envoi du formulaire de contact. |
| `CONTACT_FROM_EMAIL` | Adresse d'expédition des emails (doit provenir d'un domaine vérifié sur Resend en production). |

Sans `RESEND_API_KEY`, le site fonctionne normalement mais le formulaire de
contact affichera une erreur d'envoi.

### Lancer le serveur de développement

```bash
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

### Build de production

```bash
npm run build
npm run start
```

### Linter

```bash
npm run lint
```

## Modifier le contenu

Le contenu du site est centralisé dans `src/data/` pour permettre des mises
à jour sans toucher aux composants :

- `site-config.ts` — nom, coordonnées, réseaux sociaux, lien Google Maps
- `services.ts` — catégories et services affichés sur `/services`
- `formations.ts` — catalogue de formations (prix, durée, niveau...)
- `projects.ts` — projets du portfolio (ajoutez un objet pour ajouter un projet)
- `team.ts` — membres de l'équipe (ajoutez un objet pour ajouter un membre)
- `testimonials.ts` — avis clients
- `stats.ts` / `tech-stack.ts` / `methodology.ts` — chiffres clés, technologies, méthodologie

### Ajouter un article de blog

Ajoutez un fichier Markdown dans `src/content/blog/` avec le frontmatter
suivant :

```markdown
---
title: "Titre de l'article"
excerpt: "Résumé court affiché dans la liste des articles."
date: "2026-07-01"
category: "Business Intelligence"
tags: ["Power BI", "Dashboard"]
author: "NK STAT CONSULTING"
---

Contenu de l'article en Markdown...
```

L'article apparaît automatiquement sur `/blog` et devient accessible sur
`/blog/nom-du-fichier`.

### Remplacer le logo

Le logo actuel (`src/components/shared/logo.tsx`) est un monogramme SVG
généré aux couleurs de la marque. Remplacez le contenu de ce composant par
votre logo officiel (SVG ou `<Image>`) dès que vous en disposez.

### Couleurs de la marque

Les couleurs sont définies comme variables CSS dans `src/app/globals.css` :

- `--navy` (`#082C6C`) — confiance
- `--gold` (`#C89A2B`) — excellence

## Déploiement

### 1. Pousser le projet sur GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<votre-compte>/<votre-repo>.git
git push -u origin main
```

> Si le projet est déjà initialisé en dépôt Git (comme c'est le cas ici
> puisqu'il a été généré avec `create-next-app`), passez directement à
> `git remote add origin ...` puis `git push`.

### 2. Déployer sur Vercel

1. Rendez-vous sur [vercel.com/new](https://vercel.com/new) et importez le
   dépôt GitHub du projet.
2. Vercel détecte automatiquement Next.js — aucune configuration
   supplémentaire n'est nécessaire.
3. Renseignez les variables d'environnement (`RESEND_API_KEY`,
   `CONTACT_FROM_EMAIL`) dans **Project Settings → Environment Variables**.
4. Cliquez sur **Deploy**.

Chaque `push` sur la branche principale déclenche automatiquement un nouveau
déploiement (CI/CD natif à Vercel, sans configuration additionnelle).

### 3. Domaine personnalisé

Dans **Project Settings → Domains**, ajoutez votre nom de domaine et suivez
les instructions DNS fournies par Vercel. Pensez à mettre à jour `url` dans
`src/data/site-config.ts` avec le domaine définitif (utilisé pour le SEO,
les sitemaps et les URLs canoniques).

## SEO

- Métadonnées (title, description, Open Graph, Twitter Cards) générées par
  page via `src/lib/seo.ts`.
- Données structurées JSON-LD (organisation, fil d'Ariane, articles) intégrées
  directement dans les pages concernées.
- `sitemap.xml` et `robots.txt` générés automatiquement (`src/app/sitemap.ts`,
  `src/app/robots.ts`).
- Image Open Graph générée dynamiquement (`src/app/opengraph-image.tsx`).

## Notes

- Le contenu (textes, prix, témoignages, équipe, projets) est fourni à titre
  d'exemple réaliste et doit être remplacé par les données réelles de
  NK STAT CONSULTING avant mise en production.
- Les icônes de réseaux sociaux (LinkedIn, GitHub, Facebook, WhatsApp) sont
  des SVG internes, `lucide-react` n'incluant plus les logos de marques
  déposées depuis ses versions récentes.
