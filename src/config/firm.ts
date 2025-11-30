// FIRM CONFIGURATION
// Replace all TODO values with actual firm information for Firm B

export interface TeamMember {
  name: string;
  role?: string;
  image: string;
  bio?: string;
}

export interface PracticeArea {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription?: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  name: string;
  text: string;
  role?: string;
  image: string;
}

export interface Stats {
  value: string;
  label: string;
}

export interface OfficeHours {
  day: string;
  hours: string;
  isOpen: boolean;
}

export interface FirmConfig {
  // Basic Information
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  founded?: string;

  // Contact Information
  phone: string;
  phoneFormatted: string;
  email: string;
  address: {
    street: string;
    suite?: string;
    city: string;
    state: string;
    zip: string;
    full: string;
    mapUrl: string;
  };

  // Branding Assets
  logo: {
    main: string;
    alt: string;
    width: number;
    height: number;
  };

  // Hero Section
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    backgroundImage?: string;
  };

  // About Section
  about: {
    title: string;
    leadAttorney: {
      name: string;
      bio: string;
      image: string;
    };
    firmStory: string[];
    whyChooseUs: {
      title: string;
      description: string;
      highlights: Array<{
        title: string;
        description: string;
      }>;
    };
  };

  // Practice Areas
  practiceAreas: PracticeArea[];

  // Team Members
  team: TeamMember[];

  // Statistics
  stats: Stats[];

  // Testimonials
  testimonials: Testimonial[];
  reviews: {
    rating: number;
    count: number;
    source: string;
  };

  // Office Hours
  officeHours: OfficeHours[];

  // SEO & Metadata
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
    siteUrl: string;
    siteName: string;
  };

  // Associations & Credentials
  associations?: Array<{
    name: string;
    logo: string;
    url?: string;
  }>;
}

// ==============================================================
// PLACEHOLDER CONFIGURATION - REPLACE WITH FIRM B DATA
// ==============================================================

