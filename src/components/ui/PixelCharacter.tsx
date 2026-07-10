"use client";

import { motion, Variants } from "framer-motion";

interface PixelCharacterProps {
  id: number; // 1 to 7
  className?: string;
  size?: number; // width in pixels
  animateFloat?: boolean;
  hoverEffect?: "bounce" | "scale" | "none";
  delay?: number;
}

export default function PixelCharacter({
  id,
  className = "",
  size = 120,
  animateFloat = true,
  hoverEffect = "bounce",
  delay = 0,
}: PixelCharacterProps) {
  // floating animation variants
  const floatVariants: Variants = {
    animate: {
      y: [0, -8, 0],
      transition: {
        duration: 3 + (id % 3) * 0.7,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut",
        delay: delay,
      },
    },
  };

  const hoverVariants: Variants = {
    hover: hoverEffect === "bounce" 
      ? { 
          y: -12, 
          scale: 1.08,
          filter: "drop-shadow(0 8px 16px rgba(255,255,255,0.2)) brightness(1.2)",
          transition: { type: "spring", stiffness: 400, damping: 12 }
        }
      : hoverEffect === "scale"
      ? { scale: 1.08, filter: "brightness(1.1)" }
      : {}
  };

  return (
    <motion.div
      className={`inline-block relative select-none ${className}`}
      style={{ width: size, height: "auto" }}
      variants={animateFloat ? floatVariants : undefined}
      animate={animateFloat ? "animate" : undefined}
      whileHover="hover"
    >
      <motion.img
        src={`/${id}.svg`}
        alt={`Pixel character representation ${id}`}
        className="w-full h-auto object-contain transition-all duration-300 filter grayscale brightness-75 hover:grayscale-0 hover:brightness-100"
        style={{ imageRendering: "pixelated" }}
        variants={hoverVariants}
        loading="lazy"
      />
    </motion.div>
  );
}
