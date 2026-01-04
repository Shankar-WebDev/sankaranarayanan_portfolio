import { AboutSection } from "./sections/AboutSection";
import { ContactSection } from "./sections/ContactSection";
import { EducationSection } from "./sections/EducationSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { SkillsSection } from "./sections/SkillsSection";

export default function PortfolioContent() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      {/* <TestimonialsSection /> */}
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
      {/* <CertificationsSection /> */}
      {/* <AchievementsSection /> */}
      {/* <ServicesSection /> */}
      {/* <BlogSection /> */}
      <ContactSection />
    </>
  );
}
