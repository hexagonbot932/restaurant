import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const About = () => {
  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-none">Our Story</Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Passion on a Plate</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Founded in 2010, Savoria started with a simple mission: to bring authentic, soul-warming flavors to the modern table.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1681270543584-8e541a1bb056?auto=format&fit=crop&q=80&w=1000" 
                alt="Chef Cooking" 
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-xl border border-border max-w-xs hidden md:block">
                <p className="font-serif italic text-lg text-foreground">"Cooking is an art, but eating is a passion."</p>
                <p className="text-primary font-bold mt-2">- Chef Marco</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Meet The Chef</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Chef Marco Rossi brings over 20 years of culinary expertise to Savoria. Having trained in the finest kitchens of Italy and France, he combines traditional techniques with modern innovation. His philosophy is simple: respect the ingredients.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold font-serif">Our Philosophy</h3>
                <div className="grid gap-4">
                  {[
                    "Farm-to-table ingredients sourced locally",
                    "Sustainable cooking practices",
                    "Zero-waste initiatives",
                    "Authentic recipes with a modern twist"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button size="lg" className="mt-4">View Our Awards</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
