import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import { Search, FileCheck, Plane } from "lucide-react";

const steps = [
  { number: "01", icon: Search, title: "Discover & Assess", description: "Initial consultation to understand your profile, goals, and options.", details: ["Profile evaluation", "Program matching", "Budget planning", "Timeline creation"] },
  { number: "02", icon: FileCheck, title: "Apply & Secure", description: "Application management — from document preparation to submission and visa processing.", details: ["Document compilation", "Application submission", "Visa guidance", "Interview preparation"] },
  { number: "03", icon: Plane, title: "Arrive & Thrive", description: "Pre-departure preparation and ongoing settlement support.", details: ["Travel & housing", "Banking & enrollment", "Community access", "Ongoing support"] },
];

export function ProcessSteps() {
  return (
    <section className="py-section bg-muted/30" aria-labelledby="process-heading">
      <Container size="md">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="process-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">How it works</h2>
          <p className="text-body-lg text-muted-foreground">A structured path from first conversation to your first day on campus.</p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/50 -translate-x-1/2 hidden lg:block" aria-hidden="true" />
          <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative lg:pl-8 animate-fade-in-up" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="flex items-start gap-4 lg:gap-6 mb-6">
                  <div className="flex flex-col items-center lg:absolute lg:left-0 lg:top-0 lg:w-16">
                    <div className="font-heading font-bold text-3xl text-primary/20 lg:text-4xl">{step.number}</div>
                    <div className="relative w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mt-2 lg:mt-4" aria-hidden="true">
                      <step.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="hidden lg:block absolute left-1/2 top-[68px] w-3 h-3 rounded-full bg-primary -translate-x-1/2 border-4 border-background" />
                  </div>
                  <div className="flex-1 lg:pl-20">
                    <h3 className="font-heading font-medium text-xl mb-2">{step.title}</h3>
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    <ul className="space-y-1.5 text-sm">
                      {step.details.map(d => (
                        <li key={d} className="flex items-center gap-2 text-foreground">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}