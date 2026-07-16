"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillsData } from "@/data/mock-data";
import RadialChart from "@/components/ui/RadialChart";
import PixelCharacter from "@/components/ui/PixelCharacter";
import GlowingAura from "@/components/ui/GlowingAura";

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={sectionRef}
      id="skills"
      className="section-container py-8 px-8 md:px-16 lg:px-24 text-accent relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Prismatic Light Leak matching template */}
      <div className="absolute -left-20 bottom-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={600} />
      </div>
      
      {/* Prismatic Light Leak (Sprinkles at sides) */}
      <div className="absolute -right-40 top-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={500} />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <p className="text-editorial-caption text-text-muted">
            03 / SKILLS
          </p>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-editorial-heading text-accent mb-12 md:mb-16"
        >
          THE TECHNICAL
          <br />
          ARSENAL
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {skillsData.map((skill, index) => (
            <RadialChart
              key={skill.category}
              percentage={skill.percentage}
              label={skill.category}
              details={skill.details}
              delay={index * 0.2}
            />
          ))}
        </div>

        {/* Bottom decorative line */}
        <div className="relative mt-16 md:mt-20 w-full">
          <div className="absolute -top-11 right-12 md:right-24 pointer-events-auto z-30">
            <PixelCharacter id={5} size={42} animateFloat={false} hoverEffect="bounce" />
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="h-[1px] bg-border-dark origin-left"
          />
        </div>
      </div>
    </motion.section>
  );
}
