import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const works = [
  {
    id: 1,
    title: "Dreamy Characters",
    category: "Illustration",
    emoji: "🌸",
    color: "from-pink-soft/50 to-lavender/30",
  },
  {
    id: 2,
    title: "Brand Identity",
    category: "Branding",
    emoji: "✨",
    color: "from-lavender/40 to-pink-soft/30",
  },
  {
    id: 3,
    title: "Emoji Collection",
    category: "Character Design",
    emoji: "😊",
    color: "from-pink-medium/40 to-pink-soft/30",
  },
  {
    id: 4,
    title: "Sticker Pack",
    category: "Digital Art",
    emoji: "🎀",
    color: "from-pink-soft/40 to-ice/60",
  },
  {
    id: 5,
    title: "UI Illustrations",
    category: "Product Design",
    emoji: "💖",
    color: "from-lavender/30 to-pink-soft/50",
  },
  {
    id: 6,
    title: "Social Graphics",
    category: "Marketing",
    emoji: "🌟",
    color: "from-ice to-pink-soft/30",
  },
];

const Works = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal({ threshold: 0.2 });
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="works" className="py-32 bg-pink-soft/10">
      <div className="container mx-auto px-6">
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-2 bg-pink-soft/40 text-foreground rounded-full font-body text-sm mb-4">
            portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Selected Works
          </h2>
          <p className="font-body text-muted-foreground max-w-md mx-auto">
            A collection of projects that showcase my love for playful, colorful design
          </p>
        </div>

        <div 
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {works.map((work, index) => (
            <div
              key={work.id}
              className={`group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ${
                gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: gridVisible ? `${index * 100}ms` : "0ms" }}
              onMouseEnter={() => setHoveredId(work.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${work.color} transition-transform duration-500 group-hover:scale-105`}
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className={`text-8xl transition-all duration-500 ${
                    hoveredId === work.id ? "scale-125" : "scale-100"
                  }`}
                >
                  {work.emoji}
                </span>
              </div>

              <div
                className={`absolute inset-0 bg-foreground/80 flex flex-col justify-end p-6 transition-opacity duration-300 ${
                  hoveredId === work.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="font-body text-sm text-pink-soft mb-2">{work.category}</span>
                <h3 className="font-display text-2xl font-bold text-background mb-4">
                  {work.title}
                </h3>
                <div className="flex items-center gap-2 text-background/80 font-body text-sm">
                  <span>View project</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
