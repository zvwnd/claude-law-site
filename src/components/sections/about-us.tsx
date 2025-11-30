"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { HoverButton } from "@/components/ui/hover-button";

interface TeamMember {
  name: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Carolann Eichholz",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Harley Wolkey",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Jacob Allen",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Jazmine Aleman",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Nicole Baker",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Kassandra Zwick",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Maria Rodriguez",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "David Chen",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
  },
];

export function AboutUs() {
  return (
    <section className="relative overflow-hidden py-20 bg-white">
      <AnimatedGridPattern
        className="text-[#a1c7b6]/45"
        width={68}
        height={68}
        numSquares={80}
        maxOpacity={0.4}
        duration={5.2}
        repeatDelay={1.4}
      />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1800px]">
        <div className="lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] gap-12 items-end">
          {/* Left Column: Main Lawyer Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 lg:mb-0"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop"
                alt="Attorney Perham Makabi"
                fill
                className="object-cover"
              />
              {/* Overlay with name */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6">
                <p className="text-xs text-white/70 uppercase tracking-[0.2em] mb-1">ATTORNEY</p>
                <h3 className="text-3xl font-bold text-white font-heading">Perham Makabi</h3>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Title, About Text, Team Grid */}
          <div className="space-y-8">
            {/* Title and About Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-[clamp(2rem,3.5vw,2.75rem)] font-bold text-foreground font-heading leading-tight mb-4">
                  Meet Our Team
                </h2>
              </div>
              <div className="space-y-4 text-base text-foreground/75 leading-relaxed">
                <p>
                  At the Law Office of Perham Makabi, our immigration attorneys and legal team provide the knowledge, compassion, and dedication you need to overcome complex immigration challenges. Led by founding attorney Perham Makabi, we proudly serve clients throughout Queens, Nassau County, and the greater New York City area, offering trusted representation in deportation defense, green card and visa applications, U.S. citizenship, asylum, and business immigration. With decades of experience and a deep commitment to each client&apos;s future, we deliver personalized legal solutions designed to protect your rights and secure your path in the United States.
                </p>
              </div>
            </motion.div>

            {/* Team Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-4 gap-3 max-w-[800px]">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group relative aspect-[3/4] overflow-hidden rounded-md shadow-md"
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Name overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4">
                      <h4 className="text-base font-bold text-white font-heading leading-tight">{member.name}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

        {/* Additional Text Section - Below the entire Meet Our Team section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20"
        >
          <div
            className="relative overflow-hidden rounded-3xl border border-border/20 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
          >
            <div className="absolute inset-y-0 left-0 w-[6px] bg-gradient-to-b from-primary via-primary/70 to-transparent"></div>

            <div className="relative px-10 py-14 lg:px-16 lg:py-20">
              <div className="max-w-6xl mx-auto space-y-8 text-xl text-foreground/80 leading-relaxed">
                <h3 className="text-[clamp(2rem,4vw,3.1rem)] font-heading font-bold text-foreground leading-tight">
                  Built By Immigrants, For Immigrants
                </h3>

                <p>
                  Perham Makabi immigrated to America with his family at the age of six, without knowledge of the English language or American culture. Throughout the years of Mr. Makabi&apos;s upbringing in this great country, he was able to gain a piece of the American Dream. Mr. Makabi ultimately chose to become an immigration lawyer, and passionately set his mind and heart to helping other immigrants establish secure and fulfilling lives in America. Founded in 2011, it is with utmost humility and gratitude that Mr. Makabi continues to run a thriving immigration law practice.
                </p>

                <p>
                  At Makabi Law, the team of trusted lawyers and paralegals work tirelessly to afford you the time, compassion, individualized service, and skill that are required to produce the best possible results in your case. Mr. Makabi and his colleagues sit with you to gain a strong understanding of your detailed case history, to explain all your options, to create a plan of action, and to collect all the necessary documentation. In the case of detained clients, the team visits you in jail as many times as is necessary to put together your case. In court, the team works determinedly to present your case to the judge in a streamlined and compelling way.
                </p>

                <p>
                  In these times of uncertainty, Makabi Law is here to help ease your concerns and worries, and give you a path to achieving a secure life for yourself and your family in America.
                </p>

                <p className="font-semibold text-foreground">
                  We look forward to working with you.
                </p>
                <div className="pt-6">
                  <HoverButton
                    onClick={() => (window.location.href = "/about")}
                    glowColor="#6ae8ff"
                    backgroundColor="#1f3a68"
                    textColor="#ffffff"
                    hoverTextColor="#e0f2ff"
                    className="px-8 py-4 rounded-lg shadow-[0_16px_32px_rgba(31,58,104,0.32)] font-semibold tracking-[0.06em]"
                  >
                    Learn More About Our Office
                  </HoverButton>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="absolute inset-0" aria-hidden="true" />
    </section>
  );
}

