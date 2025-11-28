import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ArrowRight, Clock, Users, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const featuredDishes = [
    {
      id: 1,
      name: "Truffle Mushroom Burger",
      description: "Wagyu beef patty, truffle aioli, swiss cheese, and sautéed wild mushrooms on a brioche bun.",
      price: "$24",
      image: "https://images.unsplash.com/photo-1641242307123-80488916bac0?auto=format&fit=crop&q=80&w=800",
      rating: 4.9,
      tag: "Bestseller"
    },
    {
      id: 2,
      name: "Seafood Linguine",
      description: "Fresh handmade pasta with scallops, prawns, and mussels in a white wine garlic sauce.",
      price: "$32",
      image: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&q=80&w=800",
      rating: 4.8,
      tag: "Chef's Choice"
    },
    {
      id: 3,
      name: "Pan-Seared Scallops",
      description: "Jumbo scallops served with cauliflower purée, crispy pancetta, and herb oil.",
      price: "$28",
      image: "https://images.unsplash.com/photo-1587041069967-46182efac1f9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2NhbGxvcHN8ZW58MHx8MHx8fDA%3D",
      rating: 4.9,
      tag: "New"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1761095596755-99ba58997720?auto=format&fit=crop&q=80&w=2000" 
            alt="Chef plating dish" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center md:text-left">
          <div className="max-w-3xl animate-fade-in-up">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-primary/90 text-primary-foreground border-none">
              Award Winning Cuisine
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Taste the Art of <br />
              <span className="text-primary">Modern Dining</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl leading-relaxed">
              Experience a symphony of flavors crafted with passion. Where culinary tradition meets modern innovation in every bite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" className="text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Book a Table
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                View Menu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features / Info Strip */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-sm border border-border/50">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <Clock className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">Opening Hours</h3>
                <p className="text-muted-foreground text-sm">Mon-Sun: 10am - 11pm</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-sm border border-border/50">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <MapPin className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">Location</h3>
                <p className="text-muted-foreground text-sm">123 Culinary Ave, NY</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-sm border border-border/50">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <Users className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">Bookings</h3>
                <p className="text-muted-foreground text-sm">Reservations Recommended</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-foreground">Signature Dishes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Curated by our executive chef, these dishes represent the pinnacle of our culinary philosophy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <Card key={dish.id} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-card">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <Badge className="absolute top-4 right-4 bg-white/90 text-foreground backdrop-blur-sm hover:bg-white">
                    {dish.tag}
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="font-serif text-xl">{dish.name}</CardTitle>
                    <span className="text-primary font-bold text-lg">{dish.price}</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 text-sm">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-medium text-foreground">{dish.rating}</span>
                    <span className="text-muted-foreground">(120+ reviews)</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base line-clamp-2">
                    {dish.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" variant="secondary">
                    Order Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services">
                <Button variant="outline" size="lg" className="gap-2">
                View Full Menu <ArrowRight className="h-4 w-4" />
                </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="outline" className="mb-6 text-primary border-primary/30">Testimonials</Badge>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">What Our Guests Say</h2>
              <p className="text-secondary-foreground/80 text-lg mb-8 leading-relaxed">
                "The best dining experience I've had in years. The attention to detail in every dish is simply remarkable. Highly recommended for anyone who appreciates fine food."
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                  JD
                </div>
                <div>
                  <h4 className="font-bold font-serif">James Doe</h4>
                  <p className="text-sm text-secondary-foreground/60">Food Critic</p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1613274554329-70f997f5789f?auto=format&fit=crop&q=80&w=1000" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
