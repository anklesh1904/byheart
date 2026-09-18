# MeMoRizz — Premium Luxury Business Website

A complete React + Vite + Tailwind + Framer Motion + React Router website for **MeMoRizz**.

## Installation

```bash
npm install
```

## Run locally

```bash
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Lint

```bash
npm run lint
```

## Netlify deployment steps

1. Push this repository to GitHub.
2. In Netlify, click **Add new site → Import an existing project**.
3. Select this GitHub repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy.

## Exact file locations for customization

- Replace logo: `/home/runner/work/byheart/byheart/public/logo.svg`
- Replace/adjust brand details (name, phone, links, address): `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`BUSINESS` object)
- Replace hero and section images: `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`HERO`, `CATEGORIES`, `BEST_SELLERS`, `GALLERY_IMAGES`)
- Replace Instagram link: `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`BUSINESS.instagram`)
- Replace WhatsApp number/link: `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`BUSINESS.whatsapp`, `BUSINESS.phone`)
- Edit products/categories: `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`CATEGORIES`, `BEST_SELLERS`)
- Edit FAQ items: `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`FAQS`)
- Edit testimonials: `/home/runner/work/byheart/byheart/src/constants/siteContent.js` (`TESTIMONIALS`)
- Edit colors: `/home/runner/work/byheart/byheart/tailwind.config.js` and `/home/runner/work/byheart/byheart/src/index.css`
- Edit SEO (title/description/OG/Twitter/JSON-LD): `/home/runner/work/byheart/byheart/index.html` and route meta in `/home/runner/work/byheart/byheart/src/App.jsx`
- Replace fonts: `/home/runner/work/byheart/byheart/src/index.css` (Google font import) and `/home/runner/work/byheart/byheart/tailwind.config.js` (`fontFamily`)

## Project structure

- `/home/runner/work/byheart/byheart/src/components/`
- `/home/runner/work/byheart/byheart/src/pages/`
- `/home/runner/work/byheart/byheart/src/layouts/`
- `/home/runner/work/byheart/byheart/src/hooks/`
- `/home/runner/work/byheart/byheart/src/assets/`
- `/home/runner/work/byheart/byheart/src/utils/`
- `/home/runner/work/byheart/byheart/src/styles/`
- `/home/runner/work/byheart/byheart/src/constants/`
- `/home/runner/work/byheart/byheart/public/`
- `/home/runner/work/byheart/byheart/src/App.jsx`
- `/home/runner/work/byheart/byheart/src/main.jsx`
- `/home/runner/work/byheart/byheart/tailwind.config.js`
- `/home/runner/work/byheart/byheart/vite.config.js`
- `/home/runner/work/byheart/byheart/package.json`
