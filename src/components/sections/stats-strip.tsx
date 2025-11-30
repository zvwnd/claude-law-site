"use client";

import { motion } from "framer-motion";

interface StatItem {
  value: string;
  label: string;
}

interface StatsStripProps {
  items: StatItem[];
}

export function StatsStrip({ items }: StatsStripProps) {
  return (
    <section className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 font-heading">
                {item.value}
              </div>
              <div className="text-lg text-primary-foreground/90">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

