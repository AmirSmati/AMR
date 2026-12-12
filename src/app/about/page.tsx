import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Globe, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const values = [
  { icon: Heart, title: "Student First", description: "Every decision starts with what's best for the student's future." },
  { icon: Target, title: "Excellence", description: "We hold ourselves to high standards of quality and integrity." },
  { icon: Globe, title: "Global Perspective", description: "We understand the unique challenges of international students." },
  { icon: Award, title: "Transparency", description: "Honest advice, clear communication." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About AMR Education"
        description="We are an international education consultancy dedicated to guiding students to successful academic journeys in Germany."
        breadcrumb={[{ label: "About", href: "/about" }]}
      />

      <section className="py-section bg-background" aria-labelledby="mission-heading">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 id="mission-heading" className="font-heading font-medium text-3xl md:text-4xl">Our Mission</h2>
              <p className="text-body-lg text-muted-foreground">
                To make world-class German education accessible to talented students worldwide, regardless of background or nationality.
              </p>
              <p className="text-body-lg text-muted-foreground">
                Founded on the principle that every student deserves personalized, trustworthy guidance.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80"
                alt="AMR Education team working with international students"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section bg-muted/30" aria-labelledby="values-heading">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 id="values-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">Our Values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <Card key={value.title} className={cn("animate-fade-in-up")} style={{ animationDelay: `${i * 100}ms` }}>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4" aria-hidden="true">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading font-medium text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}