import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { Loader2 } from "lucide-react";

export default function Products() {
  const { data: products, isLoading } = useProducts();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-24 container mx-auto px-4">
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white">
            OUR PRINTERS
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Professional grade FDM printers for hobbyists and engineers alike. 
            Choose your weapon of creation.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
