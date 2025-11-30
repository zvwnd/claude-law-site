# Component Architecture Guide

## Overview

This document explains the component structure, patterns, and how to use/reuse components when creating similar law firm websites.

## Component Categories

### 1. Layout Components
Located in `src/components/layout/`

These wrap pages and provide consistent site structure.

#### `header.tsx`
- **Purpose**: Site navigation and branding
- **Features**: 
  - Sticky header with scroll effects
  - Logo placement
  - Navigation menu (desktop + mobile)
  - Services dropdown
  - Language selector (EN/ES)
  - Phone number CTA
  - Address display
- **Customization Points**:
  - Logo image path
  - Phone number
  - Address
  - Navigation links
  - Language options
- **Reusability**: High - can adapt for any law firm

#### `footer.tsx`
- **Purpose**: Site footer with contact info and links
- **Features**:
  - Contact information
  - Social media links
  - Organization logos (AILA, etc.)
  - Copyright notice
  - Navigation links
- **Customization Points**:
  - Contact details
  - Social media links
  - Organization affiliations
  - Footer navigation
- **Reusability**: High - standard footer structure

### 2. Section Components
Located in `src/components/sections/`

These are modular page sections that can be composed into different page layouts.

#### Homepage Sections

**`hero.tsx`**
- **Purpose**: Main homepage hero section
- **Features**: 
  - Large headline
  - Subheading
  - CTA buttons
  - Framer Motion animations
- **Props**: None (content is embedded)
- **Usage**: Place at top of homepage
- **Customization**: Headline, text, button labels, colors

**`stats-strip.tsx`**
- **Purpose**: Display key statistics/metrics
- **Features**:
  - Horizontal stat cards
  - Large numbers + labels
  - Responsive grid
- **Props**: `items: Array<{value: string, label: string}>`
- **Usage**: Shows firm achievements (years, clients, etc.)
- **Example**:
  ```tsx
  <StatsStrip items={[
    { value: "25+", label: "Years of Experience" },
    { value: "20,000+", label: "Clients Served" }
  ]} />
  ```

**`practice-areas.tsx`**
- **Purpose**: Grid of practice area/service cards
- **Features**:
  - Service cards with images
  - Hover effects
  - Links to service pages
  - Responsive grid layout
- **Props**: Service data array (or embedded)
- **Usage**: Showcase firm's main practice areas
- **Customization**: Service names, images, descriptions, links

**`testimonials.tsx`**
- **Purpose**: Display client testimonials
- **Features**:
  - Multiple testimonial cards
  - Client names and photos
  - Star ratings
  - Responsive layout
- **Props**: Testimonial data array
- **Usage**: Build trust with client reviews
- **Customization**: Testimonial content, client info, styling

**`about-us.tsx`**
- **Purpose**: About section with attorney info
- **Features**:
  - Attorney photo
  - Team member grid
  - Company description
  - Animated background pattern
- **Props**: None (content embedded)
- **Usage**: Show firm's team and history
- **Customization**: Team members, photos, text

**`cta-band.tsx`**
- **Purpose**: Call-to-action banner section
- **Features**:
  - Prominent CTA button
  - Background styling
  - Responsive text
- **Props**: Button text, link, styling
- **Usage**: Convert visitors to consultations
- **Customization**: CTA text, link destination, colors

#### About Page Sections

**`about-hero.tsx`**
- Hero section specific to About page
- Similar to homepage hero but About-focused

**`about-overview.tsx`**
- Overview text about the firm
- Company history and values

**`about-why-us.tsx`**
- "Why choose us" section
- Key differentiators

#### Service Page Sections

**`services-hero.tsx`**
- Hero section for services overview page

**`services-overview.tsx`**
- Overview of all services

**`service-detail.tsx`**
- Detailed service page template
- Used for individual service pages
- Includes service description, process, FAQ

#### Contact Page Sections

**`contact-hero.tsx`**
- Contact page hero section

### 3. UI Components
Located in `src/components/ui/`

Base building blocks built on Radix UI primitives and custom styling.

**`button.tsx`**
- Standard button component
- Variants: default, outline, ghost, etc.
- Sizes: sm, md, lg
- Uses Radix UI Slot for composition

**`card.tsx`**
- Card container component
- Header, content, footer slots
- Standard styling

