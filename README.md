# 🍯 Milk & Honey — Artisanal Bakery & Café

A modern, animated, production-ready Next.js 16 website for Milk & Honey, an artisanal bakery and café in Addis Ababa, Ethiopia.

## Features

- **4 Pages**: Home, Menu, Gallery, About
- **Animated**: Framer Motion animations, hover effects, staggered reveals, floating elements
- **Dynamic Content**: User-uploadable images via URL paste, filterable menu
- **Responsive**: Mobile hamburger menu, adaptive grid layouts, touch-friendly
- **SEO Optimized**: Metadata, OpenGraph, Twitter cards, sitemap, robots.txt
- **PWA Ready**: Web manifest for installability on mobile
- **Production Build**: Fully built with TypeScript, Tailwind CSS, and Next.js 16

## Tech Stack

- **Framework**: Next.js 16.4.6 (App Router, Turbopack)
- **Styling**: Tailwind CSS 4.3.3
- **Animations**: Framer Motion 14.14.0
- **Icons**: Lucide React 1.83.0
- **Languages**: TypeScript 5, React 19.3.0

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
cd milkandhoney-next
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Building for Production

```bash
npm run build
npm run start
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, featured products, stats, footer |
| Menu | `/menu` | Filterable menu with categories |
| Gallery | `/gallery` | Image gallery with upload functionality |
| About | `/about` | Story, location, hours, values |

## Deployment

### Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [Vercel](https://vercel.com) and import the repo
3. Set these build settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: `milkandhoney-next` (or leave empty for root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
4. Add environment variables if needed
5. Deploy

### Other Platforms

- Install dependencies: `npm install`
- Build: `npm run build`
- Start: `npm run start`
- Default port: 3000

## Project Structure

```
src/
  app/
    layout.tsx          # Root layout with metadata
    page.tsx            # Home page
    about/page.tsx      # About page
    menu/page.tsx       # Menu page
    gallery/page.tsx    # Gallery page
    not-found.tsx       # 404 page
    globals.css         # Global styles + Tailwind
  components/
    Navbar.tsx          # Animated navigation
    Hero.tsx            # Hero section with animations
    FeaturedProducts.tsx # Product grid
  lib/
    utils.ts            # Utility helpers
public/
  manifest.json         # PWA manifest
  robots.txt            # SEO robots
  sitemap.xml           # SEO sitemap
```

## License

MIT

---

Built with ❤️ by Milk & Honey
