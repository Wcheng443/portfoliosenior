import { ChevronDown } from "lucide-react";
import heroBg from "@assets/generated_images/dark_academia_hero_background.png";

export default function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      
      <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
        <h1 
          className="text-5xl md:text-7xl font-serif font-bold tracking-tight animate-fade-in-up bg-gradient-to-r from-foreground via-accent to-primary bg-clip-text text-transparent" 
          style={{ animationDelay: '0.2s', opacity: 0 }}
          data-testid="text-name"
        >
          William Cheng
        </h1>
        <p 
          className="text-xl md:text-2xl text-muted-foreground font-light animate-fade-in-up" 
          style={{ animationDelay: '0.4s', opacity: 0 }}
          data-testid="text-tagline"
        >
          High School Senior · Aspiring Developer
        </p>
        <p 
          className="text-base md:text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
          style={{ animationDelay: '0.6s', opacity: 0 }}
        >
          Building clean, functional websites one line of code at a time.
        </p>
      </div>

      <button
        onClick={scrollToProjects}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 hover-elevate active-elevate-2 rounded-full p-2 animate-bounce z-10"
        data-testid="button-scroll-down"
        aria-label="Scroll to projects"
      >
        <ChevronDown className="h-6 w-6 text-foreground/70" />
      </button>
    </section>
  );
}
