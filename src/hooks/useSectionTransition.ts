import { useState, useEffect, useCallback } from "react";

type Section = "hero" | "about" | "works" | "contact";

export const useSectionTransition = () => {
  const [activeSection, setActiveSection] = useState<Section>("hero");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateToSection = useCallback((sectionId: Section) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setActiveSection(sectionId);

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }

    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  useEffect(() => {
    const sections: Section[] = ["hero", "about", "works", "contact"];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            setActiveSection(entry.target.id as Section);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return { activeSection, navigateToSection, isTransitioning };
};
