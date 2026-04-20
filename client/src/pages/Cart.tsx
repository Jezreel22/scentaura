import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Trash2, ChevronLeft, ShoppingBag, LogOut } from "lucide-react";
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
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
            <button onClick={() => setLocation("/")} className="flex items-center gap-2 hover:text-amber-600 transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-base sm:text-lg font-semibold text-gray-900">Back</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
              Shopping Cart
            </h1>
            <div className="w-16 sm:w-20"></div>
          </nav>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 text-center space-y-6">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
          <p className="text-lg sm:text-xl text-gray-600 font-light">Please sign in to view your cart</p>
          <a
            href={getLoginUrl()}
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold rounded-lg transition-colors"
          >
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
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
          <button onClick={() => setLocation("/")} className="flex items-center gap-2 hover:text-amber-600 transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-base sm:text-lg font-semibold text-gray-900">Back</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
            Shopping Cart
          </h1>
          <div className="flex items-center gap-3">
            {isAuthenticated && useAuth().user && (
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
        {cartItems.length === 0 ? (
          <div className="text-center py-12 lg:py-16 space-y-6">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto" />
            <div className="space-y-2">
              <p className="text-lg sm:text-xl text-gray-600 font-light">Your cart is empty</p>
              <p className="text-sm sm:text-base text-gray-500 font-light">Start shopping to add items to your cart</p>
            </div>
            <Button
              onClick={() => setLocation("/products")}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base font-semibold rounded-lg inline-block"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 lg:mb-6">Items in Cart ({cartItems.length})</h2>
              
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    {/* Product Image */}
                    <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={item.product?.image}
                        alt={item.product?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">{item.product?.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 font-light mt-1">{item.product?.category === "perfume" ? "Perfume" : "Body Lotion"}</p>
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantityMutation.mutate({
                                cartItemId: item.id,
                                quantity: Math.max(1, item.quantity - 1),
                              })
                            }
                            className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm font-medium"
                          >
                            −
                          </button>
                          <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantityMutation.mutate({
                                cartItemId: item.id,
                                quantity: item.quantity + 1,
                              })
                            }
                            className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100 text-sm font-medium"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-lg sm:text-xl font-bold text-amber-600">
                            ${(parseFloat(item.product?.price as any) * item.quantity).toFixed(2)}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-500 font-light">
                            ${item.product?.price} each
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCartMutation.mutate({ cartItemId: item.id })}
                      className="text-gray-400 hover:text-red-600 transition-colors flex-shrink-0 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-gray-50 rounded-lg p-6 space-y-4 border border-gray-200">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">Order Summary</h3>

                <div className="space-y-2 border-b border-gray-200 pb-4">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600 font-light">Subtotal</span>
                    <span className="font-medium">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600 font-light">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600 font-light">Tax</span>
                    <span className="font-medium">${(total * 0.1).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg sm:text-xl font-bold">
                  <span>Total</span>
                  <span className="text-amber-600">${(total * 1.1).toFixed(2)}</span>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={createOrderMutation.isPending}
                  className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white py-2.5 sm:py-3 text-sm sm:text-base font-semibold rounded-lg transition-colors"
                >
                  {createOrderMutation.isPending ? "Processing..." : "Checkout"}
                </Button>

                <Button
                  onClick={() => setLocation("/products")}
                  variant="outline"
                  className="w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base font-semibold border-2 border-gray-300 hover:bg-gray-100 rounded-lg"
                >
                  Continue Shopping
                </Button>

                <p className="text-xs text-gray-500 font-light text-center">
                  Free shipping on orders over $50
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
