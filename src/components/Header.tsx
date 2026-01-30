import { useState, useEffect } from "react";
import { useSectionTransition } from "@/hooks/useSectionTransition";
import MagneticButton from "@/components/MagneticButton";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, navigateToSection } = useSectionTransition();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["about", "works", "contact"] as const;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-lg shadow-soft py-4" : "py-6"
      }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => navigateToSection("hero")}
          className={`font-display text-xl font-bold tracking-tight transition-colors ${
            activeSection === "hero" ? "text-pink-soft" : "text-foreground hover:text-primary"
          }`}
        >
          emoji girl
        </button>
        
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => navigateToSection(item)}
                className={`font-body text-sm transition-colors relative group ${
                  activeSection === item ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
                <span 
                  className={`absolute -bottom-1 left-0 h-0.5 bg-pink-soft transition-all duration-300 ${
                    activeSection === item ? "w-full" : "w-0 group-hover:w-full"
                  }`} 
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <MagneticButton
            onClick={() => navigateToSection("contact")}
            strength={0.4}
            className="px-5 py-2 bg-primary text-primary-foreground rounded-full font-body text-sm font-medium hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5"
          >
            say hi
          </MagneticButton>
        </div>
      </nav>
    </header>
  );
};

export default Header;
