"use client";

import { useEffect, useState } from "react";
import PixelCharacter from "./PixelCharacter";

export default function PixelFloaters() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // We place 4 ambient floating characters in absolute positions
  // across the long scroll page height.
  // Using top values corresponding to different sections of the layout.
  const floaters = [
    { id: 1, top: "15vh", left: "6%", size: 75, delay: 0 },
    { id: 3, top: "130vh", right: "5%", size: 85, delay: 1.5 },
    { id: 5, top: "270vh", left: "5%", size: 80, delay: 0.8 },
    { id: 2, top: "420vh", right: "7%", size: 90, delay: 2.2 },
  ];

  return (
    <div className="absolute inset-0 w-full min-h-full overflow-hidden pointer-events-none z-0">
      {floaters.map((floater, idx) => (
        <div
          key={idx}
          className="absolute opacity-10 hover:opacity-40 transition-opacity duration-500"
          style={{
            top: floater.top,
            left: floater.left,
            right: floater.right,
          }}
        >
          <PixelCharacter
            id={floater.id}
            size={floater.size}
            animateFloat={true}
            hoverEffect="none"
            delay={floater.delay}
          />
        </div>
      ))}
    </div>
  );
}
