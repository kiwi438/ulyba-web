import { useParallax } from "@/hooks/useParallax";
import MagneticButton from "@/components/MagneticButton";

const Hero = () => {
  const parallax1 = useParallax(0.3);
  const parallax2 = useParallax(0.2);
  const parallax3 = useParallax(0.15);
  const parallax4 = useParallax(0.4);
  const parallax5 = useParallax(-0.1);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center bg-background relative overflow-hidden px-6 md:px-12 lg:px-20"
    >
      {/* Subtle grid pattern with pink tint and parallax */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--pink-soft)/0.15)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--pink-soft)/0.15)_1px,transparent_1px)] bg-[size:4rem_4rem] transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${parallax5}px)` }}
      />
      
      {/* Pink gradient orbs with parallax - enhanced layers */}
      <div 
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-pink-soft/20 rounded-full blur-[100px] transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax1}px) scale(${1 + parallax1 * 0.0005})` }}
      />
      <div 
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-lavender/15 rounded-full blur-[100px] transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax2}px) scale(${1 + parallax2 * 0.0003})` }}
      />
      
      {/* Additional parallax layers */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-soft/5 rounded-full blur-[150px] transition-transform duration-100 ease-out"
        style={{ transform: `translate(-50%, calc(-50% + ${parallax3}px))` }}
      />
      <div 
        className="absolute top-10 left-10 w-24 h-24 border border-pink-soft/20 rounded-full transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax4}px) rotate(${parallax4 * 0.5}deg)` }}
      />
      <div 
        className="absolute bottom-20 right-20 w-16 h-16 border border-lavender/30 rounded-full transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax2 * 1.5}px) rotate(${-parallax2 * 0.3}deg)` }}
      />
      <div 
        className="absolute top-1/3 right-10 w-3 h-3 bg-pink-soft/40 rounded-full transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax4 * 1.2}px)` }}
      />
      <div 
        className="absolute bottom-1/3 left-20 w-2 h-2 bg-lavender/50 rounded-full transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax1 * 0.8}px)` }}
      />
      <div 
        className="absolute top-20 right-1/3 w-1 h-20 bg-gradient-to-b from-pink-soft/30 to-transparent transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax3 * 1.5}px)` }}
      />
      
      <div className="relative z-10 max-w-5xl">
        {/* Big Typography First */}
        <h1 className="font-display text-[clamp(4rem,15vw,12rem)] font-black leading-[0.85] tracking-[-0.04em] mb-8">
          <span className="block text-foreground animate-fade-up">EMOJI</span>
          <span 
            className="block text-pink-soft animate-fade-up" 
            style={{ animationDelay: "0.05s" }}
          >
            GIRL
          </span>
        </h1>
        
        {/* Info Section */}
        <div 
          className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="max-w-sm">
            <p className="font-body text-muted-foreground text-base leading-relaxed">
              Digital artist & illustrator crafting playful visuals that spark joy and connection.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <MagneticButton
              as="a"
              href="#works"
              strength={0.4}
              className="group flex items-center gap-2 px-5 py-2.5 bg-pink-soft text-foreground rounded-full font-body text-sm font-medium transition-all duration-200 hover:bg-pink-medium hover:scale-[1.02] active:scale-[0.98]"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Works
              <svg 
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#about"
              strength={0.4}
              className="px-5 py-2.5 border border-pink-soft/50 text-foreground rounded-full font-body text-sm font-medium transition-all duration-200 hover:bg-pink-soft/10 hover:border-pink-soft"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              About
            </MagneticButton>
          </div>
        </div>
        
        {/* Status indicator with pink accent */}
        <div 
          className="flex items-center gap-2 mt-16 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="w-2 h-2 bg-pink-medium rounded-full animate-pulse" />
          <span className="font-body text-xs text-muted-foreground uppercase tracking-wider">
            Available for projects
          </span>
        </div>
      </div>
      
      {/* Minimal scroll indicator */}
      <div className="absolute bottom-8 left-6 md:left-12 lg:left-20">
        <span className="font-body text-xs text-pink-soft/60 uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">
          Scroll
        </span>
      </div>
    </section>
  );
};

export default Hero;
