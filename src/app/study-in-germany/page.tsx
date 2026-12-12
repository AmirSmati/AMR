import { Container } from "@/components/layout/Container";
import { ArrowRight, GraduationCap, Euro, Briefcase, Heart, Globe, BookOpen, Users, Building2, CheckCircle2 } from "lucide-react";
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

const statsData = [
  { value: "429", label: "Universities", icon: Building2, source: "HRK 2024" },
  { value: "21,000+", label: "Study Programs", icon: BookOpen, source: "HRK 2024" },
  { value: "400,000+", label: "Int'l Students", icon: Users, source: "Destatis 2023" },
  { value: "€0*", label: "Tuition (Public)", icon: Euro, source: "State laws" },
];

const benefits = [
  { icon: Euro, title: "Low/No Tuition Fees", desc: "Public universities charge only semester contributions (~€150–350/semester) for all students. Source: DAAD." },
  { icon: GraduationCap, title: "Recognized Degrees", desc: "German university degrees are internationally recognized. Many programs rank globally. Source: QS, THE rankings." },
  { icon: Briefcase, title: "Post-Study Work Visa", desc: "Graduates can apply for an 18-month residence permit to seek qualified employment. Source: §20 AufenthG." },
  { icon: Globe, title: "English-Taught Programs", desc: "1,900+ programs taught entirely in English. Source: DAAD International Programmes database." },
  { icon: Heart, title: "Quality of Life", desc: "Safe cities, excellent public transport, universal healthcare, central European location." },
  { icon: Users, title: "International Community", desc: "400,000+ international students (13% of student body). Source: Destatis 2023." },
];

const universityTypes = [
  { type: "Research Universities", count: "~110", focus: "Theoretical, research-oriented", examples: "TU Munich, Heidelberg, LMU, Humboldt Berlin", icon: GraduationCap },
  { type: "Universities of Applied Sciences", count: "~215", focus: "Practice-oriented, industry links", examples: "HTW Berlin, FH Aachen, Munich UAS", icon: Briefcase },
  { type: "Art & Music Colleges", count: "~55", focus: "Creative disciplines, portfolio-based", examples: "UdK Berlin, HfM Munich, Kunstakademie Düsseldorf", icon: Heart },
];

export default function StudyInGermanyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80"
            alt="Germany"
            fill
            className="object-cover"
            priority
          />
        </div>
        <Container size="md">
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-heading font-medium tracking-tight text-4xl md:text-5xl lg:text-6xl text-primary-foreground">
              Study in Germany
            </h1>
            <p className="text-body-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Discover world-class education, innovative research, and a vibrant student culture in the heart of Europe.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <StyledButton href="/contact" variant="accent" size="lg">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </StyledButton>
              <StyledButton href="#benefits" variant="outline" size="lg">
                Explore Benefits
              </StyledButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-section bg-background border-b border-border/50" aria-labelledby="stats-heading">
        <Container size="md">
          <h2 id="stats-heading" className="sr-only">Key Facts</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat, i) => (
              <div key={stat.label} className="text-center p-6 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-3 mx-auto" aria-hidden="true">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="font-heading font-bold text-3xl md:text-4xl text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <p className="text-caption text-muted-foreground/70 mt-1">Source: {stat.source}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      
      {/* Benefits Section */}
      <section id="benefits" className="py-section bg-background mt-6" aria-labelledby="benefits-heading">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="benefits-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">Why Study in Germany?</h2>
            <p className="text-body-lg text-muted-foreground">
              Germany offers a unique combination of academic excellence, affordability, and global opportunities.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item, i) => (
              <div key={item.title} className="group p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/20 hover:shadow-md transition-all duration-200 animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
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

      {/* University Types Section */}
      <section className="py-section bg-muted/30 mt-6" aria-labelledby="university-types-heading">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="university-types-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4 ">University Types</h2>
            <p className="text-body-lg text-muted-foreground ">
              Germany has three main types of higher education institutions, each offering unique strengths.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {universityTypes.map((u, i) => (
              <div key={u.type} className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-md transition-all duration-200 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors" aria-hidden="true">
                    <u.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-medium text-lg">{u.type}</h3>
                    <p className="text-sm text-muted-foreground">{u.count} institutions</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{u.focus}</p>
                <p className="text-xs text-muted-foreground"><strong>Examples:</strong> {u.examples}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-section my-6 bg-background" aria-labelledby="germany-cta">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <h2 id="germany-cta" className="font-heading font-medium text-3xl md:text-4xl">Take the First Step Towards Your Future in Germany</h2>
              <p className="text-body-lg text-muted-foreground">Whether you're researching programs or ready to apply, our team is here to guide you every step of the way.</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <StyledButton href="/contact" variant="default" size="lg">
                  Contact Our Team
                  <ArrowRight className="h-5 w-5" />
                </StyledButton>
                <StyledButton href="/services" variant="ghost" size="lg">
                  Learn More About Our Services
                </StyledButton>
              </div>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
              <div className="text-center space-y-4 p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <div>
                  <p className="font-heading font-medium text-xl text-foreground">Free Initial Consultation</p>
                  <p className="text-sm text-muted-foreground mt-1">No obligations, just expert advice</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
