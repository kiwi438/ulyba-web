import { Sparkles, Heart, Palette } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useParallax } from "@/hooks/useParallax";

const About = () => {
  const skills = [
    { icon: Palette, label: "Digital Art", description: "Creating vibrant illustrations" },
    { icon: Sparkles, label: "Character Design", description: "Cute & expressive characters" },
    { icon: Heart, label: "Branding", description: "Playful visual identities" },
  ];

  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ threshold: 0.2 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal({ threshold: 0.2 });
  const parallax = useParallax(0.15);

  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      {/* Pink gradient background with parallax */}
      <div 
        className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-pink-soft/15 rounded-full blur-[100px] transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax}px)` }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div 
            ref={contentRef}
            className={`space-y-8 transition-all duration-700 ${
              contentVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div>
              <span className="inline-block px-4 py-2 bg-pink-soft/40 text-foreground rounded-full font-body text-sm mb-4">
                about me
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                Hi, I'm the girl behind the emojis
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed">
                I'm a digital artist passionate about creating illustrations that bring joy and personality to every project. 
                With a love for soft colors and playful characters, I transform ideas into visual stories that connect with people.
              </p>
            </div>
            
            <div className="grid gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill.label}
                  className={`flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-pink-soft/20 transition-all duration-500 group ${
                    contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: contentVisible ? `${300 + index * 100}ms` : "0ms" }}
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-soft/30 flex items-center justify-center group-hover:bg-pink-soft/50 transition-colors">
                    <skill.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{skill.label}</h3>
                    <p className="font-body text-sm text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div 
            ref={imageRef}
            className={`relative transition-all duration-700 delay-200 ${
              imageVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-pink-soft/40 via-lavender/20 to-ice overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[200px] animate-float">🤓</span>
              </div>
              {/* Decorative floating elements */}
              <div className="absolute top-8 right-8 w-4 h-4 bg-pink-soft rounded-full animate-[floatCircle_4s_ease-in-out_infinite]" />
              <div className="absolute bottom-16 left-8 w-6 h-6 bg-pink-medium rounded-full animate-[floatCircle_5s_ease-in-out_infinite_0.5s]" />
              <div className="absolute top-1/3 left-12 w-3 h-3 bg-lavender rounded-full animate-[floatCircle_3.5s_ease-in-out_infinite_1s]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
