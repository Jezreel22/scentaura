import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ShoppingBag, Sparkles, ChevronRight } from "lucide-react";
import { useState } from "react";

interface RecommendationState {
  skinType: string | null;
  priceRange: string | null;
  preference: string | null;
}

const SKIN_TYPES = [
  { id: "dry", label: "Dry", description: "Tight, flaky, or uncomfortable" },
  { id: "oily", label: "Oily", description: "Shiny, prone to breakouts" },
  { id: "combination", label: "Combination", description: "Mix of dry and oily areas" },
  { id: "sensitive", label: "Sensitive", description: "Easily irritated, reactive" },
  { id: "normal", label: "Normal", description: "Balanced and healthy" },
];

const PRICE_RANGES = [
  { id: "budget", label: "Budget-Friendly", range: "$30 - $50" },
  { id: "mid", label: "Mid-Range", range: "$50 - $100" },
  { id: "luxury", label: "Luxury", range: "$100+" },
];

const PREFERENCES = [
  { id: "floral", label: "Floral", emoji: "🌸" },
  { id: "citrus", label: "Citrus", emoji: "🍋" },
  { id: "woody", label: "Woody", emoji: "🌲" },
  { id: "fresh", label: "Fresh", emoji: "💨" },
  { id: "spicy", label: "Spicy", emoji: "🌶️" },
  { id: "vanilla", label: "Vanilla", emoji: "🍦" },
];

const RECOMMENDATIONS_MAP: Record<string, any[]> = {
  "dry-budget-floral": [
    { name: "Rose Gold Essence", price: 89, category: "perfume" },
    { name: "Velvet Lotion", price: 45, category: "lotion" },
  ],
  "dry-mid-citrus": [
    { name: "Citrus Dreams", price: 79, category: "perfume" },
    { name: "Honey Gold Lotion", price: 55, category: "lotion" },
  ],
  "oily-budget-fresh": [
    { name: "Ocean Breeze", price: 75, category: "perfume" },
    { name: "Silk Touch Lotion", price: 52, category: "lotion" },
  ],
  "sensitive-mid-vanilla": [
    { name: "Lavender Dream Lotion", price: 48, category: "lotion" },
    { name: "Rose Gold Essence", price: 89, category: "perfume" },
  ],
  "normal-luxury-woody": [
    { name: "Midnight Elegance", price: 99, category: "perfume" },
    { name: "Velvet Lotion", price: 45, category: "lotion" },
  ],
};

export default function Recommendations() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<RecommendationState>({
    skinType: null,
    priceRange: null,
    preference: null,
  });
  const [recommendations, setRecommendations] = useState<any[] | null>(null);

  const handleNext = () => {
    if (step === 1 && state.skinType) setStep(2);
    else if (step === 2 && state.priceRange) setStep(3);
    else if (step === 3 && state.preference) {
      const key = `${state.skinType}-${state.priceRange}-${state.preference}`;
      const recs = RECOMMENDATIONS_MAP[key] || [
        { name: "Rose Gold Essence", price: 89, category: "perfume" },
        { name: "Velvet Lotion", price: 45, category: "lotion" },
      ];
      setRecommendations(recs);
      setStep(4);
    }
  };

  const handleReset = () => {
    setStep(1);
    setState({ skinType: null, priceRange: null, preference: null });
    setRecommendations(null);
  };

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
            <button
              onClick={() => setLocation("/products")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Shop
            </button>
            <button className="text-foreground font-medium border-b-2 border-primary">Find Your Scent</button>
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
        {recommendations ? (
          // Results Screen
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h1 className="text-5xl md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Your Perfect Match
              </h1>
              <p className="text-lg text-foreground/70">
                Based on your preferences, we've curated these recommendations just for you.
              </p>
            </div>

            {/* Recommendation Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="bg-card rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="space-y-4">
                    <div className="inline-block bg-primary/10 px-3 py-1 rounded-full">
                      <p className="text-sm font-semibold text-primary capitalize">{rec.category}</p>
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground">{rec.name}</h3>
                    <p className="text-3xl font-bold text-primary">${rec.price}</p>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleReset}
                variant="outline"
                className="border-2 border-foreground/20 hover:bg-secondary"
              >
                Try Again
              </Button>
              <Button
                onClick={() => setLocation("/products")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Browse All Products
              </Button>
            </div>
          </div>
        ) : (
          // Quiz Screen
          <div className="max-w-2xl mx-auto">
            {/* Progress */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                        step >= s
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground/60"
                      }`}
                    >
                      {s}
                    </div>
                    {s < 3 && (
                      <div className={`h-1 w-8 ${step > s ? "bg-primary" : "bg-border"}`}></div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-foreground/70">Step {step} of 3</p>
            </div>

            {/* Step 1: Skin Type */}
            {step === 1 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    What's Your Skin Type?
                  </h2>
                  <p className="text-lg text-foreground/70">
                    This helps us recommend products that work best for your skin.
                  </p>
                </div>

                <div className="grid gap-4">
                  {SKIN_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setState({ ...state, skinType: type.id })}
                      className={`p-6 rounded-lg border-2 transition-all text-left ${
                        state.skinType === type.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <h3 className="font-semibold text-foreground text-lg">{type.label}</h3>
                      <p className="text-foreground/70">{type.description}</p>
                    </button>
                  ))}
                </div>

                <Button
                  onClick={handleNext}
                  disabled={!state.skinType}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                >
                  Continue <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {/* Step 2: Price Range */}
            {step === 2 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    What's Your Budget?
                  </h2>
                  <p className="text-lg text-foreground/70">
                    We'll show you options within your price range.
                  </p>
                </div>

                <div className="grid gap-4">
                  {PRICE_RANGES.map((range) => (
                    <button
                      key={range.id}
                      onClick={() => setState({ ...state, priceRange: range.id })}
                      className={`p-6 rounded-lg border-2 transition-all text-left ${
                        state.priceRange === range.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <h3 className="font-semibold text-foreground text-lg">{range.label}</h3>
                      <p className="text-foreground/70">{range.range}</p>
                    </button>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1 border-2 border-foreground/20"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!state.priceRange}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                  >
                    Continue <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Scent Preference */}
            {step === 3 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    What Scent Speaks to You?
                  </h2>
                  <p className="text-lg text-foreground/70">
                    Choose your favorite fragrance family.
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {PREFERENCES.map((pref) => (
                    <button
                      key={pref.id}
                      onClick={() => setState({ ...state, preference: pref.id })}
                      className={`p-6 rounded-lg border-2 transition-all flex flex-col items-center gap-3 ${
                        state.preference === pref.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-4xl">{pref.emoji}</span>
                      <h3 className="font-semibold text-foreground">{pref.label}</h3>
                    </button>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="flex-1 border-2 border-foreground/20"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!state.preference}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                  >
                    Get Recommendations <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
