"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { experienceData } from "@/data/mock-data";
import FollowingImage from "@/components/ui/FollowingImage";
import PixelCharacter from "@/components/ui/PixelCharacter";
import GlowingAura from "@/components/ui/GlowingAura";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <motion.section
      ref={sectionRef}
      id="experience"
      className="section-container py-8 px-8 md:px-16 lg:px-24 relative overflow-hidden"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Prismatic Light Leak (Sprinkles at sides) */}
      <div className="absolute -left-32 top-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={500} />
      </div>
      <div className="absolute -right-32 bottom-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={450} />
      </div>

      {/* Following Image (Desktop only) */}
      <div className="hidden md:block">
        <FollowingImage
          isVisible={hoveredItem !== null}
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          label={hoveredItem ? `${hoveredItem}` : undefined}
        />
      </div>

      <div className="max-w-5xl mx-auto w-full">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <p className="text-editorial-caption text-text-muted">
            04 / EXPERIENCE
          </p>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-editorial-heading mb-20 md:mb-28"
        >
          PROFESSIONAL
          <br />
          EXPERIENCE
        </motion.h2>

        {/* Timeline Items */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute left-0 md:left-8 top-0 bottom-0 w-[1px] bg-border origin-top"
          />

          {/* Timeline character decoration */}
          <div className="absolute left-[-20px] md:left-[12px] top-[140px] pointer-events-auto z-20">
            <PixelCharacter id={6} size={35} animateFloat={true} hoverEffect="bounce" />
          </div>

          {experienceData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + index * 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="hoverable relative pl-8 md:pl-24 pb-16 md:pb-20 last:pb-0 group"
              onMouseEnter={() => setHoveredItem(item.company)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-8 top-2 w-2 h-2 -translate-x-[3.5px] bg-text-primary rounded-full group-hover:scale-150 transition-transform duration-300" />

              {/* Content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                {/* Number */}
                <div className="md:col-span-1">
                  <span className="text-editorial-caption text-text-muted">
                    {item.id}
                  </span>
                </div>

                {/* Role & Company */}
                <div className="md:col-span-5">
                  <h3 className="text-editorial-subheading font-semibold mb-1 group-hover:translate-x-2 transition-transform duration-500">
                    {item.role}
                  </h3>
                  <p className="text-editorial-caption text-text-secondary">
                    {item.company}
                  </p>
                </div>

                {/* Period */}
                <div className="md:col-span-2">
                  <p className="text-editorial-caption text-text-muted">
                    {item.period}
                  </p>
                </div>

                {/* Description */}
                <div className="md:col-span-4">
                  <p className="text-editorial-body text-text-secondary text-sm">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Separator */}
              <div className="mt-8 md:mt-10 w-full h-[1px] bg-border group-hover:bg-text-primary transition-colors duration-500" />

              {/* Mobile: Image that fades in on scroll */}
              <motion.div
                className="md:hidden mt-6 overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                whileInView={{ opacity: 1, height: "auto" }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-full h-32 bg-gradient-to-br from-[#1a1a1a] to-[#333] flex items-center justify-center">
                  <p className="text-editorial-caption text-white/30 text-xs">
                    {item.company}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
