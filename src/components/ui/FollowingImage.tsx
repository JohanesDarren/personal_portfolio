"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface FollowingImageProps {
  isVisible: boolean;
  mouseX: number;
  mouseY: number;
  imageUrl?: string;
  label?: string;
}

export default function FollowingImage({
  isVisible,
  mouseX,
  mouseY,
  label,
}: FollowingImageProps) {
  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      animate={{
        x: mouseX - 120,
        y: mouseY - 80,
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.8,
      }}
      transition={{
        x: { type: "spring", stiffness: 150, damping: 20 },
        y: { type: "spring", stiffness: 150, damping: 20 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
      }}
    >
      <div className="w-60 h-40 bg-gradient-to-br from-[#222] to-[#444] overflow-hidden shadow-2xl">
        <div className="w-full h-full flex items-center justify-center">
          <p className="text-editorial-caption text-white/30 text-xs">
            {label || "IMAGE"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
