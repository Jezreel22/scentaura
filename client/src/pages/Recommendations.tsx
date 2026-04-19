import { useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Star, ShoppingBag, ChevronLeft } from "lucide-react";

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
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-6">
          <button onClick={() => setLocation("/")} className="flex items-center gap-2 hover:text-amber-600">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-lg font-semibold text-gray-900">Back</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
            Find Your Scent
          </h1>
          <div className="w-20"></div>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step < 4 ? (
          <div className="space-y-8">
            {/* Progress Indicator */}
            <div className="flex items-center gap-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      s <= step ? "bg-amber-600" : "bg-gray-300"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && <div className={`h-1 w-12 ${s < step ? "bg-amber-600" : "bg-gray-300"}`}></div>}
                </div>
              ))}
            </div>

            {/* Step 1: Skin Type */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                    What's Your Skin Type?
                  </h2>
                  <p className="text-gray-600 font-light">This helps us recommend products that work best for you.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["dry", "oily", "sensitive", "combination", "normal"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setSkinType(type)}
                      className={`p-6 rounded-xl border-2 transition-all font-bold capitalize text-lg ${
                        skinType === type
                          ? "border-amber-600 bg-amber-50 text-amber-900"
                          : "border-gray-200 bg-white text-gray-900 hover:border-amber-300"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <Button
                  onClick={() => setStep(2)}
                  disabled={!skinType}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg font-semibold rounded-lg"
                >
                  Next
                </Button>
              </div>
            )}

            {/* Step 2: Product Type */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                    What Are You Looking For?
                  </h2>
                  <p className="text-gray-600 font-light">Choose perfume, lotion, or both.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {["perfume", "lotion"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setProductType(type as any)}
                      className={`p-6 rounded-xl border-2 transition-all font-bold capitalize text-lg ${
                        productType === type
                          ? "border-amber-600 bg-amber-50 text-amber-900"
                          : "border-gray-200 bg-white text-gray-900 hover:border-amber-300"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1 py-6 text-lg font-semibold rounded-lg"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!productType}
                    className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg font-semibold rounded-lg"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Budget */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                    What's Your Budget?
                  </h2>
                  <p className="text-gray-600 font-light">Select a price range that works for you.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: "under50", label: "Under $50" },
                    { id: "50to80", label: "$50 - $80" },
                    { id: "over80", label: "Over $80" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setBudget(option.id)}
                      className={`p-6 rounded-xl border-2 transition-all font-bold text-lg ${
                        budget === option.id
                          ? "border-amber-600 bg-amber-50 text-amber-900"
                          : "border-gray-200 bg-white text-gray-900 hover:border-amber-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="flex-1 py-6 text-lg font-semibold rounded-lg"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(4)}
                    disabled={!budget}
                    className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg font-semibold rounded-lg"
                  >
                    See Recommendations
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Georgia', serif" }}>
                Your Personalized Recommendations
              </h2>
              <p className="text-gray-600 font-light">Based on your skin type, preferences, and budget</p>
            </div>

            {recommendations.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 font-light mb-4">No products match your criteria. Try adjusting your preferences.</p>
                <Button
                  onClick={() => setStep(1)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Start Over
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendations.map((product) => (
                  <div key={product.id} className="group">
                    <div className="relative overflow-hidden rounded-xl bg-gray-100 mb-4 h-80">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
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

            <Button
              onClick={() => {
                setSkinType(null);
                setProductType(null);
                setBudget(null);
                setStep(1);
              }}
              variant="outline"
              className="w-full py-6 text-lg font-semibold rounded-lg"
            >
              Start Over
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
