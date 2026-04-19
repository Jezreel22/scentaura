import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag, ChevronLeft } from "lucide-react";

export default function Products() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<"all" | "perfume" | "lotion">("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150]);
  const [selectedSkinType, setSelectedSkinType] = useState<string | null>(null);

  const { data: allProducts = [], isLoading } = trpc.products.list.useQuery();
  const addToCartMutation = trpc.cart.add.useMutation();

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const price = parseFloat(product.price as any);
      const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
      const priceMatch = price >= priceRange[0] && price <= priceRange[1];
      const skinTypeMatch = !selectedSkinType || (product.skinTypes as any).includes(selectedSkinType);
      return categoryMatch && priceMatch && skinTypeMatch;
    });
  }, [allProducts, selectedCategory, priceRange, selectedSkinType]);

  const handleAddToCart = (productId: number) => {
    addToCartMutation.mutate({ productId, quantity: 1 });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-6">
          <button onClick={() => setLocation("/")} className="flex items-center gap-2 hover:text-amber-600">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-lg font-semibold text-gray-900">Back</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
            Our Collection
          </h1>
          <div className="w-20"></div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Category</h3>
              <div className="space-y-2">
                {["all", "perfume", "lotion"].map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={selectedCategory === cat}
                      onChange={(e) => setSelectedCategory(e.target.value as any)}
                      className="w-4 h-4 text-amber-600"
                    />
                    <span className="text-gray-700 capitalize font-medium">{cat === "all" ? "All Products" : cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Price Range</h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="150"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <p className="text-sm text-gray-600 font-medium">${priceRange[0]} - ${priceRange[1]}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Skin Type</h3>
              <div className="space-y-2">
                {["dry", "oily", "sensitive", "combination", "normal"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedSkinType(selectedSkinType === type ? null : type)}
                    className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors capitalize ${
                      selectedSkinType === type
                        ? "bg-amber-100 text-amber-900"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-600 font-light">Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 font-light">No products found matching your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group">
                    <div className="relative overflow-hidden rounded-xl bg-gray-100 mb-4 h-80">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.round(parseFloat(product.rating as any)) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 font-light">({product.rating})</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 font-light line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                      <Button
                        onClick={() => handleAddToCart(product.id)}
                        size="sm"
                        className="bg-amber-600 hover:bg-amber-700 text-white"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
