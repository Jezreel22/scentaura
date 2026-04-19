import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Trash2, ChevronLeft, ShoppingBag } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: cartItems = [], refetch } = trpc.cart.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const removeFromCartMutation = trpc.cart.remove.useMutation({
    onSuccess: () => refetch(),
  });
  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => refetch(),
  });
  const createOrderMutation = trpc.orders.create.useMutation({
    onSuccess: () => {
      setLocation("/");
    },
  });

  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.product?.price as any) || 0;
    return sum + price * item.quantity;
  }, 0);

  const handleCheckout = () => {
    const items = cartItems.map((item) => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.product?.price || "0",
    }));
    createOrderMutation.mutate({
      totalPrice: total.toFixed(2),
      items,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white">
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-6">
            <button onClick={() => setLocation("/")} className="flex items-center gap-2 hover:text-amber-600">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-lg font-semibold text-gray-900">Back</span>
            </button>
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
              Shopping Cart
            </h1>
            <div className="w-20"></div>
          </nav>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-6">
          <p className="text-xl text-gray-600 font-light">Please sign in to view your cart</p>
          <a href={getLoginUrl()} className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold">
            Sign In
          </a>
        </div>
      </div>
    );
  }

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
            Shopping Cart
          </h1>
          <div className="w-20"></div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-600 font-light mb-6">Your cart is empty</p>
                <Button
                  onClick={() => setLocation("/products")}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                    <img
                      src={item.product?.image}
                      alt={item.product?.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{item.product?.name}</h3>
                      <p className="text-gray-600 text-sm font-light mb-2">{item.product?.description}</p>
                      <p className="text-2xl font-bold text-gray-900">${item.product?.price}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCartMutation.mutate({ cartItemId: item.id })}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                      <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantityMutation.mutate({
                              cartItemId: item.id,
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          }
                          className="px-2 py-1 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-3 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantityMutation.mutate({
                              cartItemId: item.id,
                              quantity: item.quantity + 1,
                            })
                          }
                          className="px-2 py-1 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 rounded-xl sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-gray-600 font-light">Subtotal</span>
                    <span className="font-semibold text-gray-900">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 font-light">Shipping</span>
                    <span className="font-semibold text-gray-900">{total >= 50 ? "FREE" : "$10.00"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 font-light">Tax</span>
                    <span className="font-semibold text-gray-900">${(total * 0.08).toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between mb-6">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-amber-600">
                    ${(total + (total >= 50 ? 0 : 10) + total * 0.08).toFixed(2)}
                  </span>
                </div>
                <Button
                  onClick={handleCheckout}
                  disabled={createOrderMutation.isPending}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold"
                >
                  {createOrderMutation.isPending ? "Processing..." : "Checkout"}
                </Button>
                <p className="text-xs text-gray-500 text-center mt-4 font-light">
                  Free shipping on orders over $50
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
