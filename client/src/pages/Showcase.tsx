import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { ToyViewer } from "@/components/ToyViewer";

export default function Showcase() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-24">
        <div className="text-center mb-12 space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 hover:bg-primary/20">3D INTERACTIVE VIEW</Badge>
          <h1 className="text-5xl md:text-7xl font-display font-bold">
            FUTURE OF <span className="text-primary">TOYS</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Interact with our high-detail 3D models in real-time. Experience precision engineering in a digital space.
          </p>
        </div>

        <div className="aspect-video bg-card/30 border border-white/5 relative rounded-none overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.05)]">
          <ToyViewer />
          <div className="absolute bottom-6 left-6 text-xs font-mono text-gray-500 uppercase tracking-widest pointer-events-none">
            Click and drag to rotate • Scroll to zoom (disabled)
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-display font-bold mb-8 text-center uppercase tracking-tighter">Community Showcase</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {/* Gallery items... */}
          </div>
        </div>
      </div>
    </div>
  );
}
