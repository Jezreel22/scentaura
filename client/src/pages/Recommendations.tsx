import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag, ChevronLeft, Sparkles, LogOut } from "lucide-react";

export default function Recommendations() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [skinType, setSkinType] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [productType, setProductType] = useState<"perfume" | "lotion" | null>(null);

  const { data: allProducts = [] } = trpc.products.list.useQuery();
  const addToCartMutation = trpc.cart.add.useMutation();

  const getRecommendations = () => {
    return allProducts.filter((product) => {
      const price = parseFloat(product.price as any);
      const budgetMatch = !budget || (
        budget === "under50" ? price < 50 :
        budget === "50to80" ? price >= 50 && price <= 80 :
        price > 80
      );
      const typeMatch = !productType || product.category === productType;
      const skinTypeMatch = !skinType || (product.skinTypes as any).includes(skinType);
      return budgetMatch && typeMatch && skinTypeMatch;
    });
  };

  const recommendations = getRecommendations();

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
            Find Your Scent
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Progress Indicator */}
        <div className="mb-8 lg:mb-12">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-xs sm:text-sm transition-colors ${
                    s <= step
                      ? "bg-amber-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {s}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 mt-2 text-center">
                  {s === 1 ? "Skin Type" : s === 2 ? "Product" : s === 3 ? "Budget" : "Results"}
                </span>
              </div>
            ))}
          </div>
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-600 transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step 1: Skin Type */}
        {step === 1 && (
          <div className="space-y-6 lg:space-y-8">
            <div className="text-center space-y-2 lg:space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
                What's Your Skin Type?
              </h2>
              <p className="text-gray-600 font-light text-sm sm:text-base">This helps us recommend products that work best for you</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {["dry", "oily", "sensitive", "combination", "normal"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSkinType(type)}
                  className={`p-4 sm:p-6 rounded-lg border-2 transition-all text-center capitalize font-semibold text-sm sm:text-base ${
                    skinType === type
                      ? "border-amber-600 bg-amber-50 text-amber-900"
                      : "border-gray-200 bg-white text-gray-700 hover:border-amber-300"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <Button
                onClick={() => setStep(2)}
                disabled={!skinType}
                className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold rounded-lg"
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Product Type */}
        {step === 2 && (
          <div className="space-y-6 lg:space-y-8">
            <div className="text-center space-y-2 lg:space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
                What Are You Looking For?
              </h2>
              <p className="text-gray-600 font-light text-sm sm:text-base">Choose perfume, body lotion, or both</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { value: "perfume", label: "Perfume", icon: "💐" },
                { value: "lotion", label: "Body Lotion", icon: "✨" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setProductType(option.value as any)}
                  className={`p-6 sm:p-8 rounded-lg border-2 transition-all text-center font-semibold text-base sm:text-lg ${
                    productType === option.value
                      ? "border-amber-600 bg-amber-50 text-amber-900"
                      : "border-gray-200 bg-white text-gray-700 hover:border-amber-300"
                  }`}
                >
                  <div className="text-3xl sm:text-4xl mb-2">{option.icon}</div>
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold border-2 border-gray-300 hover:bg-gray-50 rounded-lg"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!productType}
                className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold rounded-lg"
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Budget */}
        {step === 3 && (
          <div className="space-y-6 lg:space-y-8">
            <div className="text-center space-y-2 lg:space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
                What's Your Budget?
              </h2>
              <p className="text-gray-600 font-light text-sm sm:text-base">Select a price range that works for you</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                { value: "under50", label: "Under $50" },
                { value: "50to80", label: "$50 - $80" },
                { value: "over80", label: "Over $80" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setBudget(option.value)}
                  className={`p-4 sm:p-6 rounded-lg border-2 transition-all text-center font-semibold text-sm sm:text-base ${
                    budget === option.value
                      ? "border-amber-600 bg-amber-50 text-amber-900"
                      : "border-gray-200 bg-white text-gray-700 hover:border-amber-300"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold border-2 border-gray-300 hover:bg-gray-50 rounded-lg"
              >
                Back
              </Button>
              <Button
                onClick={() => setStep(4)}
                disabled={!budget}
                className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold rounded-lg"
              >
                See Results
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && (
          <div className="space-y-6 lg:space-y-8">
            <div className="text-center space-y-2 lg:space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
                Your Perfect Matches
              </h2>
              <p className="text-gray-600 font-light text-sm sm:text-base">
                We found {recommendations.length} product{recommendations.length !== 1 ? "s" : ""} for you
              </p>
            </div>

            {recommendations.length === 0 ? (
              <div className="text-center py-12">
                <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 font-light text-base sm:text-lg">No products match your criteria. Try adjusting your preferences.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {recommendations.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 sm:h-56 bg-gray-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-4 space-y-3">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
                      
                      <p className="text-xs sm:text-sm text-gray-600 font-light line-clamp-2">{product.description}</p>

                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < 4 ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                          />
                        ))}
                        <span className="text-xs text-gray-600 ml-1">(4.5)</span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                        <span className="text-lg sm:text-xl font-bold text-amber-600">${product.price}</span>
                        <Button
                          onClick={() => handleAddToCart(product.id)}
                          disabled={addToCartMutation.isPending}
                          className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-lg flex items-center gap-1"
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

            <div className="flex justify-between pt-6 border-t border-gray-200">
              <Button
                onClick={() => setStep(3)}
                variant="outline"
                className="px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold border-2 border-gray-300 hover:bg-gray-50 rounded-lg"
              >
                Back
              </Button>
              <Button
                onClick={() => setLocation("/products")}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold rounded-lg"
              >
                Browse All
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
