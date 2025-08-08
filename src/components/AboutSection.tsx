import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import developerAvatar from "@/assets/developer-avatar.jpg";

const AboutSection = () => {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          About Me
        </h2>
        <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
      </div>

      <Card className="glass-card border-0 max-w-4xl mx-auto">
        <CardContent className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                Passionate about creating digital experiences
              </h3>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Hi, I'm <span className="gradient-text font-semibold">Devmustee</span>, 
                  a passionate frontend developer with a love for creating beautiful and 
                  functional web experiences.
                </p>
                
                <p>
                  My passion lies in transforming ideas into interactive digital experiences 
                  that users love. I believe great web development is the perfect blend of 
                  creativity, technical skill, and user-centered thinking.
                </p>
                
                <p>
                  <span className="text-primary font-semibold">My mission:</span> To craft 
                  beautiful, functional, and user-friendly web experiences that bridge design 
                  and functionality, making the web a more delightful place for everyone.
                </p>
              </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-primary rounded-full opacity-30 group-hover:opacity-50 transition-opacity blur-xl" />
                <Avatar className="w-64 h-64 border-4 border-white/20 relative z-10 hover-scale">
                  <AvatarImage src={developerAvatar} alt="Devmustee" className="object-cover" />
                  <AvatarFallback className="text-4xl font-bold bg-gradient-primary">DM</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default AboutSection;