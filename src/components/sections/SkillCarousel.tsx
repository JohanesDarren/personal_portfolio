'use client';

import React from 'react';
import {
  SiPhp, SiLaravel, SiDart, SiFlutter, SiPython,
  SiGooglesheets, SiGooglegemini,
  SiVercel, SiGit, SiGithub, SiNextdotjs, SiNodedotjs,
  SiHtml5, SiCss, SiTailwindcss, SiBootstrap,
  SiMysql, SiPostgresql, SiMongodb,
  SiSupabase, SiPostman, SiXampp, SiAnthropic
} from 'react-icons/si';

// Some icons might not be in si natively on all versions, using fa6 for fallbacks or specific ones
import {
  FaJava, FaBrain, FaRocket, FaUsers, FaServer, FaDesktop, FaGoogle, FaGears, FaCode
} from 'react-icons/fa6';

// Define the skill type
type Skill = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

// Map exactly to the user's requested skills
const skills: Skill[] = [
  { name: 'PHP', icon: SiPhp },
  { name: 'Laravel', icon: SiLaravel },
  { name: 'Dart', icon: SiDart },
  { name: 'Flutter', icon: SiFlutter },
  { name: 'Python', icon: SiPython },
  { name: 'Java', icon: FaJava },
  { name: 'JavaFX', icon: FaDesktop },
  { name: 'Google Apps Script', icon: FaGoogle },
  { name: 'Google Sheets', icon: SiGooglesheets },
  { name: 'Google AI Studio', icon: FaGoogle }, // Fallback to generic Google
  { name: 'Gemini API', icon: SiGooglegemini },
  { name: 'Prompt Engineering', icon: FaBrain },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Git & GitHub', icon: SiGithub },
  { name: 'Camunda Modeler', icon: FaGears },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'HTML', icon: SiHtml5 },
  { name: 'CSS', icon: SiCss },
  { name: 'Antigravity', icon: FaRocket },
  { name: 'Claude', icon: SiAnthropic },
  { name: 'SCRUM', icon: FaUsers },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Bootstrap', icon: SiBootstrap },
  { name: 'VS Code', icon: FaCode },
  { name: 'MySQL', icon: SiMysql },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'Postman', icon: SiPostman },
  { name: 'XAMPP', icon: SiXampp },
  { name: 'Laragon', icon: FaServer }, // Fallback for Laragon
];

export default function SkillCarousel() {
  return (
    <section className="w-full py-8 bg-black overflow-hidden border-y border-[#1a1a1a]">
      {/* Container for the scrolling track */}
      <div className="relative flex w-full items-center">
        
        {/* 
          The track containing our items.
          We use hover:[animation-play-state:paused] for the pause-on-hover effect.
          The width is set to fit-content (w-fit) so the marquee animation translates it perfectly by 50%.
        */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          
          {/* First set of items */}
          <div className="flex items-center gap-10 px-5 w-max">
            {skills.map((skill, index) => (
              <div
                key={`skill-1-${index}`}
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors duration-300 group cursor-default"
              >
                <skill.icon className="text-2xl group-hover:scale-110 transition-transform duration-300" />
                <span className="font-heading text-[13px] uppercase tracking-[0.2em] whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicated set of items for seamless infinite scroll */}
          <div className="flex items-center gap-10 px-5 w-max">
            {skills.map((skill, index) => (
              <div
                key={`skill-2-${index}`}
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors duration-300 group cursor-default"
              >
                <skill.icon className="text-2xl group-hover:scale-110 transition-transform duration-300" />
                <span className="font-heading text-[13px] uppercase tracking-[0.2em] whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
          
        </div>
        
        {/* Edge Gradients for sleek fade-in/out effect */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
        
      </div>
    </section>
  );
}
