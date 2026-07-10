"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { projectsData } from "@/data/mock-data";

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 md:py-40 px-8 md:px-16 lg:px-24 bg-bg-dark text-accent"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <p className="text-editorial-caption text-text-muted">
            05 / PROJECTS
          </p>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-editorial-heading text-accent mb-20 md:mb-28"
        >
          SELECTED
          <br />
          PROJECTS
        </motion.h2>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
              }
              transition={{
                duration: 0.8,
                delay: 0.2 + index * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`hoverable relative overflow-hidden group ${
                index % 3 === 0 ? "md:row-span-2 md:aspect-auto md:min-h-[500px]" : "aspect-[4/3]"
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Background Image / Placeholder */}
              <div
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  hoveredProject === project.id
                    ? "grayscale-0 brightness-100 scale-105"
                    : "grayscale brightness-50 md:grayscale md:brightness-50 scale-100"
                }`}
              >
                {project.thumbnail_url ? (
                  <img
                    src={project.thumbnail_url}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* Gradient placeholder */
                  <div
                    className={`w-full h-full ${
                      index === 0
                        ? "bg-gradient-to-br from-[#2a1a3a] to-[#1a2a3a]"
                        : index === 1
                        ? "bg-gradient-to-br from-[#1a3a2a] to-[#2a3a1a]"
                        : index === 2
                        ? "bg-gradient-to-br from-[#3a2a1a] to-[#3a1a2a]"
                        : "bg-gradient-to-br from-[#1a2a3a] to-[#3a2a1a]"
                    }`}
                  />
                )}
              </div>

              {/* Overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ${
                  hoveredProject === project.id ? "opacity-100" : "opacity-0 md:opacity-0"
                }`}
              />

              {/* Always visible on mobile */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:hidden" />

              {/* Project Number (always visible) */}
              <div className="absolute top-6 left-6 z-10">
                <span className="text-editorial-caption text-white/40">
                  {project.id}
                </span>
              </div>

              {/* Content — revealed on hover (desktop) / always visible (mobile) */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 transition-all duration-500 ${
                  hoveredProject === project.id
                    ? "translate-y-0 opacity-100"
                    : "md:translate-y-4 md:opacity-0 translate-y-0 opacity-100"
                }`}
              >
                <p className="text-editorial-caption text-white/50 mb-2">
                  {project.tags}
                </p>
                <h3 className="text-editorial-subheading text-white font-semibold mb-3">
                  {project.title}
                </h3>
                <p className="text-editorial-body text-white/70 text-sm line-clamp-2 md:line-clamp-3">
                  {project.description}
                </p>

                {/* View link */}
                <motion.div
                  className="mt-4 inline-flex items-center gap-2 text-editorial-caption text-white/50 hover:text-white transition-colors"
                  initial={false}
                  animate={
                    hoveredProject === project.id
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -10 }
                  }
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <span>VIEW PROJECT</span>
                  <span>→</span>
                </motion.div>
              </div>

              {/* Corner accent */}
              <div
                className={`absolute top-0 right-0 w-12 h-12 border-t border-r transition-all duration-500 ${
                  hoveredProject === project.id
                    ? "border-white/30 scale-100"
                    : "border-white/0 scale-75"
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
