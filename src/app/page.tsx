import HeroSection from "@/components/sections/HeroSection";
import SkillCarousel from "@/components/sections/SkillCarousel";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ScrapbookProjects from "@/components/sections/ScrapbookProjects";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SkillCarousel />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ScrapbookProjects />
      <FooterSection />
    </>
  );
}
