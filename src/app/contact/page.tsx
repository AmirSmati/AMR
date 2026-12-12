"use client";

import { Container } from "@/components/layout/Container";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

function StyledButton({ children, variant = "default", size = "default", className = "", type = "button" }: { children: React.ReactNode; variant?: "default" | "outline" | "ghost" | "accent"; size?: "default" | "lg"; className?: string; type?: "button" | "submit" | "reset" }) {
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
    <button
      type={type}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80"
            alt="Contact us"
            fill
            className="object-cover"
            priority
          />
        </div>
        <Container size="md">
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-heading font-medium tracking-tight text-4xl md:text-5xl lg:text-6xl text-primary-foreground">
              Contact Us
            </h1>
            <p className="text-body-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Ready to start your journey? Get in touch with our team to discuss your study plans in Germany.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-section bg-background" aria-labelledby="contact-info-heading">
        <Container size="md">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-6">
              <div>
                <h2 id="contact-info-heading" className="font-heading font-medium text-3xl md:text-4xl mb-4">Get in Touch</h2>
                <p className="text-body-lg text-muted-foreground">
                  We're here to help you with every step of your journey to studying in Germany.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:info@amr-education.com" className="font-medium text-foreground hover:text-primary transition-colors">info@amr-education.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href="tel:+49123456789" className="font-medium text-foreground hover:text-primary transition-colors">+49 (0) 123 456 789</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Office</p>
                    <p className="font-medium text-foreground">Berlin, Germany</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center" aria-hidden="true">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Working Hours</p>
                    <p className="font-medium text-foreground">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-muted/30 border border-border/50">
                <h3 className="font-heading font-medium text-2xl mb-2">Send us a message</h3>
                <p className="text-muted-foreground mb-6">Fill out the form below and we'll get back to you as soon as possible.</p>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-medium text-foreground mb-1">First Name</label>
                      <input
                        type="text"
                        id="first-name"
                        className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:border-primary focus:ring-3 focus:ring-primary/20 outline-none transition-all"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="last-name" className="block text-sm font-medium text-foreground mb-1">Last Name</label>
                      <input
                        type="text"
                        id="last-name"
                        className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:border-primary focus:ring-3 focus:ring-primary/20 outline-none transition-all"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:border-primary focus:ring-3 focus:ring-primary/20 outline-none transition-all"
                      placeholder="john.doe@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1">Subject</label>
                    <select
                      id="subject"
                      className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:border-primary focus:ring-3 focus:ring-primary/20 outline-none transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="university-placement">University Placement</option>
                      <option value="visa-guidance">Visa & Immigration</option>
                      <option value="pre-departure">Pre-Departure Preparation</option>
                      <option value="settlement">Settlement Support</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:border-primary focus:ring-3 focus:ring-primary/20 outline-none transition-all resize-none"
                      placeholder="Tell us about your study plans..."
                    ></textarea>
                  </div>

                  <StyledButton type="submit" variant="default" size="lg" className="w-full">
                    Send Message
                    <Send className="h-5 w-5" />
                  </StyledButton>
                </form>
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
          </div>
        </Container>
      </section>
    </>
  );
}
