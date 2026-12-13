import { ArrowRight } from "lucide-react"
import { LinkButton } from "@/components/ui/link-button"
import { Container } from "@/components/layout/Container"

export function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-20 bg-background border-b border-border" aria-labelledby="hero-heading">
      <Container size="md">
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in-up">
          <h1 id="hero-heading" className="font-heading font-medium tracking-tight text-display text-balance text-foreground">
            Your German Education Journey, Guided by Those Who've Done It
          </h1>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Transparent pricing · End-to-end support · Founded by former international students
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <LinkButton size="lg" href="/services">
              See Services & Pricing
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </LinkButton>
            <LinkButton variant="outline" size="lg" href="/contact">
              Book Free Consultation
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  )
}