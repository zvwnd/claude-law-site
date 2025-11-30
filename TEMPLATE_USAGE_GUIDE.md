# Immigration Law Firm Website Template - Usage Guide

## Overview

This repository is now a **reusable template** for immigration law firm websites. All firm-specific content and styling is centralized in configuration files, making it easy to customize for different law firms.

## Quick Start

To use this template for a new law firm:

1. **Update Firm Configuration**: Edit `/src/config/firm.ts` with the new firm's information
2. **Customize Colors** (Optional): Edit `/src/config/palette.ts` to change the color scheme
3. **Replace Assets**: Update logos and images in `/public/`
4. **Build and Deploy**: Run `npm run build` and deploy

---

## Configuration Structure

All configuration is located in `/src/config/`:

```
/src/config/
  ├── firm.ts          # All firm-specific content
  ├── palette.ts       # Color palette
  ├── theme.ts         # Design tokens (borders, shadows, spacing)
  └── index.ts         # Central export
```

---

## Step 1: Update Firm Information

Edit `/src/config/firm.ts` and replace all `TODO:` placeholders:

### Basic Information
```typescript
{
  name: "Your Firm Name",               // Replace TODO
  legalName: "Your Firm Name LLC",      // Replace TODO
  tagline: "Your positioning statement",  // Replace TODO
  description: "Brief firm description",  // Replace TODO
  founded: "2020",                      // Replace TODO (optional)
}
```

### Contact Information
```typescript
{
  phone: "+15551234567",                // Replace TODO
  phoneFormatted: "(555) 123-4567",     // Replace TODO
  email: "contact@example.com",         // Replace TODO
  address: {
    street: "123 Main Street",          // Replace TODO
    suite: "Suite 100",                 // Replace TODO
    city: "City Name",                  // Replace TODO
    state: "ST",                        // Replace TODO
    zip: "12345",                       // Replace TODO
    full: "123 Main St, Suite 100...",  // Replace TODO
    mapUrl: "https://maps.google.com/?q=...",  // Replace TODO
  }
}
```

### Hero Section
```typescript
{
  hero: {
    headline: "Your main headline",           // Replace TODO
    subheadline: "Supporting paragraph",      // Replace TODO
    ctaPrimary: "Schedule a Consultation",
    ctaSecondary: "Explore Our Services",
  }
}
```

### Practice Areas
Update the practice areas array with your firm's services:

```typescript
{
  practiceAreas: [
    {
      slug: "family-immigration",              // URL slug
      name: "Family Immigration",              // Replace TODO
      shortDescription: "Brief description",   // Replace TODO
      image: "/card-family-immigration.jpg",   // Update image path
      imageAlt: "Alt text for image",          // Replace TODO
    },
    // Add/remove practice areas as needed
  ]
}
```

### Team Members
```typescript
{
  team: [
    {
      name: "Team Member Name",        // Replace TODO
      role: "Paralegal",               // Replace TODO
      image: "/team/person1.jpg",      // Update image path
    },
    // Add/remove team members as needed
  ]
}
```

### About Section
```typescript
{
  about: {
    title: "About Our Firm",
    leadAttorney: {
      name: "Attorney Name",                    // Replace TODO
      bio: "Attorney biography...",             // Replace TODO
      image: "/attorney-photo.jpg",             // Update image
    },
    firmStory: [
      "Paragraph 1 about founding...",          // Replace TODO
      "Paragraph 2 about approach...",          // Replace TODO
      "Paragraph 3 about service...",           // Replace TODO
      "Paragraph 4 about future...",            // Replace TODO
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description: "What sets you apart...",    // Replace TODO
      highlights: [
        {
          title: "Extensive Experience",        // Replace TODO
          description: "Description...",        // Replace TODO
        },
        // 3 highlights recommended
      ],
    },
  }
}
```

### Statistics
```typescript
{
  stats: [
    { value: "15+", label: "Years of Experience" },    // Replace TODO
    { value: "5,000+", label: "Clients Served" },      // Replace TODO
    { value: "1,000+", label: "Families Reunited" },   // Replace TODO
  ]
}
```

### Testimonials
```typescript
{
  testimonials: [
    {
      name: "Client Name",                   // Replace TODO
      text: "Testimonial quote...",          // Replace TODO
      role: "Former Client",
      image: "/testimonials/client1.jpg",    // Update image
    },
    // Add 5-10 testimonials
  ],
  reviews: {
    rating: 4.5,                             // Replace TODO
    count: 50,                               // Replace TODO
    source: "Google Reviews",
  }
}
```

### Office Hours
```typescript
{
  officeHours: [
    { day: "Monday", hours: "9:00 AM – 5:00 PM", isOpen: true },
    { day: "Tuesday", hours: "9:00 AM – 5:00 PM", isOpen: true },
    // Update as needed
  ]
}
```

### SEO Metadata
```typescript
{
  seo: {
    defaultTitle: "Firm Name | Immigration Attorneys in City, State",
    titleTemplate: "%s | Firm Name",
    defaultDescription: "Your meta description...",
    keywords: [
      "immigration lawyer",
      "city immigration attorney",
      // Add relevant keywords
    ],
    siteUrl: "https://www.yourfirmsite.com",
    siteName: "Your Firm Name",
  }
}
```

### Associations (Optional)
```typescript
{
  associations: [
    {
      name: "AILA",
      logo: "/aila-logo.png",
      url: "https://www.aila.org",
    },
    // Add professional associations
  ]
}
```

---

## Step 2: Customize Color Palette (Optional)

Edit `/src/config/palette.ts` to change colors:

