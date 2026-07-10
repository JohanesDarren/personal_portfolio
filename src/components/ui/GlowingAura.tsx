"use client";

import { motion, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

interface GlowingAuraProps {
  className?: string;
  size?: number;
}

export default function GlowingAura({ className = "", size = 600 }: GlowingAuraProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out mouse movement for parallax
  const springConfig = { damping: 25, stiffness: 100, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map mouse position to a small offset (parallax effect)
  const xOffset = useTransform(smoothX, [0, 1], [-20, 20]);
  const yOffset = useTransform(smoothY, [0, 1], [-20, 20]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position between 0 and 1
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className={`absolute pointer-events-none -z-10 mix-blend-screen opacity-80 ${className}`}
      style={{
        width: size,
        height: size,
        x: xOffset,
        y: yOffset,
      }}
      animate={{
        rotate: [0, 90, 180, 270, 360],
        scale: [1, 1.1, 0.9, 1.05, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div
        className="w-full h-full rounded-full blur-[100px]"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, rgba(255, 60, 0, 0.8), transparent 50%),
            radial-gradient(circle at 70% 30%, rgba(255, 200, 0, 0.8), transparent 50%),
            radial-gradient(circle at 30% 70%, rgba(0, 255, 200, 0.8), transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(0, 100, 255, 0.8), transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(150, 0, 255, 0.8), transparent 60%)
          `,
        }}
      />
    </motion.div>
  );
}
