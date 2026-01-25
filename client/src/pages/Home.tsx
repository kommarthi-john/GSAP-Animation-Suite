import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowUpRight, ShieldCheck, Zap, Box } from "lucide-react";
import showcaseImg from "/images/showcase.png"; // Dynamic import handled by Vite alias

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main>
        <Hero />

        {/* Features Grid */}
        <section className="py-24 border-y border-white/5 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "High Speed", desc: "Up to 500mm/s print speeds with advanced CoreXY motion system." },
                { icon: ShieldCheck, title: "Reliability", desc: "AI-powered spaghetti detection and automatic bed leveling." },
                { icon: Box, title: "Multi-Color", desc: "Print with up to 16 colors simultaneously using AMS technology." }
              ].map((feature, i) => (
                <div key={i} className="p-8 border border-white/5 hover:border-primary/30 transition-colors group bg-background/50">
                  <div className="mb-6 p-3 bg-primary/10 w-fit rounded-lg group-hover:bg-primary group-hover:text-black transition-colors">
                    <feature.icon className="w-8 h-8 text-primary group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 space-y-8">
                <h2 className="text-4xl md:text-5xl font-display font-bold">
                  BUILT FOR <br />
                  <span className="text-primary">CREATORS</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  See what our community is building. From functional prototypes to artistic masterpieces, the possibilities are endless.
                </p>
                <Link href="/showcase">
                  <Button variant="outline" size="lg" className="rounded-none border-white/20 hover:border-primary hover:text-primary">
                    View Gallery <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
              
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
                <img 
                  src="/images/showcase.png" 
                  alt="3D Printed Showcase" 
                  className="relative z-10 w-full rounded-lg border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 bg-primary text-black text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
              READY TO PRINT?
            </h2>
            <Link href="/products">
              <Button size="lg" className="h-16 px-12 text-lg bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black transition-colors">
                Start Shopping
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/10 bg-black text-center md:text-left">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <div className="font-display font-bold text-2xl tracking-widest">ABS</div>
            <p className="text-sm text-muted-foreground font-mono">© 2024 ABS 3D PRINTING</p>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
