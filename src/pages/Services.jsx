import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Utensils, Truck, Wine, PartyPopper } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Utensils className="h-10 w-10 text-primary" />,
      title: "Private Dining",
      description: "Exclusive dining rooms for your special occasions. Personalized menus and dedicated service staff.",
      price: "From $100/person"
    },
    {
      icon: <Truck className="h-10 w-10 text-primary" />,
      title: "Premium Catering",
      description: "Bring the Savoria experience to your event. Full-service catering for weddings, corporate events, and parties.",
      price: "Custom Quotes"
    },
    {
      icon: <Wine className="h-10 w-10 text-primary" />,
      title: "Wine Tasting",
      description: "Monthly wine tasting events featuring our sommelier's curated selection of vintage wines.",
      price: "$80/person"
    },
    {
      icon: <PartyPopper className="h-10 w-10 text-primary" />,
      title: "Event Hosting",
      description: "Rent our entire venue for large scale events. Includes full kitchen and bar access.",
      price: "Inquire for pricing"
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      <section className="bg-secondary py-20 text-secondary-foreground">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Our Services</Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Beyond Just Dining</h1>
          <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
            We offer a range of premium services to elevate your culinary experience, whether at our restaurant or your chosen venue.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-border/50 shadow-md hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className="mb-4 p-3 bg-primary/10 w-fit rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="font-serif text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>
                  <p className="font-semibold text-primary">{service.price}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full group-hover:border-primary group-hover:text-primary">Learn More</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">Ready to plan your event?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Contact our events team today to discuss your requirements and get a personalized quote.
          </p>
          <Button size="lg" className="px-8">Contact Events Team</Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
