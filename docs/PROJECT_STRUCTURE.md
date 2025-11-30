# Project Structure Documentation

## Overview

This document maps out the complete file and folder structure of the law firm website template. Use this as a reference when recreating or customizing the site.

## Root Directory

```
makabi-law-backup-dec/
├── AI_PROJECT_GUIDE.md          # Main entry point for AI assistants
├── README.md                     # Standard Next.js README
├── package.json                  # Dependencies and scripts
├── package-lock.json            # Locked dependency versions
├── next.config.ts               # Next.js configuration
├── next-env.d.ts                # Next.js TypeScript definitions
├── eslint.config.mjs            # ESLint configuration
├── postcss.config.mjs           # PostCSS configuration
├── components.json              # shadcn/ui component configuration
├── tsconfig.json                # TypeScript configuration
├── docs/                        # AI documentation (this folder)
├── public/                      # Static assets
├── src/                         # Source code
├── backups/                     # Backup files (can be ignored)
└── node_modules/                # Dependencies (generated)
```

## Source Code Structure (`src/`)

```
src/
├── app/                         # Next.js App Router
│   ├── layout.tsx              # Root layout with metadata & fonts
│   ├── globals.css             # Global styles & CSS variables
│   ├── favicon.ico             # Site favicon
│   └── (site)/                 # Route group for main site pages
│       ├── layout.tsx          # Site layout (Header + Footer wrapper)
│       ├── page.tsx            # Homepage
│       ├── about/
│       │   └── page.tsx        # About Us page
│       ├── contact/
│       │   └── page.tsx        # Contact page
│       └── services/
│           ├── page.tsx        # Services overview page
│           ├── citizenship/
│           │   └── page.tsx    # U.S. Citizenship service page
│           ├── green-card/
│           │   └── page.tsx    # Green Card service page
│           ├── deportation-defense/
│           │   └── page.tsx    # Deportation Defense service page
│           └── business-immigration/
│               └── page.tsx    # Business Immigration service page
│
├── components/                  # React components
│   ├── layout/                 # Layout components
│   │   ├── header.tsx         # Site header/navigation
│   │   └── footer.tsx         # Site footer
│   ├── sections/              # Page section components
│   │   ├── hero.tsx           # Homepage hero section
│   │   ├── stats-strip.tsx    # Statistics banner
│   │   ├── practice-areas.tsx # Practice areas grid
│   │   ├── testimonials.tsx   # Client testimonials
│   │   ├── about-us.tsx       # About section
│   │   ├── cta-band.tsx       # Call-to-action banner
│   │   ├── about-hero.tsx     # About page hero
│   │   ├── about-overview.tsx # About page overview
│   │   ├── about-why-us.tsx   # About page "Why Us" section
│   │   ├── services-hero.tsx  # Services page hero
│   │   ├── services-overview.tsx # Services overview
│   │   ├── service-detail.tsx # Individual service detail page
│   │   └── contact-hero.tsx   # Contact page hero
│   └── ui/                    # Reusable UI components
│       ├── button.tsx         # Button component
│       ├── card.tsx           # Card component
│       ├── input.tsx          # Input field component
│       ├── textarea.tsx       # Textarea component
│       ├── dropdown-menu.tsx  # Dropdown menu component
│       ├── tabs.tsx           # Tabs component
│       ├── hover-button.tsx   # Animated hover button
│       ├── animated-grid-pattern.tsx # Background pattern
│       └── testimonials-columns-1.tsx # Testimonials layout
│
└── lib/                        # Utility functions & constants
    ├── tokens.ts              # Design tokens (colors, typography)
    └── utils.ts               # Utility functions (cn helper, etc.)
```

## Public Assets (`public/`)

```
public/
├── logo.png                    # Main site logo
├── makabilogo.svg             # Logo SVG version
├── favicon.ico                # Favicon
├── favicon-16x16.png          # 16x16 favicon
├── favicon-32x32.png          # 32x32 favicon
├── apple-touch-icon.png       # iOS home screen icon
├── android-chrome-192x192.png # Android icon (192px)
├── android-chrome-512x512.png # Android icon (512px)
├── site.webmanifest           # Web app manifest
├── phone-icon.png             # Phone icon for header
├── green-phone-icon.png       # Green phone icon variant
├── google-review-icon.png     # Google reviews icon
├── united-states.png          # US flag icon (language selector)
├── spain.png                  # Spain flag icon (language selector)
├── aila-footer-logo.png       # AILA organization logo
├── brandeis-footer-logo.png   # Brandeis logo
├── [various background images] # Service page images, hero images
└── about/                     # About page specific images
    ├── main-placeholder.svg
    ├── main-placeholder-2.svg
    ├── thumb-1.svg
    ├── thumb-2.svg
    └── thumb-3.svg
```

## Key Configuration Files

### `package.json`
- **Dependencies**: Next.js, React, TypeScript, Tailwind CSS, Radix UI, Framer Motion
- **Scripts**: `dev`, `build`, `start`, `lint`

### `next.config.ts`
- Next.js configuration (image optimization, etc.)

### `tsconfig.json`
- TypeScript compiler options
- Path aliases (`@/` maps to `src/`)

### `src/app/layout.tsx`
- Root layout component
- Metadata (SEO, OpenGraph, icons)
- Font loading (Merriweather, Inter)
- Global structure

### `src/lib/tokens.ts`
- Design system tokens
- Colors (primary, accent, etc.)
- Typography settings

### `src/app/globals.css`
- CSS custom properties (CSS variables)
- Global styles
- Tailwind CSS imports
- Custom utility classes

## Route Structure

The site uses Next.js App Router with a route group `(site)`:

- `/` - Homepage
- `/about` - About Us page
- `/contact` - Contact page
- `/services` - Services overview
- `/services/citizenship` - U.S. Citizenship
- `/services/green-card` - Permanent Residency
- `/services/deportation-defense` - Deportation Defense
- `/services/business-immigration` - Business Immigration

## Component Hierarchy

```
RootLayout (app/layout.tsx)
└── SiteLayout (app/(site)/layout.tsx)
    ├── Header (components/layout/header.tsx)
    ├── Page Content (varies by route)
    │   ├── Hero sections
    │   ├── Content sections
    │   └── CTA sections
    └── Footer (components/layout/footer.tsx)
```

## Data Flow

1. **Static Content**: Text content is embedded directly in components
2. **Images**: Served from `public/` directory, referenced by path
3. **Styling**: Tailwind CSS classes with CSS variables for theming
4. **State**: Minimal client-side state (menu toggle, language selection)

## Import Patterns

- **Absolute imports**: Use `@/` prefix (e.g., `@/components/ui/button`)
- **Relative imports**: Used for same-directory imports
- **Next.js imports**: Use `next/image`, `next/link`, `next/navigation`

## Notes for AI Tools

1. **Route Groups**: The `(site)` folder is a route group (doesn't affect URL)
2. **Component Organization**: Sections are page-specific; UI components are reusable
3. **Image Optimization**: All images use Next.js `Image` component
4. **Type Safety**: All components are TypeScript with proper typing
5. **Client Components**: Marked with `"use client"` when using hooks/animations

