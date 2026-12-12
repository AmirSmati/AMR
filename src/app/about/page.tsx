import { Container } from "@/components/layout/Container";
import { ArrowRight, Heart, Target, Globe, Award, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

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

const values = [
  { icon: Heart, title: "Student First", description: "Every decision starts with what's best for the student's future." },
  { icon: Target, title: "Excellence", description: "We hold ourselves to high standards of quality and integrity." },
  { icon: Globe, title: "Global Perspective", description: "We understand the unique challenges of international students." },
  { icon: Award, title: "Transparency", description: "Honest advice, clear communication." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section - Text only */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24 bg-background border-b border-border/50">
        <Container size="md">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-heading font-medium tracking-tight text-4xl md:text-5xl lg:text-6xl text-foreground">
              About AMR Education
            </h1>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              We are an international education consultancy dedicated to guiding students to successful academic journeys in Germany.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="py-section bg-background" aria-labelledby="mission-heading">
        <Container size="md">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 id="mission-heading" className="font-heading font-medium text-3xl md:text-4xl">Our Mission</h2>
            <p className="text-body-lg text-muted-foreground">
              To make world-class German education accessible to talented students worldwide, regardless of background or nationality.
            </p>
            <p className="text-body-lg text-muted-foreground">
              Founded on the principle that every student deserves personalized, trustworthy guidance through the complex process of international education.
            </p>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="py-section bg-muted/30" aria-labelledby="values-heading">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="values-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">Our Core Values</h2>
            <p className="text-body-lg text-muted-foreground">
              The principles that guide everything we do and every decision we make.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div key={value.title} className="group p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/20 hover:shadow-md transition-all duration-200 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors" aria-hidden="true">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-medium text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-section bg-background" aria-labelledby="about-cta">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <h2 id="about-cta" className="font-heading font-medium text-3xl md:text-4xl">Ready to Start Your Journey?</h2>
              <p className="text-body-lg text-muted-foreground">Join the students who have trusted AMR Education to guide them to successful academic careers in Germany.</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <StyledButton href="/contact" variant="default" size="lg">
                  Get in Touch
                  <ArrowRight className="h-5 w-5" />
                </StyledButton>
                <StyledButton href="/services" variant="ghost" size="lg">
                  View Our Services
                </StyledButton>
              </div>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
              <div className="text-center space-y-4 p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                  <Users className="h-8 w-8" />
                </div>
                <div>
                  <p className="font-heading font-medium text-xl text-foreground">Global Opportunities</p>
                  <p className="text-sm text-muted-foreground mt-1">Start your German education journey today</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
