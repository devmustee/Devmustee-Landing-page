import { Button } from "@/components/ui/button";
import { Github, Twitter, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/devmustee",
      label: "GitHub",
      color: "hover:text-primary"
    },
    {
      icon: Twitter,
      href: "https://twitter.com/devmustee",
      label: "Twitter",
      color: "hover:text-secondary"
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/devmustee",
      label: "LinkedIn",
      color: "hover:text-accent"
    }
  ];

  return (
    <footer className="py-12 px-6 border-t border-border/50">
      <div className="max-w-4xl mx-auto">
        {/* Projects Section Placeholder */}
        <div id="projects" className="mb-16 text-center">
          <div className="glass-card p-12 rounded-3xl">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Projects Coming Soon
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              I'm currently working on some exciting projects that will showcase my skills and passion for frontend development.
            </p>
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center glow-primary">
                <Heart className="h-8 w-8 text-white animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-8">
          {socialLinks.map((link, index) => {
            const IconComponent = link.icon;
            
            return (
              <Button
                key={index}
                variant="glass"
                size="icon"
                asChild
                className={`w-12 h-12 rounded-full transition-smooth ${link.color}`}
              >
                <a 
                  href={link.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <IconComponent className="h-5 w-5" />
                </a>
              </Button>
            );
          })}
        </div>

        {/* Copyright */}
        <div className="text-center text-muted-foreground">
          <p className="text-sm">
            © 2025 Devmustee. Built with passion and modern web technologies.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;