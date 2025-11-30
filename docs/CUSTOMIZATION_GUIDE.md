# Customization Guide: Step-by-Step Instructions

## Overview

This guide provides step-by-step instructions for adapting this law firm website template for a different law firm. Follow these steps in order to ensure a smooth customization process.

## Pre-Customization Checklist

Before starting, gather:
- [ ] New firm name and attorney names
- [ ] New contact information (phone, email, address)
- [ ] New logo files (PNG, SVG formats)
- [ ] New color scheme choices
- [ ] Service/practice area list
- [ ] Firm description and mission
- [ ] Team member information
- [ ] New images/photos for services
- [ ] Social media links

## Step 1: Update Brand Identity

### 1.1 Replace Logo Files

**Location**: `public/` directory

**Files to replace**:
- `logo.png` - Main site logo (used in header and footer)
- `makabilogo.svg` - SVG version of logo (if using SVG)
- Favicon files (optional but recommended):
  - `favicon.ico`
  - `favicon-16x16.png`
  - `favicon-32x32.png`
  - `apple-touch-icon.png`
  - `android-chrome-192x192.png`
  - `android-chrome-512x512.png`

**Action**:
1. Create logo files in same dimensions
2. Replace files in `public/` directory
3. Keep same filenames OR update references in components

### 1.2 Update Firm Name Throughout Site

**Files to update**:
1. `src/app/layout.tsx` - Metadata titles and descriptions
2. `src/components/layout/header.tsx` - Logo alt text
3. `src/components/layout/footer.tsx` - Footer text and copyright
4. All page components - Any hardcoded firm names

**Search & Replace Pattern**:
- Find: "Makabi" or "Perham Makabi"
- Replace: [Your Firm Name]
- Use case-sensitive search in your editor

**Specific locations**:
- `src/app/layout.tsx` - Line 19, 23, 24, 25, 26, 34, 36
- Header component - Logo alt text
- Footer component - Copyright notice
- All section components with attorney names

### 1.3 Update Contact Information

**Files to update**:
1. `src/components/layout/header.tsx` - Phone number and address
2. `src/components/layout/footer.tsx` - Contact details

**Header updates** (`header.tsx`):
- Line ~77: Phone number in button
- Line ~89-90: Street address
- Line ~290: Mobile phone button

**Footer updates** (`footer.tsx`):
- Line ~122: Phone number link
- Line ~129: Email address
- Line ~136: Address and Google Maps link

**Action**:
1. Update phone number: `718-261-6870` → `[Your Phone]`
2. Update email: `info@makabilaw.com` → `[Your Email]`
3. Update address: `80-15 Lefferts Blvd, Suite 1R, Kew Gardens, NY 11415` → `[Your Address]`
4. Update Google Maps link URL

## Step 2: Update Color Scheme

### 2.1 Update Design Tokens

**File**: `src/lib/tokens.ts`

**Current values**:
```typescript
primary: "#113167"      // Deep navy
accent: "#02807E"       // Teal
```

**Action**:
1. Choose your primary color (recommend: professional blue/navy)
2. Choose your accent color (complementary color)
3. Update values in `tokens.ts`

**Example**:
```typescript
primary: "#1a4d8c"      // Your primary
accent: "#d97706"       // Your accent
```

### 2.2 Update CSS Variables

**File**: `src/app/globals.css`

**Current values** (in `:root` selector):
```css
--primary: #113167;
--accent: #02807E;
```

**Action**:
1. Update CSS variable values to match your tokens
2. Keep variable names the same
3. Update all color-related variables consistently

**Check**: Ensure both `tokens.ts` and `globals.css` match!

### 2.3 Update Component-Specific Colors

Some components have hardcoded colors that need updating:

**Files with hardcoded colors**:
- `src/components/sections/hero.tsx` - Button colors
- `src/components/ui/hover-button.tsx` - Glow colors
- `src/components/sections/practice-areas.tsx` - Button colors

**Action**:
Search for hex color codes in components and update:
- `#113167` → Your primary color
- `#02807E` → Your accent color
- `#1f3a68` → Darker shade of your primary
- Any other brand-specific colors

## Step 3: Update Typography (Optional)

### 3.1 Change Fonts

**File**: `src/app/layout.tsx`

**Current fonts**:
- Merriweather (headings)
- Inter (body)

**Action**:
1. Import new fonts from Google Fonts or local files
2. Update font variable names
3. Update CSS variables in `globals.css`

**Example**:
```typescript
const montserrat = Montserrat({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});
```

### 3.2 Update Font References

**File**: `src/app/globals.css`

Update:
```css
--font-heading: "Your Heading Font", serif;
--font-body: "Your Body Font", sans-serif;
```

## Step 4: Update Service/Practice Areas

### 4.1 Update Practice Areas Data

**File**: `src/components/sections/practice-areas.tsx`

**Current services**:
- Deportation Defense
- U.S. Citizenship
- Permanent Residency
- Business Immigration

**Action**:
1. Update `practiceAreas` array (lines ~21-50)
2. Change titles, descriptions, images
3. Update image paths in `public/` directory

**Example**:
```typescript
const practiceAreas = [
  {
    title: "Personal Injury",
    description: "Your description here...",
    image: "/card-personal-injury.jpg",
    imageAlt: "Alt text here",
  },
  // ... more services
];
```

### 4.2 Update Service Pages

**Files to update**:
- `src/app/(site)/services/page.tsx` - Services overview
- `src/app/(site)/services/[service-name]/page.tsx` - Individual service pages

**Action**:
1. Create new service pages or update existing ones
2. Update route paths if needed
3. Update service content and descriptions
4. Replace service-specific images

### 4.3 Update Navigation Menu

