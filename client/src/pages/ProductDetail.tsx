import { Navbar } from "@/components/Navbar";
import { useProduct } from "@/hooks/use-products";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { useAddToCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Check, ShoppingCart } from "lucide-react";

export default function ProductDetail() {
  const [match, params] = useRoute("/products/:id");
  const id = parseInt(params?.id || "0");
  const { data: product, isLoading, error } = useProduct(id);
  const addToCart = useAddToCart();
  const { toast } = useToast();

  const handleAddToCart = async () => {
    if (!product) return;
    try {
      await addToCart.mutateAsync({ productId: product.id, quantity: 1 });
      toast({
        title: "Added to cart",
        description: `${product.name} is now in your cart.`,
        duration: 2000,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not add item to cart.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-white">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Image Section */}
          <div className="relative">
            <div className="aspect-square bg-card/50 border border-white/5 rounded-none overflow-hidden relative group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover object-center p-8 drop-shadow-2xl"
              />
            </div>
            
            {/* Tech Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 border border-white/10 bg-card/20">
                <div className="text-xs text-muted-foreground uppercase font-mono">Build Volume</div>
                <div className="text-lg font-bold">256 x 256 x 256 mm</div>
              </div>
              <div className="p-4 border border-white/10 bg-card/20">
                <div className="text-xs text-muted-foreground uppercase font-mono">Max Speed</div>
                <div className="text-lg font-bold">500 mm/s</div>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            <div>
              <div className="text-primary font-mono text-sm tracking-widest mb-2 uppercase">
                {product.category} Series
              </div>
              <h1 className="text-5xl font-display font-bold leading-tight mb-4">
                {product.name}
              </h1>
              <div className="text-3xl font-mono text-white">
                RS {(product.price / 100).toFixed(2)}
              </div>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Features List */}
            <div className="space-y-3">
              <h3 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Key Features</h3>
              {product.features?.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <Button 
                size="lg" 
                className="w-full h-16 text-lg rounded-none bg-primary text-black hover:bg-white transition-colors font-bold"
                onClick={handleAddToCart}
                disabled={addToCart.isPending}
              >
                {addToCart.isPending ? "Adding..." : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
