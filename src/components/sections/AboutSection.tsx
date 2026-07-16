"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { profileData } from "@/data/mock-data";
import PixelCharacter from "@/components/ui/PixelCharacter";
import GlowingAura from "@/components/ui/GlowingAura";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="about"
      className="section-container py-8 px-8 md:px-16 lg:px-24 relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Prismatic Light Leak matching template */}
      <div className="absolute -right-20 top-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={600} />
      </div>
      
      {/* Prismatic Light Leak (Sprinkles at sides) */}
      <div className="absolute -left-40 bottom-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={500} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        {/* Section Label */}
        <motion.div variants={itemVariants} className="mb-4">
          <p className="text-editorial-caption text-text-muted">02 / ABOUT</p>
        </motion.div>

        {/* Headline */}
        <motion.h2 variants={itemVariants} className="text-editorial-heading mb-16 md:mb-24">
          ABOUT ME
        </motion.h2>

        {/* Editorial Layout */}
        <div className="flex flex-col gap-16 md:gap-20">
          {/* Main body copy */}
          <motion.div variants={itemVariants} className="max-w-3xl">
            <p className="text-editorial-body text-text-secondary leading-relaxed mb-10 text-lg">
              {profileData.about_text}
            </p>

            <div className="flex items-center gap-6">
              {/* Decorative divider */}
              <div className="w-16 h-[1px] bg-border" />
              <p className="text-editorial-caption text-text-muted">
                BASED IN INDONESIA — AVAILABLE WORLDWIDE
              </p>
            </div>
          </motion.div>

          {/* Vision / Mission Block - Stretched Full Width */}
          <motion.div variants={itemVariants} className="w-full relative">
            <div className="relative overflow-hidden border border-border p-8 md:p-12">
              {/* Prismatic Light Leak Overlay */}
              <div className="light-leak" />
              
              {/* Vertical center divider for desktop */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-border -translate-x-1/2" />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
                <div className="flex flex-col justify-center">
                  <p className="text-editorial-caption text-text-muted mb-6">
                    VISION
                  </p>
                  <p className="text-editorial-subheading text-text-primary font-light italic leading-relaxed">
                    &ldquo;{profileData.vision}&rdquo;
                  </p>
                </div>

                {/* Divider for mobile (horizontal) */}
                <div className="md:hidden w-full h-[1px] bg-border" />

                <div className="flex flex-col justify-center">
                  <p className="text-editorial-caption text-text-muted mb-6">
                    MISSION
                  </p>
                  <p className="text-editorial-subheading text-text-primary font-light italic leading-relaxed">
                    &ldquo;{profileData.mission}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Corner decorations */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-text-primary">
              <div className="absolute -top-[34px] -left-3 pointer-events-auto z-20">
                <PixelCharacter id={4} size={32} animateFloat={false} hoverEffect="bounce" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-text-primary" />
          </motion.div>
        </div>

        {/* Breathing Room Image / Visual Break */}
        <motion.div
          variants={itemVariants}
          className="mt-24 md:mt-32 relative overflow-hidden"
        >
          <div className="w-full h-48 md:h-72 bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] relative">
            <div className="absolute inset-0 flex items-start pt-10 md:pt-16 justify-center">
              <p className="text-editorial-caption text-white/15 tracking-[0.5em] text-[9px] md:text-[11px]">
                DETAIL-ORIENTED · INNOVATIVE · VERSATILE
              </p>
            </div>
            {/* Pixel Character Lineup */}
            <div className="absolute inset-x-0 bottom-4 flex justify-center items-end gap-2 md:gap-4 z-20 pointer-events-auto px-4">
              {[1, 2, 3, 4, 5, 6].map((id, index) => (
                <PixelCharacter
                  key={id}
                  id={id}
                  size={60}
                  className="w-10 sm:w-12 md:w-14"
                  delay={index * 0.12}
                  hoverEffect="bounce"
                />
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-bg-primary to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
