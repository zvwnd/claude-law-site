# AI Project Guide: Law Firm Website Template

## Overview

This is a **Next.js-based law firm website template** designed for immigration law firms, but can be adapted for any legal practice. This guide is specifically structured to help AI coding assistants (like Cursor, Claude, ChatGPT, etc.) understand the project architecture and recreate similar websites with distinguishable differences.

## Project Purpose

This template provides:
- **Modern, professional design** optimized for legal services
- **SEO-optimized structure** for local legal practice visibility
- **Responsive layout** that works on all devices
- **Modular component architecture** for easy customization
- **Reusable section components** for consistent design patterns

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Animations**: Framer Motion
- **Fonts**: Google Fonts (Merriweather + Inter)

## Key Documentation Files

1. **[PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md)** - Complete folder/file organization
2. **[DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md)** - Colors, typography, design tokens
3. **[COMPONENT_ARCHITECTURE.md](./docs/COMPONENT_ARCHITECTURE.md)** - Component patterns and usage
4. **[CUSTOMIZATION_GUIDE.md](./docs/CUSTOMIZATION_GUIDE.md)** - Step-by-step adaptation instructions
5. **[CONTENT_STRUCTURE.md](./docs/CONTENT_STRUCTURE.md)** - Page layouts and content organization

## Quick Start for AI Assistants

### Understanding the Architecture

1. **Pages** are in `src/app/(site)/` - uses Next.js route groups
2. **Sections** are reusable page sections in `src/components/sections/`
3. **UI Components** are base building blocks in `src/components/ui/`
4. **Layout Components** (Header/Footer) are in `src/components/layout/`
5. **Design Tokens** are defined in `src/lib/tokens.ts` and `src/app/globals.css`

### Creating a Similar Site

To recreate this for a different law firm:

1. **Update Brand Identity**:
   - Change colors in `src/lib/tokens.ts` and CSS variables
   - Replace logo files in `public/`
   - Update fonts if needed

2. **Customize Content**:
   - Modify text in all section components
   - Update service pages in `src/app/(site)/services/`
   - Replace images in `public/`

3. **Maintain Structure**:
   - Keep the same folder structure
   - Reuse component patterns
   - Maintain SEO metadata structure

4. **Differentiate Visually**:
   - Change color scheme completely
   - Adjust typography scale
   - Modify spacing and layout proportions
   - Use different imagery style

## Key Customization Points

### Must Change for New Firm:
- **Firm Name**: Search & replace "Makabi" / "Perham Makabi"
- **Contact Info**: Phone, address in header/footer
- **Service Areas**: Update practice areas to match firm's focus
- **Colors**: Primary (`#113167`) and Accent (`#02807E`) colors
- **Logo**: Replace all logo files
- **Metadata**: SEO titles, descriptions in `src/app/layout.tsx`

### Can Vary to Differentiate:
- Color palette (keep professional but distinct)
- Typography choices (different font pairings)
- Section order and layout
- Animation styles and timing
- Image styles and photography
- Button styles and interactions

## Important Notes for AI Tools

1. **Component Reusability**: All section components are self-contained and can be rearranged
2. **Type Safety**: All components use TypeScript for type safety
3. **Responsive Design**: All components use Tailwind responsive classes
4. **SEO Optimized**: Each page has proper metadata and semantic HTML
5. **Accessibility**: Components follow ARIA guidelines where applicable

## File Naming Conventions

- **Components**: PascalCase (e.g., `Hero.tsx`)
- **Files**: kebab-case for pages (e.g., `green-card/page.tsx`)
- **Assets**: kebab-case with descriptive names
- **Constants**: camelCase for variables, UPPER_CASE for constants

## Getting Started

1. Read `PROJECT_STRUCTURE.md` to understand the file organization
2. Review `DESIGN_SYSTEM.md` to understand the visual design system
3. Check `COMPONENT_ARCHITECTURE.md` to see how components work
4. Follow `CUSTOMIZATION_GUIDE.md` for step-by-step adaptation
5. Reference `CONTENT_STRUCTURE.md` when building new pages

---

**Note**: This project is structured to be easily understandable by AI coding assistants. All documentation uses clear, explicit instructions and examples.

