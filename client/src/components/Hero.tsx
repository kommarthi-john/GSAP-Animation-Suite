import { ToyViewer } from "@/components/ToyViewer";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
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
    );
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-600/10 blur-[100px] rounded-full" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div ref={textRef} className="max-w-xl space-y-8">
          <div ref={badgeRef} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            3D Interactive Toys
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9]">
            COLLECT THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">UNIMAGINABLE</span>
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            The next generation of collectible figures is here. High-precision 3D printed toys, engineered for detail and built for enthusiasts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/products">
              <Button size="lg" className="rounded-none h-14 px-8 text-base bg-white text-black hover:bg-primary hover:text-black transition-all duration-300 group">
                Shop Collection
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/showcase">
              <Button variant="outline" size="lg" className="rounded-none h-14 px-8 text-base border-white/20 hover:bg-white/5 hover:border-primary/50 hover:text-primary transition-all duration-300">
                Interactive View
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative h-[600px]">
          <ToyViewer />
        </div>
      </div>
    </section>
  );
}
