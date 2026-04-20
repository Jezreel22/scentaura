import { useState, useMemo } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag, ChevronLeft, Sparkles, LogOut } from "lucide-react";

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
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
          <button onClick={() => setLocation("/")} className="flex items-center gap-2 hover:text-amber-600 transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-base sm:text-lg font-semibold text-gray-900">Back</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
            Our Collection
          </h1>
          <div className="flex items-center gap-3">
            {useAuth().user && (
              <>
                <span className="text-xs sm:text-sm text-gray-600 hidden sm:inline">Hi, {useAuth().user?.name}</span>
                <button
                  onClick={() => {
                    window.location.href = "/api/auth/logout";
                  }}
                  className="text-gray-700 hover:text-red-600 transition-colors font-medium flex items-center gap-1 text-xs sm:text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Category</h3>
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
                    <span className="text-sm sm:text-base text-gray-700 capitalize font-medium">
                      {cat === "all" ? "All Products" : cat === "perfume" ? "Perfumes" : "Body Lotions"}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Price Range</h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="150"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <p className="text-xs sm:text-sm text-gray-600 font-medium">${priceRange[0]} - ${priceRange[1]}</p>
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Skin Type</h3>
              <div className="space-y-2">
                {["dry", "oily", "sensitive", "combination", "normal"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedSkinType(selectedSkinType === type ? null : type)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm sm:text-base font-medium transition-colors capitalize ${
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
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin">
                  <Sparkles className="w-8 h-8 text-amber-600" />
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 font-light text-base sm:text-lg">No products found matching your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                    {/* Product Image */}
                    <div className="relative h-48 sm:h-56 bg-gray-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 bg-amber-600 text-white px-2 py-1 rounded text-xs font-semibold">
                        {product.category === "perfume" ? "Perfume" : "Body Lotion"}
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-4 space-y-3">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
                      
                      <p className="text-xs sm:text-sm text-gray-600 font-light line-clamp-2">{product.description}</p>

                      {/* Skin Types */}
                      <div className="flex flex-wrap gap-1">
                        {(product.skinTypes as any)?.map((type: string) => (
                          <span key={type} className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded capitalize font-medium">
                            {type}
                          </span>
                        ))}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < 4 ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                          />
                        ))}
                        <span className="text-xs text-gray-600 ml-1">(4.5)</span>
                      </div>

                      {/* Price and Button */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                        <span className="text-lg sm:text-xl font-bold text-amber-600">${product.price}</span>
                        <Button
                          onClick={() => handleAddToCart(product.id)}
                          disabled={addToCartMutation.isPending}
                          className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-lg flex items-center gap-1 transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span className="hidden sm:inline">Add</span>
                        </Button>
                      </div>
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
