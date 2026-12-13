import { Container } from "@/components/layout/Container"
import { GraduationCap, FileText, Briefcase, Heart, ArrowRight, Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { LinkButton } from "@/components/ui/link-button"

const servicesData = [
  {
    id: "placement",
    icon: GraduationCap,
    title: "University Placement",
    short: "Profile assessment to enrollment",
    description: "Complete journey from profile evaluation through admission offer comparison and enrollment.",
    priceFrom: "2,900",
    priceTo: "4,900",
    features: [
      "Profile evaluation & program matching",
      "University shortlisting (8–12 targets)",
      "Application strategy & timeline",
      "Document compilation & translation guidance",
      "Application submission & tracking",
      "Interview preparation",
      "Admission offer comparison",
      "Enrollment assistance",
    ],
  },
  {
    id: "visa",
    icon: FileText,
    title: "Visa & Immigration Guidance",
    short: "Blocked account to residence permit",
    description: "Specialists ensure every document is correct and every deadline is met for your student visa.",
    priceFrom: "1,500",
    priceTo: "2,500",
    features: [
      "Visa type assessment & checklist",
      "Blocked account setup guidance",
      "Health insurance selection",
      "Embassy appointment preparation",
      "Document review & certification",
      "Motivation letter guidance",
      "Visa interview preparation",
      "Post-arrival residence permit support",
    ],
  },
  {
    id: "preparation",
    icon: Briefcase,
    title: "Pre-Departure Preparation",
    short: "Housing, banking, language, culture",
    description: "Preparation for daily life in Germany beyond paperwork — so you arrive ready.",
    priceFrom: "900",
    priceTo: "1,800",
    features: [
      "German language course placement",
      "Student accommodation search",
      "German bank account setup",
      "Mobile & internet setup",
      "Cultural orientation workshop",
      "Academic culture briefing",
      "Travel coordination",
      "Emergency contact setup",
    ],
  },
  {
    id: "settlement",
    icon: Heart,
    title: "Settlement Support",
    short: "First-year success & beyond",
    description: "Support through your first year and beyond — residence permit, enrollment, jobs, insurance.",
    priceFrom: "600",
    priceTo: "1,200",
    features: [
      "Residence permit appointment support",
      "University enrollment assistance",
      "Semester ticket & student ID setup",
      "Part-time job search guidance",
      "Internship & working student positions",
      "Health insurance enrollment",
      "Semester re-registration",
      "Alumni network access",
    ],
  },
]

function ServiceCard({ service, index }: { service: typeof servicesData[0]; index: number }) {
  const Icon = service.icon
  return (
    <Card className="flex flex-col h-full animate-fade-in-up" style={{ animationDelay: `${index * 80}ms` }}>
      <CardContent className="flex flex-col h-full p-6 space-y-5">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-medium text-xl text-foreground">{service.title}</h3>
            <p className="text-sm text-muted-foreground mt-0.5">{service.short}</p>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed">{service.description}</p>

        <div className="border-t border-border pt-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="font-medium text-foreground">Package price</span>
            <span className="font-heading font-medium text-xl text-primary">
              €{service.priceFrom}–€{service.priceTo}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Fixed price — no hidden fees, no university commissions
          </p>
        </div>

        <div className="pt-2">
          <h4 className="font-medium text-sm uppercase tracking-wide text-muted-foreground mb-3">
            What's included
          </h4>
          <ul className="space-y-2" role="list">
            {service.features.map((feature, j) => (
              <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <LinkButton
          variant="outline"
          className="w-full mt-auto"
          href={`/services#${service.id}`}
        >
          View Details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </LinkButton>
      </CardContent>
    </Card>
  )
}

export function ServicesWithPricing() {
  return (
    <section className="py-section bg-background border-b border-border" aria-labelledby="services-heading">
      <Container size="md">
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in-up">
          <h2 id="services-heading" className="font-heading font-medium text-h1 mb-4">
            Transparent Pricing, Modular Services
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Choose what you need at every stage. Fixed prices — no commissions, no surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <div className="text-center mt-10 animate-fade-in-up delay-3">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            All prices in EUR, inclusive of VAT where applicable. Exact scope confirmed in free consultation.
            <br />
            <span className="font-medium text-primary">No university commissions — ever.</span> We work for you.
          </p>
        </div>
      </Container>
    </section>
  )
}