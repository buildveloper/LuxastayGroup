"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.9, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function OurStory() {
  return (
    <section id="story" className="section-padding relative bg-burgundy-dark">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/10 to-transparent" />

      <div className="section-container">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto">
            {/* Section Label */}
            <div className="flex items-center gap-4 mb-12 md:mb-16">
              <div className="h-[1px] flex-1 bg-gold-primary/20" />
              <span className="text-xs tracking-[0.25em] uppercase text-gold-primary/60 font-medium">
                Our Story
              </span>
              <div className="h-[1px] flex-1 bg-gold-primary/20" />
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-10 leading-tight">
              From Foundation to{" "}
              <span className="gold-text">Ecosystem</span>
            </h2>

            {/* Content */}
            <div className="space-y-6 text-cream/60 leading-relaxed text-base md:text-lg">
              <p>
                What began as a strong foundation in real estate has evolved
                into a dynamic, diversified ecosystem of innovative businesses.
                Today, The Luxastay Group operates across Real Estate, Financial
                Technology, Digital Assets & Blockchain, Technology Solutions,
                and Innovation Ventures.
              </p>
              <p>
                By combining deep industry expertise with technology-driven
                innovation, we identify unique opportunities, solve complex
                challenges, and deliver sustainable, long-term value to our
                stakeholders.
              </p>
              <p>
                Our expansion into digital finance and blockchain demonstrates
                our commitment to embracing the future while preserving the
                integrity, professionalism, and operational excellence that have
                defined our success from day one.
              </p>
            </div>

            {/* Mission Block */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 p-8 md:p-10 border border-gold-primary/15 bg-gold-primary/[0.03] relative overflow-hidden"
            >
              {/* Subtle corner accent */}
              <div className="absolute top-0 left-0 w-16 h-[1px] bg-gold-primary/40" />
              <div className="absolute top-0 left-0 w-[1px] h-16 bg-gold-primary/40" />

              <span className="text-xs tracking-[0.25em] uppercase text-gold-primary/60 mb-4 block">
                Our Mission
              </span>
              <p className="text-lg md:text-xl text-cream/80 font-serif italic leading-relaxed">
                &ldquo;To build trusted solutions that empower people, drive
                meaningful growth, and create lasting generational impact.&rdquo;
              </p>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
