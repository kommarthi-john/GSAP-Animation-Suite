import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";

const galleryItems = [
  { id: 1, title: "Architectural Model", author: "Studio X", image: "https://images.unsplash.com/photo-1631541909061-71e349d1f203?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, title: "Cyberpunk Helmet", author: "CosplayMaker", image: "https://images.unsplash.com/photo-1596773539824-34542247b988?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, title: "Prosthetic Prototype", author: "MediTech", image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, title: "Complex Engine Part", author: "AutoLabs", image: "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, title: "Voronoi Vase", author: "ArtPrint", image: "https://images.unsplash.com/photo-1615655114865-4cc1bda5901e?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, title: "Drone Frame", author: "AeroDynamics", image: "https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?q=80&w=1000&auto=format&fit=crop" },
];

export default function Showcase() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-24">
        <div className="text-center mb-20 space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 hover:bg-primary/20">COMMUNITY GALLERY</Badge>
          <h1 className="text-5xl md:text-7xl font-display font-bold">
            MADE WITH <span className="text-primary">ABS</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A curation of exceptional prints created by our community using ABS 3D printers.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {galleryItems.map((item) => (
            <div key={item.id} className="break-inside-avoid relative group overflow-hidden rounded-lg bg-card border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-6">
                <h3 className="font-bold text-white text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-primary translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  by {item.author}
                </p>
              </div>
              
              {/* Using Unsplash for showcase placeholders as per instructions */}
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
