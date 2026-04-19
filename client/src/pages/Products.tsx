import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ShoppingBag, Sparkles, Filter, ChevronDown } from "lucide-react";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  category: "perfume" | "lotion";
  price: number;
  skinTypes: string[];
  image: string;
  description: string;
  rating: number;
}

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Rose Gold Essence",
    category: "perfume",
    price: 89,
    skinTypes: ["dry", "sensitive"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-perfume-1-UKYbJpfYojfjV4wxszpYaU.webp",
    description: "A luxurious floral fragrance with warm rose and sandalwood notes.",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Velvet Lotion",
    category: "lotion",
    price: 45,
    skinTypes: ["dry", "sensitive", "normal"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-lotion-1-n9Uoh3aeorps7jiKW4FXCP.webp",
    description: "Deeply nourishing body lotion with shea butter and vitamin E.",
    rating: 4.9,
  },
  {
    id: "3",
    name: "Citrus Dreams",
    category: "perfume",
    price: 79,
    skinTypes: ["oily", "combination"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-collection-48mVU5GicpHGMAagHT6a4z.webp",
    description: "Fresh and uplifting citrus blend with bergamot and lemon.",
    rating: 4.6,
  },
  {
    id: "4",
    name: "Silk Touch Lotion",
    category: "lotion",
    price: 52,
    skinTypes: ["oily", "combination"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-lotion-1-n9Uoh3aeorps7jiKW4FXCP.webp",
    description: "Lightweight lotion that absorbs quickly without greasy residue.",
    rating: 4.7,
  },
  {
    id: "5",
    name: "Midnight Elegance",
    category: "perfume",
    price: 99,
    skinTypes: ["dry", "sensitive", "normal"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-perfume-1-UKYbJpfYojfjV4wxszpYaU.webp",
    description: "Deep and mysterious fragrance with oud, amber, and musk.",
    rating: 4.9,
  },
  {
    id: "6",
    name: "Lavender Dream Lotion",
    category: "lotion",
    price: 48,
    skinTypes: ["sensitive", "normal"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-lotion-1-n9Uoh3aeorps7jiKW4FXCP.webp",
    description: "Calming lavender-infused lotion perfect for evening relaxation.",
    rating: 4.8,
  },
  {
    id: "7",
    name: "Ocean Breeze",
    category: "perfume",
    price: 75,
    skinTypes: ["oily", "combination", "normal"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/product-collection-48mVU5GicpHGMAagHT6a4z.webp",
    description: "Crisp aquatic fragrance with sea salt and driftwood.",
    rating: 4.5,
  },
  {
    id: "8",
    name: "Honey Gold Lotion",
    category: "lotion",
    price: 55,
    skinTypes: ["dry", "normal"],
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663573911172/8uqDjVH6tjYVHsravFerGf/hero-lotion-1-n9Uoh3aeorps7jiKW4FXCP.webp",
    description: "Rich lotion with honey and argan oil for silky smooth skin.",
    rating: 4.7,
  },
];

export default function Products() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<"all" | "perfume" | "lotion">("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150]);
  const [selectedSkinType, setSelectedSkinType] = useState<string>("all");

  const filteredProducts = PRODUCTS.filter((product) => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    const skinTypeMatch = selectedSkinType === "all" || product.skinTypes.includes(selectedSkinType);
    return categoryMatch && priceMatch && skinTypeMatch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <nav className="container flex items-center justify-between py-6">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              ScentAura
            </h1>
          </button>
          <div className="flex items-center gap-6">
            <button className="text-foreground font-medium border-b-2 border-primary">Shop</button>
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
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="container py-12">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Collection
          </h1>
          <p className="text-lg text-foreground/70">
            Discover our curated selection of premium perfumes and body care products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-8 sticky top-24">
              {/* Category Filter */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Category
                </h3>
                <div className="space-y-2">
                  {["all", "perfume", "lotion"].map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={selectedCategory === cat}
                        onChange={(e) => setSelectedCategory(e.target.value as any)}
                        className="w-4 h-4 accent-primary"
                      />
                      <span className="text-foreground/70 capitalize">{cat === "all" ? "All Products" : cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Price Range</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="150"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-primary"
                  />
                  <div className="flex items-center justify-between text-sm text-foreground/70">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Skin Type Filter */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Skin Type</h3>
                <div className="space-y-2">
                  {["all", "dry", "oily", "combination", "sensitive", "normal"].map((type) => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="skinType"
                        value={type}
                        checked={selectedSkinType === type}
                        onChange={(e) => setSelectedSkinType(e.target.value)}
                        className="w-4 h-4 accent-primary"
                      />
                      <span className="text-foreground/70 capitalize">{type === "all" ? "All Types" : type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Recommendation Button */}
              <Button
                onClick={() => setLocation("/recommendations")}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Get Recommendations
              </Button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-foreground/70">{filteredProducts.length} products found</p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-8">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    {/* Product Image */}
                    <div className="relative h-64 overflow-hidden bg-secondary/20">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold capitalize">
                        {product.category}
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{product.name}</h3>
                        <p className="text-foreground/70 text-sm leading-relaxed">{product.description}</p>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`text-lg ${i < Math.floor(product.rating) ? "text-primary" : "text-border"}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-foreground/60">{product.rating}</span>
                      </div>

                      {/* Skin Types */}
                      <div className="flex flex-wrap gap-2">
                        {product.skinTypes.map((type) => (
                          <span key={type} className="text-xs bg-secondary/50 text-foreground/70 px-2 py-1 rounded capitalize">
                            {type}
                          </span>
                        ))}
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <p className="text-2xl font-bold text-primary">${product.price}</p>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-foreground/70 text-lg">No products match your filters.</p>
                <Button
                  onClick={() => {
                    setSelectedCategory("all");
                    setPriceRange([0, 150]);
                    setSelectedSkinType("all");
                  }}
                  variant="outline"
                  className="mt-4"
                >
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
