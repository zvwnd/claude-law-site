# Documentation Index

Welcome to the Makabi Law Website Template documentation. This folder contains comprehensive guides designed to help AI coding assistants understand, customize, and recreate similar law firm websites.

## 📚 Documentation Files

### 1. [AI_PROJECT_GUIDE.md](../AI_PROJECT_GUIDE.md)
**Start here!** Main entry point that provides:
- Project overview and purpose
- Tech stack information
- Quick start guide for AI assistants
- Links to all other documentation

### 2. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
Complete file and folder organization:
- Directory tree structure
- File purposes and locations
- Import patterns
- Route structure
- Component hierarchy

### 3. [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
Visual design specifications:
- Color palette and customization
- Typography system
- Spacing and layout patterns
- Component styling guidelines
- Responsive breakpoints

### 4. [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md)
Component patterns and usage:
- Layout components (Header, Footer)
- Section components (Hero, CTA, etc.)
- UI components (Button, Card, etc.)
- Component patterns and best practices
- How to create new components

### 5. [CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md)
Step-by-step customization instructions:
- Brand identity updates
- Color scheme changes
- Content replacement
- Image and asset updates
- SEO and metadata
- Complete checklist

### 6. [CONTENT_STRUCTURE.md](./CONTENT_STRUCTURE.md)
Content organization and page layouts:
- Page structure patterns
- Section composition
- Content flow principles
- How to create new pages
- Content best practices

## 🚀 Quick Start for AI Assistants

1. **Read** `AI_PROJECT_GUIDE.md` for overall understanding
2. **Review** `PROJECT_STRUCTURE.md` to understand file organization
3. **Study** `DESIGN_SYSTEM.md` to understand visual design
4. **Reference** `COMPONENT_ARCHITECTURE.md` when working with components
5. **Follow** `CUSTOMIZATION_GUIDE.md` when adapting for new firm
6. **Check** `CONTENT_STRUCTURE.md` when building new pages

## 🎯 Use Cases

### Creating a Similar Website

1. Start with `CUSTOMIZATION_GUIDE.md`
2. Reference `DESIGN_SYSTEM.md` for styling
3. Use `COMPONENT_ARCHITECTURE.md` to understand components
4. Follow `CONTENT_STRUCTURE.md` for page layouts

### Understanding the Codebase

1. Read `PROJECT_STRUCTURE.md` for organization
2. Review `COMPONENT_ARCHITECTURE.md` for component patterns
3. Check `DESIGN_SYSTEM.md` for styling approach

### Modifying Existing Pages

1. Check `CONTENT_STRUCTURE.md` for page layouts
2. Reference `COMPONENT_ARCHITECTURE.md` for component usage
3. See `DESIGN_SYSTEM.md` for styling guidelines

### Adding New Features

1. Review `COMPONENT_ARCHITECTURE.md` for patterns
2. Check `PROJECT_STRUCTURE.md` for file locations
3. Follow existing component patterns

## 📋 Documentation Conventions

### File References
- All file paths use forward slashes (`/`)
- Absolute paths start from project root
- Component imports use `@/` alias (maps to `src/`)

### Code Examples
- TypeScript/TSX for components
- CSS/Tailwind for styling
- Real examples from actual codebase

### Terminology
- **Component**: React component (functional component)
- **Section**: Large page section component
- **UI Component**: Small reusable component
- **Layout**: Structural component (Header, Footer)
- **Page**: Next.js page route

## 🔍 Finding Information

### Looking for...
- **File locations** → `PROJECT_STRUCTURE.md`
- **Color/styling** → `DESIGN_SYSTEM.md`
- **Component usage** → `COMPONENT_ARCHITECTURE.md`
- **Customization steps** → `CUSTOMIZATION_GUIDE.md`
- **Page layouts** → `CONTENT_STRUCTURE.md`
- **Overall overview** → `AI_PROJECT_GUIDE.md`

## 💡 Key Concepts

### Component Hierarchy
```
RootLayout
└── SiteLayout (Header + Footer)
    └── Page Content (Sections)
```

### Design Tokens
Centralized in `src/lib/tokens.ts` and `src/app/globals.css`

### Component Organization
- **Layout**: `src/components/layout/`
- **Sections**: `src/components/sections/`
- **UI**: `src/components/ui/`

### Page Structure
All pages in `src/app/(site)/` using Next.js App Router

## 📝 Notes for AI Tools

This documentation is specifically structured for AI coding assistants:

1. **Explicit Instructions**: Step-by-step guides
2. **Code Examples**: Real code from the project
3. **Clear Structure**: Logical organization
4. **Cross-References**: Links between documents
5. **Search-Friendly**: Easy to find specific information

## 🛠️ Project Details

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Library**: Radix UI primitives
- **Animations**: Framer Motion
- **Fonts**: Google Fonts (Merriweather + Inter)

## ✅ Documentation Completeness

All major aspects of the project are documented:

- ✅ Project structure and organization
- ✅ Design system and styling
- ✅ Component architecture
- ✅ Customization process
- ✅ Content structure
- ✅ File locations and purposes
- ✅ Best practices and patterns

## 🔄 Keeping Documentation Updated

When making significant changes to the project:

1. Update relevant documentation files
2. Keep examples current
3. Maintain cross-references
4. Update file paths if structure changes

---

**Last Updated**: December 2024  
**Project**: Makabi Law Website Template  
**Purpose**: AI-friendly documentation for recreating similar law firm websites

