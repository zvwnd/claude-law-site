# Quick Reference Card

## 🎯 Purpose
This is an AI-optimized law firm website template. All documentation is designed for AI coding assistants (Cursor, Claude, ChatGPT) to easily understand and recreate similar sites.

## 📁 Key Files

### Main Entry Point
- **`AI_PROJECT_GUIDE.md`** - Start here! Overview and links to all docs

### Documentation Folder (`/docs`)
- `PROJECT_STRUCTURE.md` - File organization and structure
- `DESIGN_SYSTEM.md` - Colors, typography, styling
- `COMPONENT_ARCHITECTURE.md` - Component patterns and usage
- `CUSTOMIZATION_GUIDE.md` - Step-by-step adaptation instructions
- `CONTENT_STRUCTURE.md` - Page layouts and content organization

## 🔧 Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Radix UI + Framer Motion

## 📍 Important Locations

### Pages
- `src/app/(site)/page.tsx` - Homepage
- `src/app/(site)/about/page.tsx` - About page
- `src/app/(site)/contact/page.tsx` - Contact page
- `src/app/(site)/services/` - Service pages

### Components
- `src/components/layout/` - Header, Footer
- `src/components/sections/` - Page sections
- `src/components/ui/` - Reusable UI components

### Configuration
- `src/lib/tokens.ts` - Design tokens (colors, fonts)
- `src/app/globals.css` - CSS variables and global styles
- `src/app/layout.tsx` - Root layout with metadata

## 🎨 Customization Quick Steps

1. **Brand Identity**: Replace logo, firm name, contact info
2. **Colors**: Update `src/lib/tokens.ts` and `src/app/globals.css`
3. **Content**: Update text in section components
4. **Services**: Modify practice areas and service pages
5. **Images**: Replace images in `public/` directory
6. **SEO**: Update metadata in `src/app/layout.tsx`

## 🔑 Key Customization Points

| What | Where |
|------|-------|
| Firm Name | Search: "Makabi" or "Perham Makabi" |
| Colors | `src/lib/tokens.ts` + `src/app/globals.css` |
| Logo | `public/logo.png` |
| Phone | Header & Footer components |
| Services | `src/components/sections/practice-areas.tsx` |
| SEO | `src/app/layout.tsx` |

## 📖 Documentation Flow

```
AI_PROJECT_GUIDE.md (Start)
    ↓
PROJECT_STRUCTURE.md (Understand files)
    ↓
DESIGN_SYSTEM.md (Understand styling)
    ↓
COMPONENT_ARCHITECTURE.md (Understand components)
    ↓
CUSTOMIZATION_GUIDE.md (Make changes)
    ↓
CONTENT_STRUCTURE.md (Build pages)
```

## 💡 For AI Assistants

1. Read `AI_PROJECT_GUIDE.md` first
2. Use `CUSTOMIZATION_GUIDE.md` for step-by-step adaptation
3. Reference other docs as needed
4. Maintain component patterns and structure
5. Keep design system consistent

## ✅ Checklist for New Site

- [ ] Replace firm name everywhere
- [ ] Update contact information
- [ ] Replace logo files
- [ ] Update color scheme
- [ ] Modify service/practice areas
- [ ] Update homepage content
- [ ] Update about page content
- [ ] Replace images/assets
- [ ] Update SEO metadata
- [ ] Test all pages

---

**See `/docs` folder for complete documentation.**

