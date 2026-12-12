import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/constants";
import Image from "next/image";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Ready to start your journey? Get in touch to discuss your study plans in Germany."
        breadcrumb={[{ label: "Contact", href: "/contact" }]}
      />

      <section className="py-section bg-background" aria-labelledby="contact-heading">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-6">
              <Card className="bg-primary text-primary-foreground border-primary/20">
                <CardHeader>
                  <CardTitle className="text-2xl">Get in Touch</CardTitle>
                  <CardDescription>We'll respond within one business day.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-primary-foreground/80 mb-6">Contact form coming soon. For now, please email us directly.</p>
                  <a href="mailto:info@amr-education.com" className="inline-flex items-center gap-2 text-accent hover:underline font-medium">
                    info@amr-education.com
                  </a>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true"><Mail className="h-5 w-5 text-primary" /></div>
                  <div><p className="text-sm text-muted-foreground">Email</p><a href="mailto:info@amr-education.com" className="font-medium text-foreground hover:text-primary transition-colors">info@amr-education.com</a></div>
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                alt="Modern office building in Berlin"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}