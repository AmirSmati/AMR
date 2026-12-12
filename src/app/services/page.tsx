import { Container } from "@/components/layout/Container";
import { ArrowRight, Check, GraduationCap, FileText, Briefcase, Heart, ShieldCheck, Users, Clock, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

function StyledButton({ children, href, variant = "default", size = "default", className = "" }: { children: React.ReactNode; href: string; variant?: "default" | "outline" | "ghost" | "accent"; size?: "default" | "lg"; className?: string }) {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    outline: "border border-border bg-background hover:bg-muted hover:text-foreground",
    ghost: "hover:bg-muted hover:text-foreground",
    accent: "bg-accent hover:bg-accent/90 text-accent-foreground",
  };
  const sizes = {
    default: "h-10 gap-1.5 px-2.5 text-sm",
    lg: "h-12 gap-2 px-4 text-base",
  };
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center justify-center gap-2", variants[variant], sizes[size], className)}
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
    short: "Find your perfect match",
    desc: "Complete journey from profile assessment to enrollment in the right German university and program.",
    features: [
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
    short: "Smooth entry into Germany",
    desc: "Specialists ensure every document is correct and every deadline is met for your student visa.",
    features: [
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
    short: "Confident start in Germany",
    desc: "Preparation for daily life in Germany beyond paperwork and documentation.",
    features: [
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
    short: "Your success beyond arrival",
    desc: "Support through your first year and beyond in Germany.",
    features: [
      "Residence permit appointment support",
      "University enrollment assistance",
      "Semester ticket & student ID setup",
      "Part-time job search guidance",
      "Internship & working student positions",
      "Health insurance enrollment",
    ],
  },
];

const whyChooseUs = [
  { icon: ShieldCheck, title: "Transparent Pricing", desc: "No hidden fees, clear communication throughout." },
  { icon: Users, title: "Dedicated Advisor", desc: "Personal support from a specialist who knows your case." },
  { icon: Clock, title: "Proven Track Record", desc: "Years of experience with German university admissions." },
  { icon: Globe, title: "Multilingual Support", desc: "Assistance available in English and German." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80"
            alt="Services"
            fill
            className="object-cover"
            priority
          />
        </div>
        <Container size="md">
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-heading font-medium tracking-tight text-4xl md:text-5xl lg:text-6xl text-primary-foreground">
              Our Services
            </h1>
            <p className="text-body-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Comprehensive support for every stage of your German education journey, from initial consultation to settlement.
            </p>
          </div>
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-section bg-background" aria-labelledby="why-choose-us">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="why-choose-us" className="font-heading font-medium text-3xl md:text-4xl mb-4">Why Choose AMR Education?</h2>
            <p className="text-body-lg text-muted-foreground">
              We provide personalized, transparent, and comprehensive support for international students.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <div key={item.title} className="group p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/20 hover:shadow-md transition-all duration-200 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors" aria-hidden="true">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-medium text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-section bg-muted/30" aria-labelledby="services-heading">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="services-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">Our Services</h2>
            <p className="text-body-lg text-muted-foreground">
              Modular services — engage for what you need at every stage of your journey.
            </p>
          </div>

          <div className="space-y-6">
            {servicesData.map((service, i) => (
              <div key={service.id} className="group rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-200 animate-fade-in-up overflow-hidden" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="grid lg:grid-cols-3 gap-6 p-6 lg:p-8">
                  <div className="lg:col-span-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors" aria-hidden="true">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading font-medium text-xl">{service.title}</h3>
                        <p className="text-sm text-muted-foreground">{service.short}</p>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-2 space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                    <div>
                      <h4 className="font-medium mb-3 text-sm uppercase tracking-wide text-muted-foreground">What's included</h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {service.features.map((feature, j) => (
                          <div key={j} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-section bg-background" aria-labelledby="services-cta">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <h2 id="services-cta" className="font-heading font-medium text-3xl md:text-4xl">Not sure which service you need?</h2>
              <p className="text-body-lg text-muted-foreground">Contact us and we'll recommend the right path for your specific situation and goals.</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <StyledButton href="/contact" variant="default" size="lg">
                  Get in Touch
                  <ArrowRight className="h-5 w-5" />
                </StyledButton>
                <StyledButton href="/" variant="ghost" size="lg">
                  Back to Home
                </StyledButton>
              </div>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
              <div className="text-center space-y-4 p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                  <Users className="h-8 w-8" />
                </div>
                <div>
                  <p className="font-heading font-medium text-xl text-foreground">Free Initial Consultation</p>
                  <p className="text-sm text-muted-foreground mt-1">Let's discuss your goals</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
