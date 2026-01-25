import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import gsap from "gsap";
import { ArrowRight, ChevronRight } from "lucide-react";
import heroImg from "/images/hero.png"; // Dynamic import handled by Vite alias if configured, or assume public folder access

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    )
    .fromTo(textRef.current?.children || [],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
      "-=0.4"
    )
    .fromTo(imageRef.current,
      { opacity: 0, scale: 0.95, filter: "blur(10px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, ease: "power2.out" },
      "-=0.8"
    );

    // Parallax effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to(imageRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power1.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-600/10 blur-[100px] rounded-full" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div ref={textRef} className="max-w-xl space-y-8">
          <div ref={badgeRef} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Next Gen Printing
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9]">
            PRECISION IN <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">EVERY LAYER</span>
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            Experience the future of desktop manufacturing. High-speed, multi-color, professional-grade 3D printing for creators who demand perfection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/products">
              <Button size="lg" className="rounded-none h-14 px-8 text-base bg-white text-black hover:bg-primary hover:text-black transition-all duration-300 group">
                Shop Printers
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/showcase">
              <Button variant="outline" size="lg" className="rounded-none h-14 px-8 text-base border-white/20 hover:bg-white/5 hover:border-primary/50 hover:text-primary transition-all duration-300">
                View Showcase
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="aspect-square relative flex items-center justify-center">
            {/* Abstract tech circles behind */}
            <div className="absolute inset-0 border border-white/5 rounded-full scale-110 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-90 animate-[spin_40s_linear_infinite_reverse]" />
            
            <img 
              ref={imageRef}
              src="/images/hero.png" // Requires user to place this image
              alt="Bambu Lab 3D Printer" 
              className="relative z-10 w-full max-w-[600px] object-contain drop-shadow-[0_20px_50px_rgba(0,240,255,0.15)]"
            />

            {/* Floating Spec Cards */}
            <div className="absolute top-10 right-0 p-4 bg-background/80 backdrop-blur border border-white/10 hidden md:block animate-float-slow">
              <div className="text-xs text-muted-foreground uppercase font-mono mb-1">Speed</div>
              <div className="text-xl font-bold font-display text-white">500 mm/s</div>
            </div>

            <div className="absolute bottom-20 left-0 p-4 bg-background/80 backdrop-blur border border-white/10 hidden md:block animate-float-delayed">
              <div className="text-xs text-muted-foreground uppercase font-mono mb-1">Precision</div>
              <div className="text-xl font-bold font-display text-primary">0.02 mm</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
