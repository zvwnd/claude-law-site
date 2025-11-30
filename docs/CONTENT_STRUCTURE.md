# Content Structure Guide

## Overview

This document explains the content organization, page layouts, and how sections are composed to create complete pages. Use this when building new pages or understanding the existing structure.

## Page Structure Pattern

All pages follow this general structure:

```
SiteLayout (Header + Footer wrapper)
├── Hero Section (page-specific hero)
├── Content Sections (varies by page)
│   ├── Overview/Introduction
│   ├── Main Content Sections
│   └── Supporting Sections
└── CTA Section (Call-to-action)
```

## Homepage (`/`)

**File**: `src/app/(site)/page.tsx`

**Sections (in order)**:
1. **Hero** (`<Hero />`)
   - Main headline
   - Value proposition
   - Primary CTA buttons
   - Full-width background

2. **Stats Strip** (`<StatsStrip />`)
   - Key metrics (years, clients, etc.)
   - Horizontal display
   - Trust-building numbers

3. **Practice Areas** (`<PracticeAreas />`)
   - Grid of service cards
   - 4 main practice areas
   - Images + descriptions
   - Links to service pages

4. **Testimonials** (`<Testimonials />`)
   - Client reviews
   - Social proof
   - Star ratings

5. **About Us** (`<AboutUs />`)
   - Attorney photo
   - Firm description
   - Team member grid
   - Company overview

6. **CTA Band** (`<CtaBand />`)
   - Final call-to-action
   - Consultation request
   - Contact information

**Content Flow**:
```
Attention → Credibility → Services → Social Proof → About → Action
```

## About Page (`/about`)

**File**: `src/app/(site)/about/page.tsx`

**Typical Sections**:
1. **About Hero** (`<AboutHero />`)
   - About-focused headline
   - Mission statement

2. **About Overview** (`<AboutOverview />`)
   - Company history
   - Values and mission
   - Philosophy

3. **About Us** (`<AboutUs />`)
   - Team information
   - Attorney profiles
   - Company culture

4. **Why Us** (`<AboutWhyUs />`)
   - Differentiators
   - Competitive advantages
   - Unique value propositions

5. **CTA Band** (`<CtaBand />`)
   - Contact CTA

**Content Focus**: Trust, credibility, team expertise

## Services Overview Page (`/services`)

**File**: `src/app/(site)/services/page.tsx`

**Typical Sections**:
1. **Services Hero** (`<ServicesHero />`)
   - Services overview headline
   - Introduction to services

2. **Services Overview** (`<ServicesOverview />`)
   - All services listed
   - Service descriptions
   - Links to individual service pages

3. **CTA Section**
   - Consultation request

**Content Focus**: Comprehensive service information

## Individual Service Pages

**Location**: `src/app/(site)/services/[service-name]/page.tsx`

**Examples**:
- `/services/citizenship`
- `/services/green-card`
- `/services/deportation-defense`
- `/services/business-immigration`

**Typical Sections**:
1. **Service Hero** (`<ServiceDetail />`)
   - Service-specific headline
   - Service introduction

2. **Service Details**
   - Detailed description
   - Process explanation
   - What's included
   - FAQ section (if implemented)

3. **CTA Section**
   - Service-specific CTA
   - Consultation request

**Content Focus**: Deep dive into specific service

## Contact Page (`/contact`)

**File**: `src/app/(site)/contact/page.tsx`

**Typical Sections**:
1. **Contact Hero** (`<ContactHero />`)
   - Contact headline
   - Introduction

2. **Contact Form**
   - Name, email, phone fields
   - Message textarea
   - Submission button

3. **Contact Information**
   - Phone number
   - Email address
   - Physical address
   - Office hours (if applicable)

4. **Map/Location** (if implemented)
   - Google Maps embed
   - Directions

**Content Focus**: Easy contact and communication

## Section Components Explained

### Hero Sections

**Purpose**: Grab attention, set page tone

**Common Elements**:
- Large headline (h1)
- Supporting text
- CTA buttons
- Full-width or contained layout

**Variants**:
- Homepage hero: Most prominent
- Page heroes: Page-specific focus
- Service heroes: Service-specific messaging

### Content Sections

**Patterns**:

**Two-Column Layout**:
- Image left, text right
- Or text left, image right
- Alternating layout

**Grid Layout**:
- Multiple items in grid
- Cards, stats, features
- Responsive columns

**Full-Width Sections**:
- Background colors/patterns
- Centered content
- Spacious padding

### CTA Sections

**Purpose**: Convert visitors to clients

**Common Elements**:
- Clear action text
- Prominent button
- Contact information
- Sense of urgency (optional)

**Placement**:
- End of pages
- Between major sections
- Sticky elements (header)

## Content Types

### Text Content

**Headings**:
- H1: Page title (one per page)
- H2: Major section headings
- H3: Subsection headings

**Body Text**:
- Paragraphs: 3-4 sentences max
- Bullet points: Lists for scannability
- Short lines: Easy reading

### Visual Content

