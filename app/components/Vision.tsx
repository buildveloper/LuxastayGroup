"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Globe, Shield, Layers } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Layers,
    label: "Cross-Industry Synergy",
    value: "5+",
    description: "Integrated sectors working in unison",
  },
  {
    icon: Globe,
    label: "Global Reach",
    value: "3",
    description: "Continents with active operations",
  },
  {
    icon: Shield,
    label: "Commitment",
    value: "10+",
    description: "Years of operational excellence",
  },
  {
    icon: TrendingUp,
    label: "Innovation",
    value: "∞",
    description: "Boundless pursuit of breakthrough ideas",
  },
];

function Counter({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <span className="text-4xl md:text-5xl font-serif font-bold gold-text">
      {value}
      {suffix}
    </span>
  );
}

export default function Vision() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="vision" className="section-padding relative bg-burgundy-dark">
      {/* Background accents */}
      <div className="absolute inset-0 bg-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/10 to-transparent" />

      {/* Decorative gold line left */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold-primary/10 to-transparent" />
      <div className="absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold-primary/10 to-transparent" />

      <div className="section-container">
        <div ref={ref} className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs tracking-[0.25em] uppercase text-gold-primary/60 font-medium block mb-6"
            >
              Forward Thinking
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="section-title text-white mb-6"
            >
              Our <span className="gold-text">Vision</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-12 h-[1px] bg-gold-primary/30 mx-auto mb-8"
            />
          </div>

          {/* Vision Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-lg md:text-xl text-cream/60 leading-relaxed">
              We believe the future belongs to those who connect dots across
              industries. By weaving together real estate, finance, technology,
              and innovation, we create a fabric of value that is greater than
              the sum of its parts — driving sustainable growth and lasting
              generational impact.
            </p>
          </motion.div>

          {/* Stats / Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {HIGHLIGHTS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 mb-4 border border-gold-primary/20 bg-gold-primary/[0.05] group-hover:bg-gold-primary/[0.1] group-hover:border-gold-primary/40 transition-all duration-500">
                  <item.icon
                    size={20}
                    className="text-gold-primary group-hover:text-gold-accent transition-colors duration-500"
                  />
                </div>
                <Counter value={item.value} />
                <p className="text-xs tracking-[0.15em] uppercase text-gold-primary/50 mt-2 mb-1">
                  {item.label}
                </p>
                <p className="text-xs text-cream/40">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
