'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { projectsData } from '@/data/mock-data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function ScrapbookProjects() {
  const containerRef = useRef<HTMLElement>(null);
  const pagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!pagesRef.current.length || !containerRef.current) return;

    const validPages = pagesRef.current.filter(Boolean) as HTMLDivElement[];
    
    // We want to flip all projects EXCEPT the very last one. 
    const pagesToFlip = validPages.slice(0, -1);

    // Set initial 3D properties for the flip effect on ALL pages
    gsap.set(validPages, { 
      transformOrigin: 'left center',
      transformStyle: 'preserve-3d',
      backfaceVisibility: 'hidden'
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        // Increased scroll distance (from 150vh to 250vh per page) for a much slower, smoother scrub
        end: `+=${pagesToFlip.length * 250}vh`, 
        pin: true,
        scrub: 1.5, 
      }
    });

    tl.to({}, { duration: 0.5 });

    pagesToFlip.forEach((page) => {
      tl.to(page, {
        rotateY: -180,
        ease: 'power1.inOut',
        duration: 1
      });
      tl.to({}, { duration: 0.2 });
    });

    tl.to({}, { duration: 0.5 });

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full bg-transparent m-0 p-0 relative"
      style={{ perspective: '2500px' }}
    >
      <div className="h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Section Header */}
        <div className="absolute top-8 md:top-12 left-0 w-full text-center z-10 pointer-events-none">
          <h2 className="font-heading text-4xl md:text-6xl text-white uppercase font-bold tracking-tighter drop-shadow-md">
            Selected <span className="italic text-white/50 font-light">Work</span>
          </h2>
        </div>

        {/* The 3D Book Container */}
        <div 
          className="relative w-full max-w-6xl h-[75vh] md:h-[70vh] flex justify-center mt-16 md:mt-24 px-4 md:px-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Layout Configuration - Much wider for side-by-side view */}
          <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}>
            
            {projectsData.map((proj, i) => (
              <div 
                key={proj.id}
                ref={(el) => {
                  pagesRef.current[i] = el;
                }}
                className="absolute top-0 left-0 w-full h-full bg-[#050505] shadow-[0_0_40px_rgba(0,0,0,0.9)] border border-[#2a2a2a] flex flex-col-reverse md:flex-row overflow-hidden group"
                style={{ zIndex: projectsData.length - i }}
              >
                {/* Left Side: Clean Content Area */}
                <div className="w-full md:w-1/2 h-[45%] md:h-full flex flex-col justify-center p-8 md:p-16 relative">
                  {/* Minimalist Index */}
                  <div className="absolute top-6 left-8 md:top-12 md:left-16 font-heading text-xs md:text-sm text-white/30 tracking-[0.2em] uppercase">
                    {proj.id} / 0{projectsData.length}
                  </div>

                  <h3 className="font-heading text-3xl md:text-5xl font-bold uppercase text-white leading-tight mb-4 mt-4 md:mt-0">
                    {proj.title}
                  </h3>
                  
                  <div className="mb-6">
                    <span className="inline-block border border-white/20 text-white/70 text-[9px] md:text-xs uppercase tracking-[0.2em] px-3 py-1.5 font-heading bg-white/5">
                      {proj.tags}
                    </span>
                  </div>

                  <p className="font-body text-sm md:text-lg text-white/60 leading-relaxed font-light">
                    {proj.description}
                  </p>
                </div>

                {/* Right Side: Massive Image Area */}
                <div className="w-full md:w-1/2 h-[55%] md:h-full shrink-0 bg-[#111] relative overflow-hidden border-b md:border-b-0 md:border-l border-[#1a1a1a]">
                  <img 
                    src={proj.thumbnail_url} 
                    alt={proj.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-80 filter grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                
              </div>
            ))}

            {/* Back Cover Foundation */}
            <div 
              className="absolute top-0 left-0 w-full h-full bg-[#050505] border border-[#1a1a1a] shadow-[inset_0_0_50px_rgba(0,0,0,1)]"
              style={{ zIndex: 0 }}
            />
          </div>
        </div>
        
      </div>
    </section>
  );
}
