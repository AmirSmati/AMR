import { Container } from "@/components/layout/Container";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-section bg-primary text-primary-foreground relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <Container size="md" className="relative">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h2 id="cta-heading" className="font-heading font-medium text-3xl md:text-4xl lg:text-5xl leading-tight">
            Ready to start your journey?
          </h2>
          <p className="text-body-lg text-primary-foreground/80">
            Contact us to discuss your study plans in Germany.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className={cn("inline-flex items-center justify-center gap-2 w-full sm:w-auto", "h-10 gap-1.5 px-2.5 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50")}>
              Get in Touch
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}