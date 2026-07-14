"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { profileData } from "@/data/mock-data";
import PixelCharacter from "@/components/ui/PixelCharacter";
import GlowingAura from "@/components/ui/GlowingAura";

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [isHoveringBest, setIsHoveringBest] = useState(false);

  const bestLetters = "BEST".split("");

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 md:py-24 overflow-hidden"
    >
      <div className="slide-border-top" />
      
      {/* Prismatic Light Leak (Sprinkles at sides) */}
      <div className="absolute -left-20 top-1/3 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={400} />
      </div>
      <div className="absolute -right-40 bottom-1/4 pointer-events-none -z-10 mix-blend-screen">
        <GlowingAura size={500} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-editorial-caption text-text-muted">
            06 / CONTACT
          </p>
        </motion.div>

        {/* Smaller Typography */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-editorial-hero text-text-primary leading-none">
            <span className="block">Blessed</span>
            <span className="block">With The</span>
            <span className="inline-block relative mt-2">
              {bestLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  animate={
                    isInView
                      ? {
                          y: [0, -10, 0],
                          color: [
                            "#ffffff",
                            `hsl(${index * 70 + 200}, 80%, 60%)`,
                            "#ffffff",
                          ],
                        }
                      : { y: 0, color: "#111111" }
                  }
                  transition={{
                    duration: 2.5,
                    delay: 0.8 + index * 0.15,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </h2>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12"
        >
          <a
            href={`mailto:${profileData.email}`}
            className="hoverable text-editorial-caption text-text-secondary hover:text-text-primary transition-colors duration-300 flex items-center gap-2 group"
          >
            <span className="w-4 h-[1px] bg-text-muted group-hover:w-8 group-hover:bg-text-primary transition-all duration-300" />
            {profileData.email}
          </a>
          <a
            href={`tel:${profileData.phone.replace(/\s/g, "")}`}
            className="hoverable text-editorial-caption text-text-secondary hover:text-text-primary transition-colors duration-300 flex items-center gap-2 group"
          >
            <span className="w-4 h-[1px] bg-text-muted group-hover:w-8 group-hover:bg-text-primary transition-all duration-300" />
            {profileData.phone}
          </a>
          <a
            href={`https://instagram.com/${profileData.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hoverable text-editorial-caption text-text-secondary hover:text-text-primary transition-colors duration-300 flex items-center gap-2 group"
          >
            <span className="w-4 h-[1px] bg-text-muted group-hover:w-8 group-hover:bg-text-primary transition-all duration-300" />
            IG: {profileData.instagram}
          </a>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative max-w-7xl mx-auto w-full mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        {/* Footer character decoration */}
        <div className="absolute -top-[42px] right-6 sm:right-12 pointer-events-auto z-30">
          <PixelCharacter id={2} size={42} animateFloat={false} hoverEffect="bounce" />
        </div>

        <p className="text-editorial-caption text-text-muted">
          © {new Date().getFullYear()} {profileData.name}
        </p>
        <p className="text-editorial-caption text-text-muted">
          CRAFTED WITH PRECISION
        </p>
      </motion.div>
    </footer>
  );
}
