"use client";

import { motion } from "framer-motion";
import { profileData } from "@/data/mock-data";
import GlowingAura from "@/components/ui/GlowingAura";
import PixelCharacter from "@/components/ui/PixelCharacter";

export default function HeroSection() {
  // Animation variants for smooth text reveal
  const textRevealVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: (custom: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const, // Custom bouncy ease out
        delay: custom * 0.15,
      },
    }),
  };

  const marginaliaVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.5, delay: 1 } },
  };

  return (
    <section
      id="hero"
      className="relative w-full pt-32 pb-16 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Central Glowing Aura */}
      <div className="absolute inset-0 flex items-center justify-center">
        <GlowingAura size={800} className="hidden md:block" />
        <GlowingAura size={400} className="md:hidden" />
      </div>

      {/* 4 Corner Marginalia matching reference */}
      <motion.div
        variants={marginaliaVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 pointer-events-none p-6 md:p-12 z-20"
      >
        <div className="w-full h-full relative">
          <p className="absolute top-0 left-0 text-editorial-caption font-bold tracking-widest text-text-primary">
            {profileData.name}
          </p>
          <p className="absolute top-0 right-0 text-editorial-caption tracking-widest text-text-primary">
            CREATIVE PRESENTATION
          </p>
          
          <div className="absolute bottom-0 w-full">
            <div className="relative w-full">
              <div className="w-full h-[1px] bg-border-dark mb-4" />
            </div>
            <div className="flex justify-between items-end">
              <p className="text-editorial-caption tracking-widest text-text-secondary">
                {profileData.headline}
              </p>
              <a
                href="#about"
                className="pointer-events-auto text-editorial-caption font-bold tracking-widest text-text-primary hover:text-text-muted transition-colors"
              >
                SCROLL TO EXPLORE ↓
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Massive Typography */}
      <div className="z-10 text-center relative flex flex-col items-center">
        {/* Center Static Photo directly inside typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto">
          <PixelCharacter id={7} size={160} animateFloat={false} hoverEffect="none" />
        </div>

        <div className="overflow-hidden pointer-events-none">
          <motion.h1
            variants={textRevealVariants}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-editorial-massive tracking-tighter"
            style={{ lineHeight: 0.85 }}
          >
            PORT
          </motion.h1>
        </div>
        <div className="overflow-hidden flex items-end">
          <motion.h1
            variants={textRevealVariants}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-editorial-massive tracking-tighter"
            style={{ lineHeight: 0.85 }}
          >
            FOLIO
          </motion.h1>
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8, type: "spring" }}
            className="w-4 h-4 md:w-8 md:h-8 bg-text-primary rounded-full mb-2 md:mb-6 ml-1 md:ml-2"
          />
        </div>
      </div>
    </section>
  );
}
