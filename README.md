<div align="center">

# Alhallaj Sweets

### Artisanal Oriental & Western Desserts • Luxury Hospitality • Sweida, Syria

A dark-luxury dessert showcase and ordering web application built with **React**, **Vite**, and **Tailwind CSS**, featuring deep espresso surfaces (`#120b07`), gold gradients, editorial serif typography (`Fraunces`), scroll-driven product transitions, video storytelling, and direct WhatsApp & occasion inquiry flows.

`React` · `Vite` · `Tailwind CSS` · `Scroll-Driven Showcase` · `SEO Ready`

</div>

---

## Overview

**Alhallaj Sweets** is a mobile-first digital storefront for handcrafted sweets, gift boxes, celebration trays, and daily hospitality. It combines smooth anchor navigation, interactive occasion tabs with an inquiry modal, a multi-stage showcase animation, video storytelling, and a concierge & store location section.

---

## Project Architecture & Sections

| Component / File | Role & Key Details | Section Anchor |
| :--- | :--- | :--- |
| `src/components/Navbar.jsx` | Sticky glassmorphism navigation bar, hospitality top bar, mobile/tablet drawer, and direct WhatsApp order CTA. | Global |
| `src/components/Hero.jsx` | Full-height (`100svh`) video hero with layered dark vignettes, display typography, and primary CTAs. | `#home` |
| `src/components/Showcase.jsx` | Coordinates `Categories` and `Products` with scroll-tracked image transitions from category cards to a right-edge stack and into featured cards. | `#categories`, `#collection` |
| `src/components/Categories.jsx` | Four curated sweet categories with responsive cards and anchor links. | `#categories` |
| `src/components/Products.jsx` | Grouped product listings with featured category slots and pre-filled WhatsApp order links. | `#collection` |
| `src/components/OurStory.jsx` | Split story layout pairing an editorial card with a radially masked video loop and end-of-clip trim logic. | `#story` |
| `src/components/SignatureCreations.jsx` | Preparation video alongside a floating baklava layer breakdown with callout cards and responsive layouts. | `#why-us` |
| `src/components/SpecialOccasions.jsx` | Interactive occasion tabs (*Family & Eid*, *Gifting & VIP*, *Meetings & Events*) with fallback images and an inquiry dialog. | `#occasions` |
| `src/components/Testimonials.jsx` | Guest reviews paired with a custom-styled appreciation pass card. | `#testimonials` |
| `src/components/VisitStore.jsx` | Slice-framed assistance form with confirmation feedback alongside store address, hours, phone line, and service badges. | `#visit-store` |
| `src/components/Footer.jsx` | Brand logo, quick anchor navigation, daily hospitality info, dynamic copyright year, and smooth scroll-to-top button. | Global |
| `src/data/products.js` | Centralized data source for sweet categories, products, pricing defaults, and showcase image metadata. | Data Layer |

---

## Folder Structure

```text
Alhallaj/
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Categories.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── OurStory.jsx
│   │   ├── Products.jsx
│   │   ├── Showcase.jsx
│   │   ├── SignatureCreations.jsx
│   │   ├── SpecialOccasions.jsx
│   │   ├── Testimonials.jsx
│   │   └── VisitStore.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Getting Started

### Prerequisites

* **Node.js** (LTS recommended)
* **npm** (or `pnpm` / `yarn`)

### Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## CSS & SEO Notes

* **CSS `@import` Order (`src/index.css`):** Keep any `@import` rules (such as Google Fonts) at the very top of `src/index.css` before other CSS rules so Vite/PostCSS bundles cleanly without warnings or errors.
* **SEO & Metadata (`index.html` & `public/`):** Configure `<html lang="en">`, title, meta description, canonical URL, Open Graph tags, `Bakery` JSON-LD schema, `public/robots.txt`, and `public/sitemap.xml` for your live domain.
* **Deployment:** Verify `npm run build` completes with zero errors, push to **GitHub**, and deploy on **Vercel** or **Netlify**.

---

<div align="center">

**Alhallaj Sweets** — *Crafted for every gathering.*

</div>