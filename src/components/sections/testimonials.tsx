"use client";

import { TestimonialsColumn, type TestimonialItem } from "@/components/ui/testimonials-columns-1";
import { Star, StarHalf } from "lucide-react";
import Image from "next/image";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

const testimonialsData: TestimonialItem[] = [
  {
    name: "Magaly Fajardo",
    text:
      "The best lawyer who has been in my entire process. Without a doubt, I would choose him again a million times for myself and my entire family.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Glenda Cruz",
    text:
      "Mr. Makabi helped our entire family with immigration papers. Extraordinary professionalism—my husband obtained his residence in just five months!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Deysi Romero",
    text:
      "He took my case and made sure I received my resident card. I’m grateful to him and his team for their support—trustworthy people and great human beings.",
    image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Nancy Bernal",
    text:
      "I’ve known Mr. Makabi for a long time. Our cases were difficult but he resolved them with no problem. I’m so grateful he helped us get our residence.",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Valerie Casas",
    text:
      "Mr. Makabi and his paralegals are an awesome team—knowledgeable, caring, and incredibly responsive. I’m extremely satisfied with the outcome of my case.",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Francisco Sánchez",
    text:
      "After having no hope, Mr. Makabi helped me with his experience and everything was a success. An excellent lawyer—very professional and the best in his profession.",
    image: "https://images.unsplash.com/photo-1524635962361-d7f8ae9c79b1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Robert Tamajnik",
    text: "Very honest and trustworthy. Helped my family navigate a difficult situation successfully.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Nurun Nabi",
    text: "Best lawyer in the USA. I have known him for almost 10 years and he makes the impossible become possible.",
    image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Deisy Fernandez",
    text:
      "Highly recommend Attorney Perham Makabi. He’s honest, knowledgeable, and patient—our family can now move forward thanks to his work.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Oscar Amaya",
    text: "Great law office. Highly recommend—have taken many of my family members here and they are very affordable!",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Magdalena Victoria",
    text: "Excellent service—especially Abigail. You are professionals and I recommend this office without hesitation.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Jessica Aguilar",
    text:
      "Five stars hands down. Best lawyer I have ever encountered; he and his staff give your case the attention it requires.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Gisela Araniva",
    text: "Great lawyer! Completed our case successfully—many thanks to his office for guiding us through the process.",
    image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Enoc Chicas",
    text: "A rarity among lawyers—honest, kind, fair, and above all, a man of integrity. May Hashem bless his life.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "William Carchi",
    text: "He is a very good person and does a great job. Thank you very much, Mr. Makabi.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Alejandro Carrasco Madrid",
    text: "Best lawyer in the USA. I have known him for almost nine years and he makes the impossible possible.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Tzirl Stauber",
    text: "The best attorney I ever got.",
    image: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
  {
    name: "Saifur Rahman",
    text: "He is the best lawyer in this country.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop",
    role: "Google Review",
  },
];

const firstColumn = testimonialsData.slice(0, 5);
const secondColumn = testimonialsData.slice(5, 10);
const thirdColumn = testimonialsData.slice(10, 15);
const fourthColumn = testimonialsData.slice(15, 18);

export function Testimonials({ variant }: { variant?: "default" | "muted" }) {
  const rating = 4.5;
  const reviewCount = 108;

  const overlayGradient =
    variant === "muted"
      ? "linear-gradient(180deg, rgba(245,246,247,0.85) 0%, rgba(245,246,247,0.65) 45%, rgba(245,246,247,0.45) 100%)"
      : "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0.28) 100%)";

  return (
      <section
        className={`relative overflow-hidden py-24 ${
          variant === "muted" ? "bg-[#f5f6f7]" : "bg-white"
        }`}
      >
      <AnimatedGridPattern
        className="text-[#a1c7b6]/50"
        width={60}
        height={60}
        numSquares={75}
        maxOpacity={0.45}
        duration={5}
        repeatDelay={1.2}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: overlayGradient,
        }}
      />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-[2400px]">
        <div className="lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] gap-12 items-start">
          {/* Left Column: Headings + Google Badge */}
          <div className="text-left space-y-8 mb-12 lg:mb-0">
            <div className="space-y-2">
              <h2 className="font-bold text-foreground font-heading text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight">
                Trusted by 4,000+ Immigrant Families Across New York
              </h2>
              <p className="text-muted-foreground text-[clamp(1rem,3vw,1.25rem)]">
                Real experiences from clients who turned to The Law Office of Perham Makabi for guidance when it mattered most.
              </p>
            </div>

            <div className="flex flex-col items-start">
              <div className="flex flex-col items-center gap-6 rounded-3xl border border-border/70 bg-background/95 shadow-[0_28px_70px_rgba(15,23,42,0.18)] px-14 py-16 text-center max-w-[520px]">
                <Image src="/google-review-icon.png" alt="Google Reviews" width={128} height={128} className="h-32 w-auto object-contain" loading="lazy" />
                <div className="flex items-center gap-4">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-8 h-8 fill-amber-400" />
                    <Star className="w-8 h-8 fill-amber-400" />
                    <Star className="w-8 h-8 fill-amber-400" />
                    <Star className="w-8 h-8 fill-amber-400" />
                    <StarHalf className="w-8 h-8 fill-amber-400" />
                  </div>
                  <p className="text-4xl font-bold text-foreground">{rating.toFixed(1)}/5.0</p>
                </div>
                <p className="text-base text-foreground/80">
                  <span className="font-semibold text-foreground">{reviewCount} verified reviews</span> from families and businesses across Queens, Nassau, and NYC.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Scrolling Testimonials */}
          <div className="w-full overflow-hidden">
            <div className="flex justify-start gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] min-h-[700px] max-h-[800px] w-full">
              <TestimonialsColumn testimonials={firstColumn} duration={30} />
              <TestimonialsColumn testimonials={secondColumn} duration={35} />
              <TestimonialsColumn testimonials={thirdColumn} duration={32} />
              <TestimonialsColumn testimonials={fourthColumn} duration={34} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
