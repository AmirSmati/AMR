import { Container } from "@/components/layout/Container";
import { ArrowRight, Star, Euro, Briefcase, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

const reasons = [
  { icon: Euro, title: "Low/No Tuition Fees", description: "Public universities charge only semester contributions (~€150–350/semester) for all students. Source: DAAD." },
  { icon: Star, title: "Recognized Universities", description: "German universities rank globally for research and teaching. Source: QS, THE rankings." },
  { icon: Briefcase, title: "Post-Study Work Options", description: "Graduates can apply for an 18-month residence permit to seek qualified employment. Source: §20 AufenthG." },
  { icon: Users, title: "International Environment", description: "400,000+ international students; 1,900+ English-taught programs. Source: Destatis 2023, DAAD." },
];

export function WhyGermany() {
  return (
    <section className="py-section bg-background" aria-labelledby="why-germany-heading">
      <Container size="md">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-small font-medium text-primary">
              <Star className="h-4 w-4" />
              Why Germany?
            </div>
            <h2 id="why-germany-heading" className="font-heading font-medium text-3xl md:text-4xl lg:text-5xl leading-tight">
              A leading destination for international students
            </h2>
            <p className="text-body-lg text-muted-foreground">
              Germany combines academic excellence with affordability and career opportunity — making it a top non-English speaking destination for international students.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, i) => (
                <div key={reason.title} className="flex gap-4 p-4 rounded-xl bg-muted/30">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center" aria-hidden="true">
                    <reason.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/study-in-germany" className={cn("inline-flex items-center justify-center gap-2", "h-10 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:bg-primary/80 rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50")}>
              Explore Studying in Germany
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80"
              alt="Students studying in a modern German university library"
              fill
              className="object-cover"
              priority={false}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="max-w-md">
                <div className="font-heading font-medium text-3xl md:text-4xl text-foreground mb-4">
                  400,000+
                </div>
                <p className="text-muted-foreground mb-4">International students choose Germany every year</p>
                <p className="text-caption text-muted-foreground">Source: Destatis 2023</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}