"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Wallet,
  Hexagon,
  Monitor,
  Lightbulb,
} from "lucide-react";

const INDUSTRIES = [
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "Developing and managing premium property solutions that create lasting value for individuals, businesses, and communities.",
  },
  {
    icon: Wallet,
    title: "Financial Technology",
    description:
      "Building secure, intuitive, and accessible financial services that simplify payments, transfers, and digital transactions.",
  },
  {
    icon: Hexagon,
    title: "Digital Assets & Blockchain",
    description:
      "Pioneering next-generation infrastructure for cryptocurrency, digital wallets, tokenized assets, and decentralized finance.",
  },
  {
    icon: Monitor,
    title: "Technology Solutions",
    description:
      "Delivering enterprise software, cloud infrastructure, cybersecurity, and full digital transformation services.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Ventures",
    description:
      "Actively exploring and investing in breakthrough technologies shaping the future of commerce and human connectivity.",
  },
];

function IndustryCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="group relative p-8 border border-gold-primary/10 bg-burgundy-dark/50 card-hover cursor-default"
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-8 h-[1px] bg-gold-primary/20 group-hover:w-16 transition-all duration-500" />
      <div className="absolute top-0 left-0 w-[1px] h-8 bg-gold-primary/20 group-hover:h-16 transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-gold-primary/20 group-hover:w-16 transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-gold-primary/20 group-hover:h-16 transition-all duration-500" />

      {/* Hover glow */}
      <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500" />

      {/* Icon */}
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 border border-gold-primary/20 bg-gold-primary/[0.05] group-hover:bg-gold-primary/[0.1] group-hover:border-gold-primary/40 transition-all duration-500">
          <Icon
            size={24}
            className="text-gold-primary group-hover:text-gold-accent transition-colors duration-500"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-serif font-bold text-gold-primary mb-4 group-hover:text-gold-accent transition-colors duration-500">
        {title}
      </h3>

      {/* Description */}
      <p className="text-cream/50 text-sm leading-relaxed group-hover:text-cream/60 transition-colors duration-500">
        {description}
      </p>
    </motion.div>
  );
}

export default function Industries() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="industries" className="section-padding relative">
      {/* Background accents */}
      <div className="absolute inset-0 bg-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/10 to-transparent" />

      <div className="section-container">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.25em] uppercase text-gold-primary/60 font-medium block mb-6"
          >
            Our Ecosystem
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title gold-text mb-4"
          >
            Our Industries
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-12 h-[1px] bg-gold-primary/30 mx-auto mt-6"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {INDUSTRIES.map((industry, index) => (
            <IndustryCard
              key={industry.title}
              icon={industry.icon}
              title={industry.title}
              description={industry.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
