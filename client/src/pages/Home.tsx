import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Heart, ShoppingBag, Sparkles, Star, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-amber-600" />
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
              ScentAura
            </h1>
          </div>
          <div className="flex items-center gap-8">
            <button
              onClick={() => setLocation("/products")}
              className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
            >
              Shop
            </button>
            <button
              onClick={() => setLocation("/recommendations")}
              className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
            >
              Find Your Scent
            </button>
            <button
              onClick={() => setLocation("/cart")}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ShoppingBag className="w-6 h-6 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-600 rounded-full"></span>
            </button>
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 hidden sm:inline">Hi, {user?.name}</span>
                <button
                  onClick={() => {
                    window.location.href = "/api/auth/logout";
                  }}
                  className="text-gray-700 hover:text-red-600 transition-colors font-medium flex items-center gap-2 text-sm sm:text-base"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <a href={getLoginUrl()} className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium text-sm sm:text-base transition-colors">
                Sign In
              </a>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl leading-tight font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
                Discover Your
                <span className="text-amber-600"> Perfect Scent</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-md font-light">
                Personalized perfume and body care recommendations tailored to your skin type and preferences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={() => setLocation("/recommendations")}
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-base font-semibold rounded-lg"
              >
                Get Recommendations
              </Button>
              <Button
                onClick={() => setLocation("/products")}
                variant="outline"
                size="lg"
                className="px-8 py-6 text-base font-semibold border-2 border-gray-300 hover:bg-gray-50 rounded-lg"
              >
                Browse All Products
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-8 pt-8 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Premium Quality</p>
                <p className="text-gray-900 font-semibold">100% Authentic</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Free Shipping</p>
                <p className="text-gray-900 font-semibold">On Orders $50+</p>
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-rose-gold-essence-88ajPqFSUR4ZtJkrXcSRGV.webp"
              alt="Luxury Perfume"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl md:text-5xl text-center mb-16 font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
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
                  <div className="w-14 h-14 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-amber-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed font-light">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
              Ready to Find Your Signature Scent?
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              Take our quick skin type assessment and get personalized recommendations tailored just for you.
            </p>
          </div>
          <Button
            onClick={() => setLocation("/recommendations")}
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-7 text-lg font-semibold rounded-lg"
          >
            Start Your Journey
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-2">
              <h4 className="font-bold text-gray-900">About</h4>
              <p className="text-sm text-gray-600 font-light">Luxury perfume and body care for everyone.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-gray-900">Shop</h4>
              <ul className="space-y-1 text-sm text-gray-600 font-light">
                <li><button onClick={() => setLocation("/products")} className="hover:text-amber-600 transition-colors">All Products</button></li>
                <li><button onClick={() => setLocation("/recommendations")} className="hover:text-amber-600 transition-colors">Recommendations</button></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-gray-900">Support</h4>
              <ul className="space-y-1 text-sm text-gray-600 font-light">
                <li><a href="#" className="hover:text-amber-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-gray-900">Legal</h4>
              <ul className="space-y-1 text-sm text-gray-600 font-light">
                <li><a href="#" className="hover:text-amber-600 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 flex items-center justify-between">
            <p className="text-sm text-gray-500 font-light">© 2026 ScentAura. All rights reserved.</p>
            <p className="text-sm text-gray-500 font-light">Crafted with care</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