### Current Palette (Warm Professional)
```typescript
{
  primary: "#0B2447",         // Deep navy
  secondary: "#C48A5A",       // Warm bronze
  accent: "#E1C16E",          // Soft gold
  background: "#F7F5F1",      // Warm off-white
  muted: "#EAE6E0",           // Warm gray
}
```

### To Create a Different Look:
- **Professional Blue**: Use cooler blues and silvers
- **Earthy Tones**: Use greens and browns
- **Modern Minimalist**: Use grays and blacks with bright accent
- **Traditional Legal**: Use deep burgundy and gold

Simply update the hex values in `palette.ts`.

---

## Step 3: Replace Assets

### Required Assets in `/public/`:

1. **Logo**: `/logo.png`
   - Recommended size: 450x140px (or maintain aspect ratio)
   - Transparent background recommended

2. **Practice Area Cards**:
   - `/card-family-immigration.jpg`
   - `/card-employment-visas.jpg`
   - `/card-citizenship.jpg`
   - `/card-removal-defense.jpg`
   - Recommended size: 800x600px

3. **Team Photos**:
   - Use placeholder images or real photos
   - Recommended size: 400x600px

4. **About Page Images**:
   - Office photos
   - Team photos
   - Community outreach photos

5. **Favicons** (Optional):
   - `/favicon.ico`
   - `/apple-touch-icon.png`
   - `/android-chrome-192x192.png`
   - `/android-chrome-512x512.png`

---

## Step 4: Build and Deploy

### Build for Production
```bash
npm run build
```

### Test Locally
```bash
npm run dev
```

Visit `http://localhost:3000` to preview

### Deploy
Deploy to your preferred platform:
- Vercel
- Netlify
- AWS Amplify
- Custom server

---

## Design Customization

### Changing Typography
Edit `/src/config/theme.ts`:

```typescript
typography: {
  fontHeading: '"Your Heading Font", serif',
  fontBody: '"Your Body Font", sans-serif',
}
```

Update Google Fonts import in `/src/app/layout.tsx`

### Adjusting Spacing
Edit `/src/config/theme.ts`:

```typescript
spacing: {
  section: "5rem",         // Space between sections
  sectionMobile: "3rem",   // Mobile spacing
}
```

### Border Radius
```typescript
borderRadius: {
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.5rem",
}
```

---

## Advanced Customization

### Adding New Practice Areas
1. Add to `practiceAreas` array in `firm.ts`
2. Add corresponding image to `/public/`
3. Create detail page (optional): `/src/app/(site)/services/[slug]/page.tsx`

### Removing Sections
To remove a section from a page:
1. Open the page file (e.g., `/src/app/(site)/page.tsx`)
2. Remove the component import and usage

Example - Remove testimonials from home:
```typescript
// Remove this line:
import { Testimonials } from "@/components/sections/testimonials";

// And remove from JSX:
<Testimonials />
```

### Customizing Components
All components are in `/src/components/`:
- `/components/layout/` - Header, footer
- `/components/sections/` - Page sections
- `/components/ui/` - Reusable UI elements

---

## Checklist for New Firm

- [ ] Update all `TODO:` values in `/src/config/firm.ts`
- [ ] Customize color palette in `/src/config/palette.ts` (optional)
- [ ] Replace logo (`/public/logo.png`)
- [ ] Add practice area images
- [ ] Add team member photos
- [ ] Update testimonials with real reviews
- [ ] Add office photos for About page
- [ ] Update office hours
- [ ] Test contact form functionality
- [ ] Verify Google Maps embed shows correct location
- [ ] Update favicons
- [ ] Test build: `npm run build`
- [ ] Deploy to production

---

## Frequently Asked Questions

### Q: How do I change the number of practice areas displayed?
A: Edit the `practiceAreas` array in `/src/config/firm.ts`. The site automatically adjusts to display any number of practice areas.

### Q: Can I use this for a different type of law firm?
A: Yes! Update the practice areas and content accordingly. The structure works for any professional services firm.

### Q: How do I add a blog?
A: Create a new directory `/src/app/(site)/blog/` and add blog components. Follow the existing page structure.

### Q: Where is the contact form functionality?
A: The contact form UI is in `/src/components/sections/cta-band.tsx`. You'll need to add form handling (e.g., with a service like Formspree, EmailJS, or a custom API route).

### Q: Can I change the layout?
A: Yes! All layouts are in `/src/app/`. Edit the relevant page files to rearrange or add sections.

---

## Support

For issues or questions:
1. Check this guide
2. Review the code comments in configuration files
3. Refer to Next.js documentation: https://nextjs.org/docs

---

## Technical Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Merriweather + Inter)

---

## File Structure Summary

```
/src/
  /app/
    /layout.tsx                    # Root layout (metadata)
    /(site)/
      /page.tsx                    # Home page
      /about/page.tsx              # About page
      /services/page.tsx           # Services overview
      /contact/page.tsx            # Contact page
  /components/
    /layout/
      /header.tsx                  # Site header
      /footer.tsx                  # Site footer
    /sections/                     # Page sections
    /ui/                           # Reusable components
  /config/
    /firm.ts                       # **EDIT THIS** - Firm data
    /palette.ts                    # **EDIT THIS** - Colors
    /theme.ts                      # Design tokens
    /index.ts                      # Exports
  /lib/
    /tokens.ts                     # Theme tokens
    /utils.ts                      # Utilities
```

---

## Conclusion

This template provides a solid foundation for professional immigration law firm websites. By simply updating the configuration files and replacing images, you can create a unique, branded website in minutes.

For best results:
- Use high-quality images
- Write compelling, client-focused copy
- Test on multiple devices and browsers
- Ensure fast loading times
- Keep content updated regularly

Good luck with your new website!
