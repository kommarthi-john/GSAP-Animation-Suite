import { Navbar } from "@/components/Navbar";
import { useCart, useRemoveFromCart, useClearCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Trash2, ArrowRight, Loader2 } from "lucide-react";

export default function Cart() {
  const { data: cartItems, isLoading } = useCart();
  const removeItem = useRemoveFromCart();
  const [, setLocation] = useLocation();

  const total = cartItems?.reduce((acc, item) => acc + (item.product.price * item.quantity), 0) || 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-20 max-w-5xl">
        <h1 className="text-4xl font-display font-bold mb-12 border-b border-white/10 pb-6">
          YOUR CART
        </h1>

        {cartItems?.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Cart is empty</h2>
            <Link href="/products">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black">
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems?.map((item) => (
                <div key={item.id} className="flex gap-6 p-6 bg-card border border-white/5 items-center">
                  <div className="w-24 h-24 bg-white/5 shrink-0">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{item.product.name}</h3>
                    <div className="text-primary font-mono text-sm">
                      RS {(item.product.price / 100).toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="font-mono text-sm">x{item.quantity}</div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                      onClick={() => removeItem.mutate(item.id)}
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Panel */}
            <div className="bg-card border border-white/10 p-8 h-fit sticky top-24">
              <h3 className="font-display font-bold text-xl mb-6">SUMMARY</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>RS {(total / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between text-xl font-bold text-white">
                  <span>Total</span>
                  <span>RS {(total / 100).toFixed(2)}</span>
                </div>
              </div>

              <Button 
                className="w-full h-14 bg-primary text-black hover:bg-white font-bold rounded-none"
                onClick={() => setLocation("/checkout")}
              >
                Proceed to Checkout <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
