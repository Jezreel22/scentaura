import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";

/**
 * Home Page - Luxe Minimalist Design
 * Hero section with product showcase and recommendation system entry point
 */
export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <nav className="container flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              ScentAura
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setLocation("/products")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Shop
            </button>
            <button
              onClick={() => setLocation("/recommendations")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Find Your Scent
            </button>
            <button
              onClick={() => setLocation("/cart")}
              className="relative p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <ShoppingBag className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container grid grid-cols-2 gap-12 items-center py-20 md:py-32">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-6xl md:text-7xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Discover Your
                <span className="text-primary"> Perfect Scent</span>
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-md">
                Personalized perfume and body care recommendations tailored to your skin type and preferences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={() => setLocation("/recommendations")}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-semibold"
              >
                Get Recommendations
              </Button>
              <Button
                onClick={() => setLocation("/products")}
                variant="outline"
                size="lg"
                className="px-8 py-6 text-base font-semibold border-2 border-foreground/20 hover:bg-secondary"
              >
                Browse All Products
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-sm text-foreground/60 uppercase tracking-wider">Premium Quality</p>
                <p className="text-foreground font-semibold">100% Authentic</p>
              </div>
              <div>
                <p className="text-sm text-foreground/60 uppercase tracking-wider">Free Shipping</p>
                <p className="text-foreground font-semibold">On Orders $50+</p>
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-perfume-1-UKYbJpfYojfjV4wxszpYaU.webp"
              alt="Luxury Perfume"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="container">
          <h3 className="text-4xl md:text-5xl text-center mb-16" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Choose ScentAura
          </h3>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Sparkles,
                title: "Personalized Recommendations",
                description: "Our AI-powered system matches you with products based on your skin type and preferences.",
              },
              {
                icon: Heart,
                title: "Curated Selection",
                description: "Handpicked premium perfumes and body care products from luxury brands worldwide.",
              },
              {
                icon: ShoppingBag,
                title: "Seamless Shopping",
                description: "Easy browsing, filtering by price and skin type, and secure checkout.",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-4xl md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ready to Find Your Signature Scent?
            </h3>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Take our quick skin type assessment and get personalized recommendations tailored just for you.
            </p>
          </div>
          <Button
            onClick={() => setLocation("/recommendations")}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-7 text-lg font-semibold"
          >
            Start Your Journey
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/20 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">About</h4>
              <p className="text-sm text-foreground/70">Luxury perfume and body care for everyone.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Shop</h4>
              <ul className="space-y-1 text-sm text-foreground/70">
                <li><button onClick={() => setLocation("/products")} className="hover:text-primary transition-colors">All Products</button></li>
                <li><button onClick={() => setLocation("/recommendations")} className="hover:text-primary transition-colors">Recommendations</button></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Support</h4>
              <ul className="space-y-1 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Legal</h4>
              <ul className="space-y-1 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex items-center justify-between">
            <p className="text-sm text-foreground/60">© 2026 ScentAura. All rights reserved.</p>
            <p className="text-sm text-foreground/60">Crafted with care</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
