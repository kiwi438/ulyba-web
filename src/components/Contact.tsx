import { Mail, Instagram, Twitter } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useParallax } from "@/hooks/useParallax";

const Contact = () => {
  const socials = [
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:hello@emojigirl.art" },
  ];

  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const parallax1 = useParallax(0.1);
  const parallax2 = useParallax(0.18);

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative pink background with parallax */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-pink-soft/20 rounded-full blur-[100px] transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax1}px)` }}
      />
      <div 
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-lavender/15 rounded-full blur-[100px] transition-transform duration-100 ease-out"
        style={{ transform: `translateY(${parallax2}px)` }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={ref}
          className={`max-w-2xl mx-auto text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-block px-4 py-2 bg-pink-soft/40 text-foreground rounded-full font-body text-sm mb-4">
            get in touch
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Let's create something beautiful together
          </h2>
          <p className="font-body text-lg text-muted-foreground mb-10">
            Have a project in mind? I'd love to hear about it. Drop me a message and let's make magic happen!
          </p>

          <a
            href="mailto:hello@emojigirl.art"
            className={`inline-flex items-center gap-3 px-8 py-4 bg-pink-soft text-foreground rounded-full font-body font-medium text-lg hover:bg-pink-medium hover:shadow-glow transition-all duration-300 hover:-translate-y-1 mb-12 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
          >
            <Mail className="w-5 h-5" />
            hello@emojigirl.art
          </a>

          <div className="flex items-center justify-center gap-4">
            {socials.map((social, index) => (
              <a
                key={social.label}
                href={social.href}
                className={`w-12 h-12 rounded-full bg-pink-soft/30 flex items-center justify-center text-foreground hover:bg-pink-soft transition-all duration-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms" }}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
