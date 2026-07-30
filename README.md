# Angry Elephant Clothing — Storefront Revamp

Modern Next.js storefront redesign for [Angry Elephant Clothing](https://angryelephant.net/).

**Live demo:** [https://thecreator187.github.io/angry-elephant/](https://thecreator187.github.io/angry-elephant/)

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Framer Motion
- Local product catalog + client cart (`localStorage`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages build

```bash
npm run build:gh
```

This static-exports the site with `basePath` `/angry-elephant` into `out/`.  
Pushes to `main` deploy automatically via `.github/workflows/deploy.yml`.

In the repo **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

## Routes

| Path | Description |
|------|-------------|
| `/` | Homepage |
| `/shop` | Catalog with filters |
| `/product/[slug]` | Product detail |
| `/about` | Mission & acronym |
| `/contact` | Contact form |
| `/cart` | Cart |

## Note

v1 uses curated local product data. Cart/checkout can later hook into BigCommerce Storefront API.
