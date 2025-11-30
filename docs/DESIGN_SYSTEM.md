# Design System Documentation

## Overview

This document describes the complete design system used in the law firm website template, including colors, typography, spacing, and visual patterns.

## Color Palette

### Primary Colors

The color system is defined in two places:
1. **Design Tokens** (`src/lib/tokens.ts`) - JavaScript/TypeScript constants
2. **CSS Variables** (`src/app/globals.css`) - CSS custom properties

### Current Color Scheme (Makabi Law)

```typescript
// Primary Colors
primary: "#113167"        // Deep navy blue - main brand color
primaryFg: "#FFFFFF"      // White text on primary

// Accent Colors
accent: "#02807E"         // Teal/turquoise - secondary brand color
accentFg: "#FFFFFF"       // White text on accent

// Neutral Colors
background: "#FFFFFF"     // White background
foreground: "#1B1B1B"     // Almost black text
muted: "#F5F6F7"          // Light gray backgrounds
border: "#E5E7EB"         // Light gray borders
```

### CSS Variable Mapping

```css
:root {
  --primary: #113167;
  --primary-foreground: #FFFFFF;
  --accent: #02807E;
  --accent-foreground: #FFFFFF;
  --background: #FFFFFF;
  --foreground: #1B1B1B;
  --muted: #F5F6F7;
  --border: #E5E7EB;
}
```

### How to Change Colors for New Firm

**Option 1: Update Design Tokens**
Edit `src/lib/tokens.ts`:
```typescript
export const tokens = {
  colors: {
    primary: "#YOUR_PRIMARY_COLOR",
    accent: "#YOUR_ACCENT_COLOR",
    // ... etc
  }
}
```

**Option 2: Update CSS Variables**
Edit `src/app/globals.css` - modify the `:root` selector values.

**Best Practice**: Update both locations for consistency.

### Color Usage Guidelines

- **Primary**: Headers, navigation, primary buttons, key UI elements
- **Accent**: Secondary buttons, links, highlights, call-to-action elements
- **Muted**: Card backgrounds, subtle sections, disabled states
- **Border**: Dividers, input borders, card borders

## Typography

### Font Families

Two font families are used throughout the site:

1. **Heading Font**: Merriweather (serif)
   - Used for: All headings (h1-h6)
   - Weights: 300 (Light), 400 (Regular), 700 (Bold), 900 (Black)
   - Creates: Traditional, trustworthy, professional feel

2. **Body Font**: Inter (sans-serif)
   - Used for: Body text, buttons, navigation, UI elements
   - Weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)
   - Creates: Modern, readable, clean feel

### Font Loading

Fonts are loaded via Next.js `next/font/google` in `src/app/layout.tsx`:

```typescript
const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});
```

### Typography Scale

Headings use Merriweather, body uses Inter. Sizes are defined with Tailwind classes:

- **h1**: `text-4xl md:text-5xl lg:text-6xl` (32px-60px)
- **h2**: `text-3xl md:text-4xl lg:text-5xl` (30px-48px)
- **h3**: `text-2xl md:text-3xl` (24px-30px)
- **h4**: `text-xl md:text-2xl` (20px-24px)
- **Body**: `text-base` (16px) or `text-lg` (18px)
- **Small**: `text-sm` (14px) or `text-xs` (12px)

### How to Change Fonts

1. **Update font imports** in `src/app/layout.tsx`
2. **Update CSS variables** in `src/app/globals.css`:
   ```css
   --font-heading: "Your Heading Font", serif;
   --font-body: "Your Body Font", sans-serif;
   ```
3. **Update design tokens** in `src/lib/tokens.ts` (optional, for reference)

### Recommended Font Pairings for Law Firms

- **Traditional**: Playfair Display + Lato
- **Modern**: Montserrat + Open Sans
- **Elegant**: Crimson Text + Source Sans Pro
- **Bold**: Poppins + Roboto

## Spacing System

Uses Tailwind CSS spacing scale:

- **Tight**: `gap-2`, `p-2` (8px)
- **Normal**: `gap-4`, `p-4` (16px)
- **Comfortable**: `gap-6`, `p-6` (24px)
- **Spacious**: `gap-8`, `p-8` (32px)
- **Large**: `gap-12`, `p-12` (48px)
- **Extra Large**: `gap-16`, `p-16` (64px)
- **Hero Sections**: `py-20 lg:py-32` (80px-128px vertical)

## Component Styling Patterns

### Buttons

**Primary Button**:
- Background: Primary color
- Text: White
- Hover: Darker shade of primary
- Shadow: Medium elevation

**Secondary Button**:
- Background: White/transparent
- Text: Primary color
- Border: Primary color
- Hover: Primary background with white text

### Cards

- Background: White or muted
- Border: Light border
- Shadow: Subtle elevation
- Rounded corners: `rounded-lg` (8px)

### Sections

- Vertical padding: `py-20 lg:py-32`
- Max width container: `max-w-[1800px]` or `container mx-auto`
- Horizontal padding: `px-4 sm:px-6 lg:px-8`

## Visual Effects

### Animations

Uses Framer Motion for page transitions and element animations:

- **Fade In**: `opacity: 0` → `opacity: 1`
- **Slide Up**: `y: 20` → `y: 0`
- **Stagger**: Children animate with delay
- **Viewport Trigger**: Animations trigger on scroll into view

### Background Patterns

1. **Animated Grid Pattern**: Subtle animated grid background
2. **Skyline Effect**: Animated building silhouettes (in hero sections)
3. **Gradient Overlays**: Used on images for text readability

### Shadows

- **Subtle**: `shadow-sm` or `shadow-[0_1px_10px_rgba(0,0,0,0.12)]`
- **Medium**: `shadow-md` or `shadow-[0_6px_20px_rgba(0,0,0,0.08)]`
- **Elevated**: `shadow-lg` or `shadow-[0_16px_32px_rgba(0,0,0,0.35)]`

## Responsive Breakpoints

Uses Tailwind's default breakpoints:

- **Mobile**: Default (< 640px)
- **sm**: 640px+
- **md**: 768px+
- **lg**: 1024px+
- **xl**: 1280px+
- **2xl**: 1536px+

## Accessibility

- **Color Contrast**: All text meets WCAG AA standards
- **Focus States**: Visible focus indicators on interactive elements
- **Semantic HTML**: Proper heading hierarchy, landmarks
- **Alt Text**: All images have descriptive alt text
- **ARIA Labels**: Used where appropriate for screen readers

## Customization Guidelines for AI Tools

When recreating this site for a different law firm:

1. **Choose a Distinct Color Palette**:
   - Keep primary in blue/navy range for trust
   - Use a complementary accent color
   - Ensure sufficient contrast

2. **Select Appropriate Fonts**:
   - Maintain serif for headings (traditional feel)
   - Keep sans-serif for body (readability)
   - Or go modern with both sans-serif

3. **Adjust Visual Weight**:
   - Lighter colors = more modern
   - Darker colors = more traditional
   - Increase spacing = more premium feel

4. **Modify Animation Timing**:
   - Faster = more energetic
   - Slower = more professional

## Design Tokens Reference

All design tokens are centralized in `src/lib/tokens.ts`. This makes it easy to:

1. Change the entire color scheme from one file
2. Reference tokens in TypeScript/JavaScript
3. Maintain consistency across components

Example usage:
```typescript
import { tokens } from "@/lib/tokens";

const primaryColor = tokens.colors.primary;
```