**`input.tsx` / `textarea.tsx`**
- Form input components
- Consistent styling
- Accessibility built-in

**`dropdown-menu.tsx`**
- Dropdown menu component (Radix UI)
- Used in header for services menu

**`tabs.tsx`**
- Tab navigation component
- Used for organizing content

**`hover-button.tsx`**
- Custom animated button
- Glow effects
- Customizable colors

**`animated-grid-pattern.tsx`**
- Background pattern component
- Animated grid effect
- Configurable colors and opacity

**`testimonials-columns-1.tsx`**
- Testimonial layout component
- Multi-column responsive layout

## Component Patterns

### Composition Pattern

Components are composed together in pages:

```tsx
// src/app/(site)/page.tsx
export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip items={statsData} />
      <PracticeAreas />
      <Testimonials />
      <AboutUs />
      <CtaBand />
    </>
  );
}
```

### Props Pattern

Some sections accept props for flexibility:

```tsx
<StatsStrip items={[
  { value: "25+", label: "Years" },
  { value: "20,000+", label: "Clients" }
]} />
```

### Client Component Pattern

Components using hooks or animations are marked:

```tsx
"use client";

import { useState } from "react";
// ... component code
```

### Animation Pattern

Uses Framer Motion for animations:

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Image Pattern

All images use Next.js Image component:

```tsx
import Image from "next/image";

<Image
  src="/logo.png"
  alt="Description"
  width={450}
  height={140}
  priority  // For above-fold images
/>
```

## Component Reusability Guide

### High Reusability
These components work for any law firm with minimal changes:

- Layout components (Header, Footer)
- UI components (Button, Card, Input, etc.)
- Section structure (Hero, CTA, Stats)

### Medium Reusability
These need content updates but structure is reusable:

- Practice Areas (update service names/images)
- Testimonials (update content)
- About sections (update team info)

### Low Reusability
These are very specific to current firm:

- Content text (all sections)
- Images and assets
- Firm-specific information

## Creating New Sections

When creating a new section component:

1. **Create file** in `src/components/sections/`
2. **Follow naming**: `component-name.tsx` (kebab-case)
3. **Export function**: `export function ComponentName() {}`
4. **Use TypeScript**: Properly type all props
5. **Add "use client"**: If using hooks or animations
6. **Use Tailwind**: For all styling
7. **Make responsive**: Use Tailwind responsive classes
8. **Add animations**: Use Framer Motion if needed

Example template:

```tsx
"use client";

import { motion } from "framer-motion";

export function NewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Content */}
      </div>
    </section>
  );
}
```

## Component Dependencies

### External Libraries

- **Next.js**: `next/image`, `next/link`, `next/navigation`
- **React**: `useState`, `useEffect`, `usePathname`
- **Framer Motion**: `motion`, animations
- **Radix UI**: Dropdown menus, tabs, etc.
- **Lucide React**: Icons

### Internal Dependencies

- **Design Tokens**: `@/lib/tokens`
- **Utils**: `@/lib/utils` (cn helper function)
- **UI Components**: Import from `@/components/ui/`

## Best Practices

1. **Type Safety**: Always use TypeScript types
2. **Accessibility**: Use semantic HTML and ARIA attributes
3. **Performance**: Use Next.js Image, lazy load when appropriate
4. **Responsive**: Mobile-first approach with Tailwind
5. **Consistency**: Follow existing patterns and naming
6. **Modularity**: Keep components focused and single-purpose
7. **Reusability**: Extract common patterns into reusable components

## Customization for AI Tools

When recreating for a different law firm:

1. **Keep Structure**: Maintain component organization
2. **Update Content**: Replace all text and images
3. **Adjust Styling**: Change colors, fonts, spacing
4. **Modify Layout**: Rearrange sections, change grid layouts
5. **Add/Remove**: Include/exclude sections as needed
6. **Maintain Patterns**: Keep component patterns consistent

### Key Files to Modify:

- All files in `src/components/sections/` - Update content
- `src/components/layout/header.tsx` - Update navigation, logo
- `src/components/layout/footer.tsx` - Update contact info
- `src/components/ui/` - Usually no changes needed

### Files to Keep As-Is:

- `src/components/ui/` - Reusable UI primitives
- Component structure and patterns
- Animation patterns
- Responsive breakpoints

