import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Heart, ShoppingBag, Sparkles, Star, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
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
                  onClick={() => logout()}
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
          <div className="flex justify-center lg:justify-end">
            <img
              src="/manus-storage/product-rose-gold-essence.png"
              alt="Rose Gold Essence Perfume"
              className="w-full max-w-md h-auto object-cover rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Georgia', serif" }}>
              Why Choose ScentAura?
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              We combine luxury fragrances with personalized recommendations based on your skin type.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "Personalized Recommendations",
                description: "Our AI-powered quiz matches you with products perfect for your skin type and preferences."
              },
              {
                icon: Heart,
                title: "Premium Selection",
                description: "Curated collection of luxury perfumes and body lotions from top international brands."
              },
              {
                icon: Star,
                title: "Expert Guidance",
                description: "Get expert tips on fragrance selection, skincare compatibility, and product usage."
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-amber-600 mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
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
      <footer className="border-t border-gray-200 bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 mb-12">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-amber-600" />
                <h3 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>ScentAura</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed font-light max-w-xs">
                Discover luxury perfumes and body care products tailored to your unique skin type and preferences.
              </p>
            </div>

            {/* Shop Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider">Shop</h4>
              <ul className="space-y-3">
                <li><button onClick={() => setLocation("/products")} className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">All Products</button></li>
                <li><button onClick={() => setLocation("/products")} className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Perfumes</button></li>
                <li><button onClick={() => setLocation("/products")} className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Body Lotions</button></li>
                <li><button onClick={() => setLocation("/recommendations")} className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Find Your Scent</button></li>
              </ul>
            </div>

            {/* Support Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider">Support</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Contact Us</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Shipping Info</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Returns</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">FAQ</a></li>
              </ul>
            </div>

            {/* Company Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">About Us</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Our Story</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Sustainability</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Blog</a></li>
              </ul>
            </div>

            {/* Legal Section */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Terms of Service</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors font-light">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 pt-8">
            {/* Bottom Footer */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-500 font-light">© 2026 ScentAura. All rights reserved. | Premium Fragrances & Body Care</p>
              <p className="text-xs text-gray-500 font-light">✨ Crafted with passion for luxury & elegance</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
