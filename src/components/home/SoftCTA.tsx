import { Container } from "@/components/layout/Container"
import { ArrowRight, Users, ShieldCheck, Clock } from "lucide-react"
import { LinkButton } from "@/components/ui/link-button"

export function SoftCTA() {
  return (
    <section className="py-section bg-background" aria-labelledby="soft-cta-heading">
      <Container size="md">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <h2 id="soft-cta-heading" className="font-heading font-medium text-h1">
              Not Sure Where to Start?
            </h2>
            <p className="text-body-lg text-muted-foreground">
              Book a free 15-minute clarity call. No sales pitch — just honest answers about your specific situation.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">15 minutes</p>
                  <p className="text-sm text-muted-foreground">Free consultation</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">No obligation</p>
                  <p className="text-sm text-muted-foreground">No pressure to buy</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Expert advisor</p>
                  <p className="text-sm text-muted-foreground">Former international student</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Clear next steps</p>
                  <p className="text-sm text-muted-foreground">Personalized action plan</p>
                </div>
              </div>
            </div>

            <LinkButton size="lg" href="/contact" className="w-full sm:w-auto">
              Book Free Clarity Call
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </LinkButton>
          </div>

          <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-8 animate-fade-in-up delay-2">
            <div className="text-center space-y-4 max-w-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto" aria-hidden="true">
                <Users className="h-8 w-8" />
              </div>
              <div>
                <p className="font-heading font-medium text-xl text-foreground">Your Journey Starts Here</p>
                <p className="text-sm text-muted-foreground mt-1">One call. Clear path. No guesswork.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}