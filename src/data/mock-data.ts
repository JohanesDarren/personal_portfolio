// ===========================================
// Mock Data — Mirrors Google Sheets Schema
// ===========================================

export interface ProfileEntry {
  key: string;
  value: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  tags: string;
  description: string;
  thumbnail_url: string;
}

export interface SkillEntry {
  category: string;
  percentage: number;
  details: string;
}

// --- Profile (Key-Value) ---
export const profileData: Record<string, string> = {
  name: "JOHANES DARREN YEHUDA",
  headline: "ENGINEERING & MULTIMEDIA SPECIALIST",
  subtext:
    "Versatile professional blending laboratory analysis, digital product architecture, and fast-paced operational workflows.",
  about_text:
    "I am a detail-oriented professional with a unique blend of experience spanning laboratory analysis, multimedia production, and operational management. I focus on cross-functional collaboration and optimizing workflows to deliver high-quality, timely results. My goal is to drive innovation and continuous improvement in every environment I step into.",
  vision:
    "To bridge the gap between technical system architecture and compelling creative storytelling.",
  mission:
    "To engineer platforms and curate media that elevate user experiences and streamline complex operations.",
  email: "johanesdarren13@gmail.com",
  phone: "+62 823 2090 8035",
  instagram: "@jodarren_",
};

// --- Experience ---
export const experienceData: ExperienceEntry[] = [
  {
    id: "01",
    company: "KO+LAB",
    role: "LAB MEMBER",
    period: "JAN 2025 — PRESENT",
    description:
      "Executed precise experiments, optimized sample prep procedures, and analyzed data trends to inform strategic R&D directions.",
  },
  {
    id: "02",
    company: "DREAMLAND",
    role: "MULTIMEDIA SPECIALIST",
    period: "APR 2023 — APR 2024",
    description:
      "Curated social content, streamlined content workflows, and accelerated time-to-publish without compromising quality.",
  },
  {
    id: "03",
    company: "SEROJA BAKE & PULLMAN",
    role: "KITCHEN OPERATIONS",
    period: "SEP 2022 — PRESENT",
    description:
      "Mastered fast-paced operational workflows, inventory auditing, and strict quality control under pressure.",
  },
];

// --- Projects ---
export const projectsData: ProjectEntry[] = [
  {
    id: "01",
    title: "ComputerVision Presence",
    tags: "Machine Learning / Computer Vision",
    description:
      "Developed a computer vision system for presence detection at Sentra Kreasi, leveraging ML models for real-time facial recognition and attendance tracking.",
    thumbnail_url: "/computervision.jpeg",
  },
  {
    id: "02",
    title: "KITASOHIB",
    tags: "Project Manager / Full Stack",
    description:
      "Led full-stack development and project management of a collaborative platform, coordinating cross-functional teams to deliver on time.",
    thumbnail_url: "/kitasohib.jpeg",
  },
  {
    id: "03",
    title: "Bestari Project",
    tags: "IoT / Hardware Integration",
    description:
      "Engineered an IoT solution integrating hardware sensors with cloud infrastructure for real-time environmental monitoring and data analysis.",
    thumbnail_url: "/bestari 1.jpeg",
  },
  {
    id: "04",
    title: "MULTIMEDIA AWARDS",
    tags: "Videography / Photography",
    description:
      "Produced award-winning multimedia content spanning videography and photography, showcasing creative storytelling through visual media.",
    thumbnail_url: "/mulmed.jpeg",
  },
];

// --- Skills ---
export const skillsData: SkillEntry[] = [
  {
    category: "Technical & Development",
    percentage: 90,
    details: "Coding, Software Development, Wireframing, Prototyping",
  },
  {
    category: "Creative & Multimedia",
    percentage: 85,
    details:
      "Video Editing, Photography, Creative Writing, Content Curation",
  },
  {
    category: "Management & Operations",
    percentage: 90,
    details:
      "Project Planning, Workflow Optimization, Cross-functional Collaboration, Quality Control",
  },
];
