import { Container } from "@/components/layout/Container";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowRight, GraduationCap, FileText, Briefcase, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const services = [
  { id: "placement", icon: GraduationCap, title: "University Placement", description: "Match with the right German university and program. Application strategy, document preparation, and submission management.", features: ["Program matching", "Document review", "Application submission", "Interview preparation"] },
  { id: "visa", icon: FileText, title: "Visa & Immigration", description: "Complete visa application support including blocked account setup, health insurance, and embassy appointment guidance.", features: ["Blocked account guidance", "Health insurance selection", "Appointment preparation", "Document checklist"] },
  { id: "preparation", icon: Briefcase, title: "Pre-Departure Preparation", description: "Language course placement, accommodation search, banking setup, and cultural orientation.", features: ["Language courses", "Housing search", "Banking setup", "Cultural orientation"] },
  { id: "settlement", icon: Heart, title: "Settlement Support", description: "Ongoing support after arrival: residence permit, university enrollment, part-time job search, and community integration.", features: ["Residence permit support", "Enrollment assistance", "Job search guidance", "Community access"] },
];

export function ServicesPreview() {
  return (
    <section className="py-section bg-muted/30" aria-labelledby="services-preview-heading">
      <Container size="md">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 id="services-preview-heading" className="font-heading font-medium text-3xl md:text-4xl mb-2">Our Services</h2>
            <p className="text-body-lg text-muted-foreground">Comprehensive support for every stage of your German education journey.</p>
          </div>
          <Link href="/services" className={cn("inline-flex items-center justify-center gap-2", "h-8 gap-1 px-2.5 border border-border bg-background hover:bg-muted hover:text-foreground rounded-lg text-sm font-medium whitespace-nowrap transition-colors")}>
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <Card key={service.id} className={cn("transition-shadow duration-300 hover:shadow-lg h-full flex flex-col", "animate-fade-in-up")} style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4" aria-hidden="true">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-medium text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{service.description}</p>
                <ul className="space-y-2 text-sm text-foreground">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex items-center justify-between border-t border-border/50">
                <Link href={`/services#${service.id}`} className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80">
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}