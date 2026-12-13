import { Container } from "@/components/layout/Container"
import { GraduationCap, FileText, Briefcase, Heart, Plane, CheckCircle2, MapPin, Home } from "lucide-react"
import { cn } from "@/lib/utils"

const journeySteps = [
  {
    number: "01",
    title: "Discover & Decide",
    description: "Free 15-min clarity call. We assess your profile, goals, and budget — then recommend the right path.",
    outcome: "Clear study plan with 3–5 target programs",
    icon: GraduationCap,
    serviceLink: "/services#placement",
    serviceLabel: "University Placement",
  },
  {
    number: "02",
    title: "Apply & Secure Admission",
    description: "We compile documents, manage translations, submit applications, and prepare you for interviews.",
    outcome: "Admission offer from a German university",
    icon: FileText,
    serviceLink: "/services#placement",
    serviceLabel: "University Placement",
  },
  {
    number: "03",
    title: "Visa & Relocate",
    description: "Blocked account, health insurance, embassy appointment, housing search — every document, every deadline.",
    outcome: "Student visa granted + arrival ready",
    icon: Plane,
    serviceLink: "/services#visa",
    serviceLabel: "Visa & Immigration",
  },
  {
    number: "04",
    title: "Settle & Succeed",
    description: "Residence permit, university enrollment, semester ticket, bank account, job search, insurance — first year covered.",
    outcome: "Enrolled student with residence permit",
    icon: Heart,
    serviceLink: "/services#settlement",
    serviceLabel: "Settlement Support",
  },
]

function TimelineStep({ step, index, isLast }: { step: typeof journeySteps[0]; index: number; isLast: boolean }) {
  const Icon = step.icon
  return (
    <div className="relative flex flex-col md:flex-row gap-8 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
      {/* Timeline line */}
      <div className="hidden md:block w-px h-full bg-border/50 absolute left-[22px] top-0" aria-hidden="true" />
      {!isLast && (
        <div className="hidden md:block absolute left-[16px] bottom-0 w-8 h-px bg-primary" aria-hidden="true" />
      )}

      {/* Step number & icon */}
      <div className="relative flex-shrink-0 w-12 md:w-16 flex items-center justify-center z-10">
        <div className="relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 text-primary ring-4 ring-background">
          <span className="font-heading font-medium text-sm md:text-base">{step.number}</span>
        </div>
        {/* Connector dot for mobile */}
        <div className="md:hidden absolute left-1/2 -translate-x-1/2 bottom-0 w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-2 md:pt-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0" aria-hidden="true">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-heading font-medium text-lg md:text-xl text-foreground">{step.title}</h3>
        </div>
        <p className="text-muted-foreground leading-relaxed mb-3 ml-10 md:ml-0">{step.description}</p>

        {/* Outcome badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-success/10 text-success text-sm font-medium ml-10 md:ml-0 mb-3">
          <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
          <span>Outcome: {step.outcome}</span>
        </div>

        {/* Service link */}
        <a
          href={step.serviceLink}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover transition-colors ml-10 md:ml-0"
        >
          {step.serviceLabel}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  )
}

export function JourneyTimeline() {
  return (
    <section className="py-section bg-muted/30 border-b border-border" aria-labelledby="journey-heading">
      <Container size="md">
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in-up">
          <h2 id="journey-heading" className="font-heading font-medium text-h1 mb-4">
            Your Journey with AMR
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Four stages. One partner. Every step visible, every outcome guaranteed.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto space-y-8 md:space-y-12">
          {journeySteps.map((step, i) => (
            <TimelineStep
              key={step.number}
              step={step}
              index={i}
              isLast={i === journeySteps.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}