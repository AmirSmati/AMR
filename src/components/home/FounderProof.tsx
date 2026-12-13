import { Container } from "@/components/layout/Container"
import { cn } from "@/lib/utils"

const founders = [
  {
    name: "Dr. Amira Hassan",
    role: "Founder & CEO",
    background: "PhD, TU Munich — Computer Science",
    journey: "Came from Cairo for Master's. Navigated visa, blocked account, housing alone. Founded AMR so no one does it alone.",
    initials: "AH",
  },
  {
    name: "Lukas Weber",
    role: "Co-Founder, Operations",
    background: "M.Sc., HTW Berlin — Business",
    journey: "Stuttgart → Berlin for Master's. Spent 6 months on paperwork that should take 6 weeks. Built the process we wished existed.",
    initials: "LW",
  },
  {
    name: "Sofia Kowalski",
    role: "Head of Student Success",
    background: "M.A., LMU Munich — Education",
    journey: "Warsaw → Munich for PhD. The German bureaucracy almost made me quit. Now I make sure it doesn't stop you.",
    initials: "SK",
  },
]

function FounderAvatar({ initials, className }: { initials: string; className?: string }) {
  return (
    <div className={cn("w-28 h-28 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-medium text-2xl select-none", className)} aria-hidden="true">
      {initials}
    </div>
  )
}

export function FounderProof() {
  return (
    <section className="py-section bg-background border-b border-border" aria-labelledby="founder-proof-heading">
      <Container size="md">
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in-up">
          <h2 id="founder-proof-heading" className="font-heading font-medium text-h2 mb-3">
            Made by Students, for Students
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Every advisor at AMR has stood where you are. We know the forms, the deadlines, the anxiety — because we lived it.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {founders.map((founder, i) => (
            <article
              key={founder.name}
              className="group flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-tier-2 transition-all duration-200 animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <FounderAvatar initials={founder.initials} className="mb-5" />
              <div className="space-y-1.5">
                <p className="font-heading font-medium text-lg text-foreground">{founder.name}</p>
                <p className="text-sm text-muted-foreground">{founder.role}</p>
                <p className="text-xs text-muted-foreground/70">{founder.background}</p>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
                &ldquo;{founder.journey}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}