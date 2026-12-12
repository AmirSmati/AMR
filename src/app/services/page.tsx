import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ArrowRight, Check, GraduationCap, FileText, Briefcase, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

function StyledButton({ children, href, variant = "default", size = "default", className = "" }: { children: React.ReactNode; href: string; variant?: "default" | "outline" | "ghost"; size?: "default" | "lg"; className?: string }) {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    outline: "border border-border bg-background hover:bg-muted hover:text-foreground",
    ghost: "hover:bg-muted hover:text-foreground",
  };
  const sizes = {
    default: "h-10 gap-1.5 px-2.5 text-sm",
    lg: "h-12 gap-2 px-4 text-base",
  };
  return (
    <Link
      href={href}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}

const servicesData = [
  {
    id: "placement",
    icon: GraduationCap,
    title: "University Placement",
    short: "Match with the right German university and program.",
    full: "Complete journey from profile assessment to enrollment.",
    includes: [
      "Profile evaluation & program matching",
      "University shortlisting",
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
    short: "Visa application support for a smooth entry into Germany.",
    full: "Specialists ensure every document is correct and every deadline is met.",
    includes: [
      "Visa type assessment",
      "Blocked account guidance",
      "Health insurance selection",
      "Embassy appointment preparation",
      "Document checklist & review",
      "Motivation letter guidance",
      "Visa interview preparation",
      "Post-arrival residence permit support",
    ],
  },
  {
    id: "preparation",
    icon: Briefcase,
    title: "Pre-Departure Preparation",
    short: "Practical support for a confident start in Germany.",
    full: "Preparation for daily life in Germany beyond paperwork.",
    includes: [
      "German language course placement",
      "Student accommodation search",
      "German bank account setup guidance",
      "Mobile phone & internet setup",
      "Cultural orientation",
      "Academic culture briefing",
      "Travel coordination",
      "Emergency contact setup",
    ],
  },
  {
    id: "settlement",
    icon: Heart,
    title: "Settlement Support",
    short: "Support after arrival: residence permit, enrollment, jobs.",
    full: "Support through your first year and beyond.",
    includes: [
      "Residence permit appointment support",
      "University enrollment assistance",
      "Semester ticket & student ID setup",
      "Part-time job search guidance",
      "Internship & working student positions",
      "Health insurance enrollment",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        description="Comprehensive support for every stage of your German education journey."
        breadcrumb={[{ label: "Services", href: "/services" }]}
      />

      <section className="py-section bg-background" aria-labelledby="services-overview">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="space-y-6">
              <h2 id="services-overview" className="font-heading font-medium text-3xl md:text-4xl">How we work</h2>
              <p className="text-body-lg text-muted-foreground">Modular services — engage for what you need.</p>
              <ul className="space-y-3">{"Free initial consultation,Transparent pricing — no hidden fees,Dedicated advisor throughout,Multilingual support available,Digital document portal".split(",").map(item => (
                <li key={item} className="flex items-center gap-3 text-foreground"><Check className="h-5 w-5 text-success flex-shrink-0" />{item}</li>
              ))}
              </ul>
            </div>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
              <p className="text-muted-foreground text-center px-8">Service process illustration — to be added</p>
            </div>
          </div>

          <div className="space-y-6" role="region" aria-label="Service details">
            {servicesData.map((service) => (
              <Accordion key={service.id} className="w-full">
                <AccordionItem value={service.id}>
                  <AccordionTrigger className={cn("flex items-center gap-4 py-6 text-left font-medium text-lg hover:bg-muted/50", "bg-card border border-border/50 rounded-xl")}>
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center" aria-hidden="true"><service.icon className="h-7 w-7 text-primary" /></div>
                    <div className="flex-1 text-left"><div className="font-heading font-medium text-xl">{service.title}</div><div className="text-muted-foreground text-sm">{service.short}</div></div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pt-0 overflow-hidden">
                    <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 px-6">
                      <div className="lg:col-span-2 space-y-6">
                        <p className="text-muted-foreground leading-relaxed">{service.full}</p>
                        <div><h4 className="font-medium mb-3">What's included</h4><ul className="space-y-2">{service.includes.map(item => (<li key={item} className="flex items-start gap-3 text-sm"><Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />{item}</li>))}</ul></div>
                      </div>
                      <div className="lg:col-span-1"><Card className="sticky top-24"><CardContent className="p-6 space-y-4"><div className="space-y-2 text-sm"><div className="flex justify-between text-muted-foreground"><span>Duration</span><span className="text-foreground">Varies by service</span></div><div className="flex justify-between text-muted-foreground"><span>Price</span><span className="text-foreground">Contact for quote</span></div><div className="flex justify-between text-muted-foreground"><span>Languages</span><span className="text-foreground">EN, DE</span></div></div></CardContent></Card></div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>

          <div className="mt-16 text-center"><h3 className="font-heading font-medium text-2xl md:text-3xl mb-4">Not sure which service you need?</h3><p className="text-body-lg text-muted-foreground mb-6 max-w-xl mx-auto">Contact us and we'll recommend the right path.</p><StyledButton href="/contact" size="lg">Get in Touch<ArrowRight className="h-5 w-5" /></StyledButton></div>
        </Container>
      </section>
    </>
  );
}