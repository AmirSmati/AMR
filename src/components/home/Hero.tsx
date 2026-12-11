import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-background to-muted/30">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <Container size="md" className="py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            <span className="inline-block text-small uppercase tracking-wider text-accent font-medium">
              International Education Consultancy
            </span>

            <h1 className="font-heading font-medium tracking-tight text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-foreground">
              Your journey to studying in Germany, guided by AMR.
            </h1>

            <p className="text-body-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We guide international students through university admission, visa processes, and settlement in Germany.
            </p>

            <div className="pt-4 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              <Link href="/contact" className={cn("inline-flex items-center justify-center gap-2 w-full sm:w-auto", "h-10 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:bg-primary/80 rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50")}>
                Get in Touch
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="relative lg:order-first animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            <div className="relative aspect-[4/3] max-w-md mx-auto lg:max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/5 rounded-2xl" />
              <div className="relative h-full w-full bg-white/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80"
                  alt="International students on a German university campus"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <p className="text-sm uppercase tracking-wider mb-1 opacity-90">International Students in Germany</p>
                  <p className="text-lg font-medium">400,000+ students from around the world</p>
                  <p className="text-caption opacity-80 mt-2">Source: Destatis 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}