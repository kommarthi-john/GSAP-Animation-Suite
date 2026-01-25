import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useCart, useClearCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@/hooks/use-orders";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertOrderSchema } from "@shared/schema";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, CheckCircle, CreditCard, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

// Create a schema that omits items/total as we calculate them
const checkoutFormSchema = insertOrderSchema.pick({
  customerName: true,
  customerEmail: true,
});

export default function Checkout() {
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const { data: cartItems } = useCart();
  const createOrder = useCreateOrder();
  const clearCart = useClearCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const total = cartItems?.reduce((acc, item) => acc + (item.product.price * item.quantity), 0) || 0;

  const form = useForm<z.infer<typeof checkoutFormSchema>>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
    },
  });

  const onSubmit = (data: z.infer<typeof checkoutFormSchema>) => {
    // Just move to payment simulation
    setStep('payment');
  };

  const handlePayment = async () => {
    if (!cartItems || cartItems.length === 0) return;

    try {
      // Construct the full order payload
      const orderData = {
        customerName: form.getValues().customerName,
        customerEmail: form.getValues().customerEmail,
        total: total,
        items: cartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price
        })),
      };

      await createOrder.mutateAsync(orderData);
      await clearCart.mutateAsync();
      setStep('success');
    } catch (err) {
      toast({
        title: "Order Failed",
        description: "Something went wrong processing your order.",
        variant: "destructive",
      });
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          Thank you for your purchase. We've sent a confirmation email to {form.getValues().customerEmail}.
        </p>
        <Button onClick={() => setLocation('/')} variant="outline" className="border-primary text-primary">
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Simplified Navbar for Checkout */}
      <div className="h-20 border-b border-white/10 flex items-center justify-center">
        <div className="font-display font-bold text-2xl tracking-widest">ABS <span className="text-primary">CHECKOUT</span></div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl grid lg:grid-cols-2 gap-12">
        
        {/* Left Column: Form / Payment */}
        <div className="space-y-8">
          {step === 'form' && (
            <div className="space-y-6 animate-in slide-in-from-left duration-500">
              <h2 className="text-2xl font-bold font-display">Customer Details</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-card border-white/10 h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} className="bg-card border-white/10 h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-14 bg-primary text-black hover:bg-white font-bold text-lg rounded-none mt-4">
                    Continue to Payment
                  </Button>
                </form>
              </Form>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6 animate-in slide-in-from-right duration-500">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold font-display">Payment Method</h2>
                <Button variant="ghost" size="sm" onClick={() => setStep('form')} className="text-xs text-muted-foreground">
                  Edit Details
                </Button>
              </div>

              {/* Mock Razorpay UI */}
              <div className="bg-[#1a1f2e] border border-blue-500/20 rounded-lg p-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                  <div className="w-12 h-12 bg-[#2b83ea] rounded-full flex items-center justify-center">
                    <span className="font-bold text-white italic">R</span>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Paying to</div>
                    <div className="font-bold text-white">ABS 3D Printing</div>
                  </div>
                  <div className="ml-auto text-xl font-bold text-white">
                    ₹{(total / 100 * 83).toFixed(0)} {/* Mock INR conversion */}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded border border-white/5 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors">
                    <CreditCard className="text-blue-400" />
                    <div>
                      <div className="font-bold text-sm text-white">Card</div>
                      <div className="text-xs text-gray-400">Visa, Mastercard, Amex</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded border border-white/5 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-xs font-bold">U</div>
                    <div>
                      <div className="font-bold text-sm text-white">UPI</div>
                      <div className="text-xs text-gray-400">Google Pay, PhonePe, Paytm</div>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full mt-8 bg-[#2b83ea] hover:bg-[#1a6bc5] text-white h-12 font-medium"
                  onClick={handlePayment}
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                  ) : (
                    <>Pay Now</>
                  )}
                </Button>
                
                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <Lock className="w-3 h-3" /> Secured by Razorpay
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="bg-card border border-white/5 p-8 h-fit">
          <h3 className="font-display font-bold text-xl mb-6 text-white">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cartItems?.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/5 rounded overflow-hidden">
                    <img src={item.product.image} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-gray-300">
                    {item.quantity}x {item.product.name}
                  </span>
                </div>
                <span className="font-mono text-gray-400">RS {(item.product.price * item.quantity / 100).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="flex justify-between text-white font-bold text-xl">
              <span>Total</span>
              <span>RS {(total / 100).toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
