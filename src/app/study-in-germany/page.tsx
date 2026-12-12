import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowRight, GraduationCap, Euro, Briefcase, Heart, Globe, BookOpen, Users, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

const tabsData = [
  { id: "why", label: "Why Germany", icon: Globe },
  { id: "universities", label: "Universities", icon: Building2 },
  { id: "programs", label: "Programs", icon: GraduationCap },
  { id: "admission", label: "Admission", icon: BookOpen },
  { id: "costs", label: "Costs & Funding", icon: Euro },
  { id: "life", label: "Student Life", icon: Heart },
  { id: "work", label: "Work & Career", icon: Briefcase },
  { id: "visa", label: "Visa", icon: Users },
];

const whyGermanyContent = [
  { icon: Euro, title: "Low/No Tuition Fees", desc: "Public universities charge only semester contributions (~€150–350/semester) for all students. Source: DAAD." },
  { icon: GraduationCap, title: "Recognized Degrees", desc: "German university degrees are internationally recognized. Many programs rank globally. Source: QS, THE rankings." },
  { icon: Briefcase, title: "Post-Study Work Visa", desc: "Graduates can apply for an 18-month residence permit to seek qualified employment. Source: §20 AufenthG." },
  { icon: Globe, title: "English-Taught Programs", desc: "1,900+ programs taught entirely in English. Source: DAAD International Programmes database." },
  { icon: Heart, title: "Quality of Life", desc: "Safe cities, excellent public transport, universal healthcare, central European location." },
  { icon: Users, title: "International Community", desc: "400,000+ international students (13% of student body). Source: Destatis 2023." },
];

const statsData = [
  { value: "429", label: "Universities", icon: Building2, source: "HRK 2024" },
  { value: "21,000+", label: "Study Programs", icon: BookOpen, source: "HRK 2024" },
  { value: "400,000+", label: "Int'l Students", icon: Users, source: "Destatis 2023" },
  { value: "€0*", label: "Tuition (Public)", icon: Euro, source: "State laws" },
];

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

export default function StudyInGermanyPage() {
  return (
    <>
      <PageHeader
        title="Study in Germany"
        description="Key information about pursuing higher education in Germany — universities, admission, costs, visa, and student life. Based on official sources."
        breadcrumb={[{ label: "Study in Germany", href: "/study-in-germany" }]}
      />

      <section className="py-section bg-muted/30 border-y border-border/50" aria-labelledby="stats-heading">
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
          <p className="text-caption text-muted-foreground text-center mt-4">*Semester contributions apply. Private universities charge tuition. Confirm with individual institutions.</p>
        </Container>
      </section>

      <section className="py-section bg-background" aria-labelledby="tabs-heading">
        <Container size="md">
          <div className="max-w-4xl">
            <Tabs defaultValue="why" className="w-full">
              <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 gap-1 bg-muted p-1 rounded-xl" role="tablist">
                {tabsData.map(tab => (
                  <TabsTrigger key={tab.id} value={tab.id} className={cn("gap-2 px-3 py-2.5 text-sm font-medium", "data-[state=active]:bg-background data-[state=active]:shadow-sm")}>
                    <tab.icon className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabsData.map(tab => (
                <TabsContent key={tab.id} value={tab.id} className="mt-6 space-y-6 animate-fade-in-up">
                  {tab.id === "why" && (
                    <div className="space-y-6">
                      <h3 className="font-heading font-medium text-2xl mb-4">Why Germany</h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyGermanyContent.map((item, i) => (
                          <Card key={item.title} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                            <CardContent className="p-6">
                              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4" aria-hidden="true">
                                <item.icon className="h-6 w-6" />
                              </div>
                              <h4 className="font-medium mb-2">{item.title}</h4>
                              <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {tab.id === "universities" && (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                        <div>
                          <h3 className="font-heading font-medium text-2xl mb-1">University Types</h3>
                          <p className="text-muted-foreground">Germany has three main types of higher education institutions.</p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-3 gap-6">
                        {[
                          { type: "Research Universities", count: "~110", focus: "Theoretical, research-oriented", examples: "TU Munich, Heidelberg, LMU, Humboldt Berlin", icon: GraduationCap },
                          { type: "Universities of Applied Sciences", count: "~215", focus: "Practice-oriented, industry links", examples: "HTW Berlin, FH Aachen, Munich UAS", icon: Briefcase },
                          { type: "Art & Music Colleges", count: "~55", focus: "Creative disciplines, portfolio-based", examples: "UdK Berlin, HfM Munich, Kunstakademie Düsseldorf", icon: Heart },
                        ].map((u, i) => (
                          <Card key={u.type} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                            <CardContent className="p-6">
                              <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center" aria-hidden="true">
                                  <u.icon className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                  <h4 className="font-medium">{u.type}</h4>
                                  <p className="text-sm text-muted-foreground">{u.count} institutions</p>
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground mb-4">{u.focus}</p>
                              <p className="text-xs text-muted-foreground"><strong>Examples:</strong> {u.examples}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {["programs", "admission", "costs", "life", "work", "visa"].includes(tab.id) && (
                    <div className="space-y-6">
                      <h3 className="font-heading font-medium text-2xl mb-4">{tab.label}</h3>
                      <p className="text-muted-foreground">Detailed content for this section will be added. Refer to official sources: DAAD, Federal Foreign Office, university websites.</p>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </Container>
      </section>

      <section className="py-section bg-primary text-primary-foreground" aria-labelledby="germany-cta">
        <Container size="md">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h2 id="germany-cta" className="font-heading font-medium text-3xl md:text-4xl">Ready to explore your options?</h2>
            <p className="text-body-lg text-primary-foreground/80">Contact us to discuss your study plans.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <StyledButton href="/contact" variant="accent" size="lg">
                Get in Touch
                <ArrowRight className="h-5 w-5" />
              </StyledButton>
              <StyledButton href="/services" variant="outline" size="lg">
                View Our Services
              </StyledButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}