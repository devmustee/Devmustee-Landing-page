import { Card, CardContent } from "@/components/ui/card";
import { Palette, Zap, Smartphone, Code } from "lucide-react";

const PassionsSection = () => {
  const passions = [
    {
      icon: Palette,
      title: "UX/UI Design",
      description: "Creating intuitive and beautiful user interfaces that enhance user experience and engagement.",
      gradient: "from-primary to-secondary"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Building lightning-fast web applications with optimized code and best practices.",
      gradient: "from-secondary to-accent"
    },
    {
      icon: Code,
      title: "Creative Coding",
      description: "Exploring the intersection of art and technology through innovative web solutions.",
      gradient: "from-accent to-primary"
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Ensuring seamless experiences across all devices with mobile-first development.",
      gradient: "from-primary to-accent"
    }
  ];

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          My Passions
        </h2>
        <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-6" />
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          What drives me to create exceptional digital experiences
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {passions.map((passion, index) => {
          const IconComponent = passion.icon;
          
          return (
            <Card 
              key={index} 
              className="glass-card border-0 group hover-scale cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center h-full flex flex-col">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${passion.gradient} flex items-center justify-center group-hover:glow-primary transition-all duration-500`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {passion.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed flex-grow">
                  {passion.description}
                </p>
                
                <div className={`mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r ${passion.gradient} rounded transition-all duration-500 mx-auto`} />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default PassionsSection;