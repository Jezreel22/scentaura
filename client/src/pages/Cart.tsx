import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ShoppingBag, Sparkles, Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

export default function Cart() {
  const [, setLocation] = useLocation();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Rose Gold Essence",
      price: 89,
      quantity: 1,
      category: "perfume",
    },
    {
      id: "2",
      name: "Velvet Lotion",
      price: 45,
      quantity: 2,
      category: "lotion",
    },
  ]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 10;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  const handleQuantityChange = (id: string, delta: number) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Order placed successfully! Thank you for your purchase.");
    setCartItems([]);
    setShowCheckout(false);
    setFormData({
      email: "",
      fullName: "",
      address: "",
      city: "",
      zipCode: "",
      cardNumber: "",
    });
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
            <button
              onClick={() => setLocation("/recommendations")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Find Your Scent
            </button>
            <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors border-b-2 border-primary">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {cartItems.length > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center font-semibold">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="container py-12">
        <h1 className="text-5xl md:text-6xl mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
          Shopping Cart
        </h1>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-card rounded-lg p-6 border border-border flex items-center justify-between"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                    <p className="text-foreground/70 capitalize text-sm mb-4">{item.category}</p>
                    <p className="text-2xl font-bold text-primary">${item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4 mr-6">
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      className="p-2 hover:bg-secondary rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4 text-foreground" />
                    </button>
                    <span className="w-8 text-center font-semibold text-foreground">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, 1)}
                      className="p-2 hover:bg-secondary rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4 text-foreground" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-destructive" />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-secondary/30 rounded-lg p-8 sticky top-24 space-y-6">
                <h3 className="text-2xl font-semibold text-foreground">Order Summary</h3>

                <div className="space-y-4 border-t border-border pt-6">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <div className="flex justify-between mb-6">
                    <span className="text-lg font-semibold text-foreground">Total</span>
                    <span className="text-3xl font-bold text-primary">${total.toFixed(2)}</span>
                  </div>

                  {!showCheckout ? (
                    <>
                      <Button
                        onClick={() => setShowCheckout(true)}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-semibold mb-3"
                      >
                        Proceed to Checkout
                      </Button>
                      <Button
                        onClick={() => setLocation("/products")}
                        variant="outline"
                        className="w-full border-2 border-foreground/20"
                      >
                        Continue Shopping
                      </Button>
                    </>
                  ) : null}
                </div>

                {shipping === 0 && (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <p className="text-sm text-primary font-semibold">✓ Free shipping applied!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 space-y-8">
            <ShoppingBag className="w-20 h-20 text-foreground/20 mx-auto" />
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-foreground">Your cart is empty</h2>
              <p className="text-lg text-foreground/70">
                Discover our collection of luxury perfumes and body care products.
              </p>
            </div>
            <Button
              onClick={() => setLocation("/products")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-semibold"
            >
              Start Shopping
            </Button>
          </div>
        )}

        {/* Checkout Form Modal */}
        {showCheckout && cartItems.length > 0 && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8 space-y-6">
                <h2 className="text-3xl font-semibold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Checkout
                </h2>

                <form onSubmit={handleCheckout} className="space-y-6">
                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Contact Information</h3>
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  {/* Shipping Address */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Shipping Address</h3>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="Address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        placeholder="ZIP Code"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Payment Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Payment Information</h3>
                    <input
                      type="text"
                      placeholder="Card Number (demo: 4242 4242 4242 4242)"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  {/* Order Total */}
                  <div className="bg-secondary/30 rounded-lg p-6 space-y-2">
                    <div className="flex justify-between text-foreground/70">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground/70">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-foreground/70">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-border pt-4 flex justify-between">
                      <span className="font-semibold text-foreground">Total</span>
                      <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      variant="outline"
                      className="flex-1 border-2 border-foreground/20"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-3 font-semibold"
                    >
                      Complete Purchase
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
