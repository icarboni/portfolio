import { Button } from "../ui/button";
import AboutSection from "./Sections/AboutSection";
import ContactSection from "./Sections/ContactSection";
import ProjectsSection from "./Sections/ProjectSection";
import Section from "./Sections/Section";
import SkillSection from "./Sections/SkillsSection";

export const Interface = () => {
  return (
    <div className="flex flex-col items-center w-screen">
      <AboutSection />
      <SkillSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};