**Images**:
- Hero images: Full-width, high quality
- Service images: Cards, thumbnails
- Team photos: Professional headshots
- Background images: Subtle, non-distracting

**Icons**:
- Lucide React icons
- Used for features, contact info
- Consistent style throughout

### Interactive Elements

**Buttons**:
- Primary: Main actions
- Secondary: Alternative actions
- Links: Navigation

**Forms**:
- Contact forms
- Consultation requests
- Newsletter signups (if applicable)

## Content Hierarchy

### Information Architecture

1. **Primary Information** (Above fold):
   - Firm name
   - Main value proposition
   - Primary CTA

2. **Secondary Information** (Mid-page):
   - Services offered
   - Credentials/stats
   - Team information

3. **Supporting Information** (Below fold):
   - Detailed descriptions
   - Testimonials
   - Additional context

### Content Flow Principles

1. **Top to Bottom**:
   - Most important first
   - Supporting details follow
   - CTA at end

2. **Left to Right**:
   - Primary content left
   - Supporting content right
   - Visual hierarchy

3. **Progressive Disclosure**:
   - Overview first
   - Details expandable
   - Deep dive on separate pages

## Section Composition Patterns

### Pattern 1: Hero + Content + CTA

```
Hero Section
  ↓
Content Section 1
  ↓
Content Section 2
  ↓
CTA Section
```

**Used in**: Homepage, About page

### Pattern 2: Hero + Details + CTA

```
Hero Section
  ↓
Detail Section 1
  ↓
Detail Section 2
  ↓
Detail Section 3
  ↓
CTA Section
```

**Used in**: Service pages

### Pattern 3: Hero + Form + Info

```
Hero Section
  ↓
Form Section
  ↓
Contact Info Section
```

**Used in**: Contact page

## Content Customization Guide

### Adding New Sections

1. **Create component** in `src/components/sections/`
2. **Follow naming**: `[section-name].tsx`
3. **Export function**: `export function SectionName() {}`
4. **Add to page**: Import and include in page layout

### Reordering Sections

Simply reorder component imports in page files:

```tsx
// Before
<Hero />
<StatsStrip />
<PracticeAreas />

// After
<Hero />
<PracticeAreas />
<StatsStrip />
```

### Removing Sections

Comment out or delete component imports from page files.

### Duplicating Sections

Some sections can appear multiple times:
- CTA sections (between major content blocks)
- Stats sections (different metrics)

## Content Best Practices

### Writing for Web

1. **Scannable**: Use headings, bullets, short paragraphs
2. **Clear**: Plain language, avoid jargon
3. **Action-Oriented**: Clear CTAs
4. **Trustworthy**: Credentials, testimonials, case results

### SEO Considerations

1. **Keywords**: Natural keyword placement
2. **Headings**: Proper H1-H6 hierarchy
3. **Alt Text**: Descriptive image alt text
4. **Meta Descriptions**: Unique per page
5. **Internal Linking**: Link between related pages

### Accessibility

1. **Semantic HTML**: Proper heading tags
2. **Alt Text**: All images described
3. **Contrast**: Text readable on backgrounds
4. **Focus States**: Keyboard navigation visible

## Content Placeholders

When customizing, look for these content placeholders:

### Text Placeholders
- "Makabi" / "Perham Makabi" → Firm name
- "718-261-6870" → Phone number
- "info@makabilaw.com" → Email
- Service names → Your services

### Image Placeholders
- `/logo.png` → Your logo
- `/card-[service].jpg` → Service images
- `/about us - [type].jpg` → About page images

### Content Placeholders
- Stats numbers → Your metrics
- Testimonials → Your reviews
- Team members → Your team

## Section Dependencies

Some sections depend on others or shared data:

### Shared Data
- Contact info: Used in Header and Footer
- Services: Used in Navigation and Practice Areas
- Stats: Can be shared across pages

### Component Dependencies
- Hero sections: Often standalone
- Content sections: May reference each other
- CTA sections: Can be repeated

## Creating New Pages

### Step 1: Create Route

Create file: `src/app/(site)/[page-name]/page.tsx`

### Step 2: Add Sections

Import and compose section components:

```tsx
import { PageHero } from "@/components/sections/page-hero";
import { ContentSection } from "@/components/sections/content-section";
import { CtaBand } from "@/components/sections/cta-band";

export default function NewPage() {
  return (
    <>
      <PageHero />
      <ContentSection />
      <CtaBand />
    </>
  );
}
```

### Step 3: Add Navigation

Update header/footer navigation if needed.

### Step 4: Add Metadata

Add SEO metadata to page component.

## Content Maintenance

### Regular Updates Needed

1. **Testimonials**: Add new client reviews
2. **Stats**: Update numbers (years, clients)
3. **Team**: Add new team members
4. **Services**: Update service descriptions
5. **Contact**: Keep contact info current

### Version Control

- Keep content in components (not CMS)
- Version control all changes
- Document major content updates

---

**Note**: This structure is designed to be flexible. Sections can be rearranged, modified, or removed based on specific needs. The key is maintaining consistency in design patterns while allowing content flexibility.

