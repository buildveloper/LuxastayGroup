"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, integrate with your preferred form service
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: 0.3 + i * 0.08 },
    }),
  };

  return (
    <section id="contact" className="section-padding relative">
      {/* Background accents */}
      <div className="absolute inset-0 bg-pattern pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/10 to-transparent" />

      <div className="section-container" ref={ref}>
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs tracking-[0.25em] uppercase text-gold-primary/60 font-medium block mb-6"
            >
              Get In Touch
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6"
            >
              Ready to Build the{" "}
              <span className="gold-text">Future Together</span>?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-cream/50 max-w-xl mx-auto"
            >
              Partner with us to explore opportunities across our ecosystem of
              industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-12 h-[1px] bg-gold-primary/30 mx-auto mt-8"
            />
          </div>

          <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="md:col-span-2 space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold-primary/20 bg-gold-primary/[0.05] shrink-0">
                  <Mail size={16} className="text-gold-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-cream/80 mb-1">
                    Email
                  </p>
                  <p className="text-sm text-cream/50">hello@luxastaygroup.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold-primary/20 bg-gold-primary/[0.05] shrink-0">
                  <MapPin size={16} className="text-gold-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-cream/80 mb-1">
                    Location
                  </p>
                  <p className="text-sm text-cream/50">40 Ring Road Imiringi, Bayelsa State</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold-primary/20 bg-gold-primary/[0.05] shrink-0">
                  <Phone size={16} className="text-gold-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-cream/80 mb-1">
                    Phone
                  </p>
                  <p className="text-sm text-cream/50">+234 708 743 1760</p>
                </div>
              </div>

              {/* Decorative line */}
              <div className="hidden md:block pt-4">
                <div className="w-12 h-[1px] bg-gold-primary/20" />
                <p className="text-xs text-cream/30 mt-4 tracking-[0.1em] uppercase">
                  Let&apos;s create something extraordinary
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="md:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 border border-gold-primary/20 bg-gold-primary/[0.03] text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 border border-gold-primary/30 flex items-center justify-center">
                    <Send size={24} className="text-gold-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold gold-text mb-3">
                    Thank You
                  </h3>
                  <p className="text-cream/50">
                    Your message has been received. Our team will be in touch
                    shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <motion.div
                    custom={0}
                    variants={inputVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </motion.div>

                  <motion.div
                    custom={1}
                    variants={inputVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </motion.div>

                  <motion.div
                    custom={2}
                    variants={inputVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    <input
                      type="text"
                      name="company"
                      placeholder="Company (Optional)"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </motion.div>

                  <motion.div
                    custom={3}
                    variants={inputVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field resize-none"
                    />
                  </motion.div>

                  <motion.div
                    custom={4}
                    variants={inputVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    <button type="submit" className="gold-btn w-full group">
                      <span>Send Message</span>
                      <Send
                        size={16}
                        className="ml-2 relative z-10 group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </motion.div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
