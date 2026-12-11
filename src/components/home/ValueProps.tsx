import { Container } from "@/components/layout/Container";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Globe, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const valueProps = [
  { icon: Shield, title: "Trusted Guidance", description: "Experienced consultants navigating German higher education for international students." },
  { icon: Globe, title: "Global Perspective", description: "Supporting students from diverse educational backgrounds worldwide." },
  { icon: Clock, title: "End-to-End Support", description: "From university selection to visa approval and settlement." },
];

export function ValueProps() {
  return (
    <section className="py-section bg-background" aria-labelledby="value-props-heading">
      <Container size="md">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="value-props-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">Why choose AMR?</h2>
          <p className="text-body-lg text-muted-foreground">We combine expertise with personal care for your German education journey.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {valueProps.map((prop, i) => (
            <Card key={prop.title} className={cn("transition-shadow duration-300 hover:shadow-lg", "animate-fade-in-up")} style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6 md:p-8 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent mb-4" aria-hidden="true">
                  <prop.icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-medium text-xl mb-2">{prop.title}</h3>
                <p className="text-muted-foreground">{prop.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}