import { Product } from "@shared/schema";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShoppingCart, Plus } from "lucide-react";
import { useAddToCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useAddToCart();
  const { toast } = useToast();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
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

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group relative block h-full">
        <Card className="h-full bg-card border-border/50 overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] rounded-none">
          <CardContent className="p-0">
            <div className="relative aspect-square overflow-hidden bg-white/5">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                 <Button 
                  className="w-full bg-white text-black hover:bg-primary hover:text-black rounded-none"
                  onClick={handleAddToCart}
                  disabled={addToCart.isPending}
                >
                  {addToCart.isPending ? "Adding..." : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Quick Add
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="px-6 pb-6 pt-0 flex justify-between items-center">
            <div className="font-mono text-lg font-medium text-white">
              RS {(product.price / 100).toFixed(2)}
            </div>
            <div className="text-xs font-mono text-primary border border-primary/20 px-2 py-1 rounded bg-primary/5 uppercase">
              {product.category}
            </div>
          </CardFooter>
        </Card>
      </div>
    </Link>
  );
}