export const firmConfig: FirmConfig = {
  // Basic Information
  name: "TODO: Firm Name",
  legalName: "TODO: Legal Firm Name LLC",
  tagline: "TODO: Your trusted partner in immigration law",
  description: "TODO: Brief 1-2 sentence description of what makes this firm unique and who they serve.",
  founded: "TODO: 2020",

  // Contact Information
  phone: "TODO: +15551234567",
  phoneFormatted: "TODO: (555) 123-4567",
  email: "TODO: contact@example.com",
  address: {
    street: "TODO: 123 Main Street",
    suite: "TODO: Suite 100",
    city: "TODO: City Name",
    state: "TODO: ST",
    zip: "TODO: 12345",
    full: "TODO: 123 Main Street, Suite 100, City Name, ST 12345",
    mapUrl: "TODO: https://maps.google.com/?q=123+Main+Street+City+ST",
  },

  // Branding Assets
  logo: {
    main: "/logo.png", // Replace with actual logo
    alt: "TODO: Firm Name Logo",
    width: 450,
    height: 140,
  },

  // Hero Section
  hero: {
    headline: "TODO: Compassionate Immigration Legal Services You Can Trust",
    subheadline: "TODO: Expert guidance through every step of your immigration journey, backed by years of experience and a commitment to your success.",
    ctaPrimary: "Schedule a Consultation",
    ctaSecondary: "Explore Our Services",
    backgroundImage: "/hero-background.jpg",
  },

  // About Section
  about: {
    title: "TODO: About Our Firm",
    leadAttorney: {
      name: "TODO: Attorney Name",
      bio: "TODO: Attorney biography - their background, experience, why they became an immigration lawyer, their commitment to clients, etc.",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop",
    },
    firmStory: [
      "TODO: Paragraph 1 - How the firm was founded, the vision behind it, what motivated starting the practice.",
      "TODO: Paragraph 2 - The firm's approach to immigration law, what makes them different, their core values.",
      "TODO: Paragraph 3 - How they serve clients, their commitment to excellence, their role in the community.",
      "TODO: Paragraph 4 - Looking toward the future, invitation to work together.",
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description: "TODO: 1-2 sentences explaining what sets this firm apart from others in the field.",
      highlights: [
        {
          title: "TODO: Extensive Experience",
          description: "TODO: Description of the firm's experience and track record in immigration law.",
        },
        {
          title: "TODO: Personalized Service",
          description: "TODO: Description of how the firm provides individualized attention to each client.",
        },
        {
          title: "TODO: Proven Results",
          description: "TODO: Description of successful outcomes and commitment to client success.",
        },
      ],
    },
  },

  // Practice Areas
  practiceAreas: [
    {
      slug: "family-immigration",
      name: "TODO: Family Immigration",
      shortDescription: "TODO: Brief description of family immigration services offered.",
      longDescription: "TODO: Detailed description of family immigration practice area.",
      image: "/card-family-immigration.jpg",
      imageAlt: "TODO: Family immigration consultation",
    },
    {
      slug: "employment-visas",
      name: "TODO: Employment Visas",
      shortDescription: "TODO: Brief description of employment visa services.",
      longDescription: "TODO: Detailed description of employment visa practice area.",
      image: "/card-employment-visas.jpg",
      imageAlt: "TODO: Employment visa documentation",
    },
    {
      slug: "citizenship",
      name: "TODO: Citizenship & Naturalization",
      shortDescription: "TODO: Brief description of citizenship services.",
      longDescription: "TODO: Detailed description of citizenship practice area.",
      image: "/card-citizenship.jpg",
      imageAlt: "TODO: Citizenship ceremony",
    },
    {
      slug: "removal-defense",
      name: "TODO: Removal Defense",
      shortDescription: "TODO: Brief description of removal defense services.",
      longDescription: "TODO: Detailed description of removal defense practice area.",
      image: "/card-removal-defense.jpg",
      imageAlt: "TODO: Immigration court representation",
    },
  ],

  // Team Members
  team: [
    {
      name: "TODO: Team Member 1",
      role: "TODO: Paralegal",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 2",
      role: "TODO: Legal Assistant",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 3",
      role: "TODO: Case Manager",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 4",
      role: "TODO: Paralegal",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 5",
      role: "TODO: Legal Assistant",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 6",
      role: "TODO: Office Manager",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 7",
      role: "TODO: Paralegal",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Team Member 8",
      role: "TODO: Legal Assistant",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    },
  ],

  // Statistics
  stats: [
    { value: "TODO: 15+", label: "Years of Experience" },
    { value: "TODO: 5,000+", label: "Clients Served" },
    { value: "TODO: 1,000+", label: "Families Reunited" },
  ],

  // Testimonials
  testimonials: [
    {
      name: "TODO: Client Name 1",
      text: "TODO: Client testimonial about their positive experience with the firm.",
      role: "Former Client",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Client Name 2",
      text: "TODO: Another client testimonial highlighting successful case outcome.",
      role: "Former Client",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Client Name 3",
      text: "TODO: Testimonial about the firm's professionalism and care.",
      role: "Former Client",
      image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Client Name 4",
      text: "TODO: Testimonial about responsiveness and guidance.",
      role: "Former Client",
      image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "TODO: Client Name 5",
      text: "TODO: Testimonial about successful case resolution.",
      role: "Former Client",
      image: "https://images.unsplash.com/photo-1524635962361-d7f8ae9c79b1?q=80&w=400&auto=format&fit=crop",
    },
  ],
  reviews: {
    rating: 4.5,
    count: 50,
    source: "Google Reviews",
  },

  // Office Hours
  officeHours: [
    { day: "Monday", hours: "9:00 AM – 5:00 PM", isOpen: true },
    { day: "Tuesday", hours: "9:00 AM – 5:00 PM", isOpen: true },
    { day: "Wednesday", hours: "9:00 AM – 5:00 PM", isOpen: true },
    { day: "Thursday", hours: "9:00 AM – 5:00 PM", isOpen: true },
    { day: "Friday", hours: "9:00 AM – 4:30 PM", isOpen: true },
    { day: "Saturday", hours: "Closed", isOpen: false },
    { day: "Sunday", hours: "Closed", isOpen: false },
  ],

  // SEO & Metadata
  seo: {
    defaultTitle: "TODO: Firm Name | Immigration Attorneys in City, State",
    titleTemplate: "%s | TODO: Firm Name",
    defaultDescription: "TODO: Experienced immigration attorneys in [City, State] providing expert legal representation for [key practice areas]. Call today for a consultation.",
    keywords: [
      "immigration lawyer",
      "TODO: city immigration attorney",
      "TODO: state immigration",
      "citizenship lawyer",
      "green card attorney",
      "visa lawyer",
      "removal defense",
    ],
    siteUrl: "TODO: https://www.firmwebsite.com",
    siteName: "TODO: Firm Name",
  },

  // Associations & Credentials (optional)
  associations: [
    {
      name: "TODO: Professional Association 1",
      logo: "/association-logo-1.png",
      url: "TODO: https://association1.org",
    },
    {
      name: "TODO: Professional Association 2",
      logo: "/association-logo-2.png",
      url: "TODO: https://association2.org",
    },
  ],
};
