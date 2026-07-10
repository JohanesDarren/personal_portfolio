"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface RadialChartProps {
  percentage: number;
  label: string;
  details: string;
  delay?: number;
}

export default function RadialChart({
  percentage,
  label,
  details,
  delay = 0,
}: RadialChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(chartRef, { once: true, margin: "-50px" });

  const size = 160;
  const strokeWidth = 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      ref={chartRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center text-center group"
    >
      {/* SVG Radial Chart */}
      <div className="relative mb-6">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-border"
          />
          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={
              isInView
                ? { strokeDashoffset: offset }
                : { strokeDashoffset: circumference }
            }
            transition={{
              duration: 1.5,
              delay: delay + 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="text-text-primary"
          />
        </svg>

        {/* Percentage label in center */}
        <div className="absolute inset-0 flex items-center justify-center rotate-0">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: delay + 1 }}
            className="text-editorial-subheading font-medium"
          >
            {percentage}%
          </motion.span>
        </div>
      </div>

      {/* Label */}
      <h3 className="text-editorial-caption mb-3">{label}</h3>

      {/* Details */}
      <p className="text-editorial-body text-text-muted text-sm max-w-[200px]">
        {details}
      </p>
    </motion.div>
  );
}
