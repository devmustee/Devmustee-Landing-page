import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/50 via-transparent to-background/80" />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        <div className="floating absolute top-20 left-10 w-4 h-4 bg-primary/30 rounded-full blur-sm" />
        <div className="floating absolute top-40 right-20 w-6 h-6 bg-secondary/30 rounded-full blur-sm" style={{ animationDelay: '2s' }} />
        <div className="floating absolute bottom-40 left-20 w-3 h-3 bg-accent/30 rounded-full blur-sm" style={{ animationDelay: '4s' }} />
        <div className="floating absolute bottom-20 right-10 w-5 h-5 bg-primary/30 rounded-full blur-sm" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="glass-card p-12 rounded-3xl">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            Devmustee
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light">
            Frontend Developer & Web Experience Builder
          </p>
          
          <p className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Crafting beautiful, functional, and user-friendly web experiences that bridge design and functionality with modern technologies.
          </p>
          
          <Button 
            variant="hero" 
            size="lg" 
            onClick={scrollToProjects}
            className="text-lg px-8 py-4 rounded-full font-semibold group"
          >
            View My Projects
            <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground/60">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;