**File**: `src/components/layout/header.tsx`

**Location**: `servicesItems` array (lines ~35-41)

**Action**:
1. Update service menu items
2. Update href paths to match your service pages
3. Update labels to match your service names

**Footer navigation** (`footer.tsx`):
- Update practice area links (lines ~83-114)

## Step 5: Update Content and Copy

### 5.1 Homepage Content

**File**: `src/app/(site)/page.tsx`

**Sections to update**:
- Hero section text
- Stats data (years, clients, etc.)

**File**: `src/components/sections/hero.tsx`
- Headline
- Subheading
- Button text

### 5.2 About Page Content

**Files to update**:
- `src/app/(site)/about/page.tsx`
- `src/components/sections/about-us.tsx`
- `src/components/sections/about-hero.tsx`
- `src/components/sections/about-overview.tsx`
- `src/components/sections/about-why-us.tsx`

**Action**:
1. Update firm description
2. Replace team member information
3. Update attorney photos
4. Rewrite "Why Us" content

### 5.3 Contact Page Content

**File**: `src/app/(site)/contact/page.tsx`
- Update contact form labels
- Update office information

### 5.4 Testimonials

**File**: `src/components/sections/testimonials.tsx`
- Replace with your client testimonials
- Update client names and photos
- Update review text

## Step 6: Update Images and Assets

### 6.1 Replace Service Card Images

**Location**: `public/` directory

**Current images**:
- `card-deportation-defense.jpg`
- `card-us-citizenship.jpg`
- `card-permanent-residency.jpg`
- `card-business-immigration.jpg`

**Action**:
1. Create new images for your services
2. Replace files with same names OR update references in components

### 6.2 Update Background Images

**Files using background images**:
- Hero sections
- Service pages
- Contact page

**Action**:
1. Replace background images in `public/`
2. Update image paths in components
3. Ensure images match new color scheme

### 6.3 Update Team Photos

**Location**: `public/about/` or `public/`

**Action**:
1. Add attorney/team member photos
2. Update image references in `about-us.tsx`

## Step 7: Update SEO and Metadata

### 7.1 Update Root Metadata

**File**: `src/app/layout.tsx`

**Update**:
- `title.default` - Main site title
- `title.template` - Page title template
- `description` - Meta description
- `keywords` - SEO keywords
- `openGraph` - Social media sharing
- `url` - Site URL

**Action**:
1. Update all metadata fields
2. Ensure keywords match your practice areas
3. Update OpenGraph image if needed

### 7.2 Update Page-Specific Metadata

Each page can have its own metadata (if implemented).

**Action**:
- Add metadata exports to individual pages
- Update titles and descriptions per page

## Step 8: Update Footer Content

### 8.1 Footer Links

**File**: `src/components/layout/footer.tsx`

**Update**:
- Quick Links navigation
- Practice Areas links
- Contact information (already done in Step 1)
- Social media links (if added)

### 8.2 Footer Logos

**Location**: Footer component

**Current logos**:
- AILA logo
- Brandeis logo

**Action**:
1. Remove or replace organization logos
2. Add your firm's affiliations
3. Update image paths

## Step 9: Clean Up and Final Touches

### 9.1 Remove Unused Assets

**Action**:
1. Review `public/` directory
2. Remove Makabi-specific images not being used
3. Remove old backup files if desired

### 9.2 Update Package Information

**File**: `package.json`

**Optional**:
- Update `name` field
- Update `description` field

### 9.3 Update README

**File**: `README.md`

**Action**:
- Update project description
- Update getting started instructions if needed

## Step 10: Visual Differentiation Checklist

To make the site distinctly different while maintaining structure:

### Color Changes
- [ ] Primary color is different shade/family
- [ ] Accent color is complementary but different
- [ ] Background colors adjusted
- [ ] Button colors updated

### Typography Changes
- [ ] Different font pairing (optional but recommended)
- [ ] Adjusted font sizes if needed
- [ ] Different heading styles

### Layout Variations
- [ ] Section order changed (if desired)
- [ ] Spacing adjusted (tighter/looser)
- [ ] Different grid layouts

### Visual Elements
- [ ] Different imagery style
- [ ] Different patterns/backgrounds
- [ ] Different button styles
- [ ] Different card designs

## Testing Checklist

After customization:

- [ ] All pages load correctly
- [ ] Navigation links work
- [ ] Images display properly
- [ ] Contact forms function
- [ ] Mobile responsive design works
- [ ] Colors are consistent
- [ ] No broken links
- [ ] SEO metadata is correct
- [ ] All firm names updated
- [ ] All contact info updated

## Quick Reference: File Modification Priority

### Must Update (Critical)
1. Firm name in all components
2. Contact information (header, footer)
3. Logo files
4. Service/practice areas
5. SEO metadata

### Should Update (Important)
6. Color scheme
7. Homepage content
8. About page content
9. Images and assets

### Optional (Enhancement)
10. Typography
11. Animation styles
12. Additional sections

## Common Pitfalls to Avoid

1. **Forgetting to update both CSS and tokens** - Keep colors in sync
2. **Missing firm name instances** - Use global search
3. **Broken image paths** - Verify all image references
4. **Inconsistent color usage** - Use design tokens, not hardcoded colors
5. **SEO metadata unchanged** - Update for your firm's keywords

## Getting Help

If stuck during customization:
1. Refer to `PROJECT_STRUCTURE.md` to find file locations
2. Check `DESIGN_SYSTEM.md` for styling guidance
3. Review `COMPONENT_ARCHITECTURE.md` for component patterns
4. Look at existing code for examples

---

**Remember**: The goal is to maintain the excellent structure and functionality while making it visually and content-wise unique to the new firm.

