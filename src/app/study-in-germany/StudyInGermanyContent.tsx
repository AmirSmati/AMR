"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowRight, GraduationCap, Euro, Briefcase, Heart, Globe, BookOpen, Users, Building2, CheckCircle2 } from "lucide-react";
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

export function StudyInGermanyContent() {
  return (
    <div className="space-y-12">
      {/* Programs Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-medium text-2xl mb-2">Study Programs</h3>
            <p className="text-muted-foreground">Germany offers a wide range of programs for international students.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { type: "Bachelor's Programs", count: "~7,000", focus: "Undergraduate degrees, typically 3-4 years", icon: GraduationCap },
            { type: "Master's Programs", count: "~1,900+", focus: "Graduate degrees, typically 1-2 years", icon: Briefcase },
            { type: "English-Taught", count: "1,900+", focus: "Programs taught entirely in English", icon: Globe },
          ].map((p, i) => (
            <Card key={p.type} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center" aria-hidden="true">
                    <p.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{p.type}</h4>
                    <p className="text-sm text-muted-foreground">{p.count} programs</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{p.focus}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Admission Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-medium text-2xl mb-2">Admission Requirements</h3>
            <p className="text-muted-foreground">Understanding what you need to apply to German universities.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "Academic Qualifications", items: ["High school diploma or equivalent", "University entrance qualification", "Transcripts and grades"] },
            { title: "Language Requirements", items: ["German proficiency (TestDaF, DSH)", "English proficiency (IELTS, TOEFL)", "Specific to program language"] },
            { title: "Additional Requirements", items: ["Motivation letter", "CV and resume", "Portfolio for creative programs"] },
            { title: "Visa & Documentation", items: ["Valid passport", "Proof of financial resources", "Health insurance coverage"] },
          ].map((section, i) => (
            <Card key={section.title} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <h4 className="font-medium mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Costs Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-medium text-2xl mb-2">Costs & Funding</h3>
            <p className="text-muted-foreground">Understanding the financial aspects of studying in Germany.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Tuition Fees", desc: "Public universities: €0-350/semester", sub: "Private: €8,000-20,000/year" },
            { title: "Living Expenses", desc: "€800-1,200/month", sub: "Housing, food, insurance, transport" },
            { title: "Blocked Account", desc: "€11,208/year", sub: "Required for student visa" },
          ].map((cost, i) => (
            <Card key={cost.title} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <h4 className="font-medium mb-2">{cost.title}</h4>
                <p className="text-lg font-bold text-primary mb-2">{cost.desc}</p>
                <p className="text-sm text-muted-foreground">{cost.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Student Life Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-medium text-2xl mb-2">Student Life</h3>
            <p className="text-muted-foreground">What to expect as a student in Germany.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "Accommodation", desc: "Student dormitories, private apartments, or shared flats (WG)." },
            { title: "Health Insurance", desc: "Mandatory for all students. Public: ~€120/month, Private: ~€100/month." },
            { title: "Transport", desc: "Semester ticket includes public transport in your region." },
            { title: "Social Life", desc: "Student unions, clubs, and cultural events offer great networking." },
          ].map((life, i) => (
            <Card key={life.title} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <h4 className="font-medium mb-2">{life.title}</h4>
                <p className="text-sm text-muted-foreground">{life.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Work & Career Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-medium text-2xl mb-2">Work & Career</h3>
            <p className="text-muted-foreground">Opportunities for international students in Germany.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "During Studies", desc: "Work up to 120 full days or 240 half days per year." },
            { title: "After Graduation", desc: "18-month residence permit to seek qualified employment." },
            { title: "Working Student Jobs", desc: "Gain experience while studying. €10-15/hour typical." },
            { title: "Career Services", desc: "University career centers and job portals for international students." },
          ].map((work, i) => (
            <Card key={work.title} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6">
                <h4 className="font-medium mb-2">{work.title}</h4>
                <p className="text-sm text-muted-foreground">{work.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Visa Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h3 className="font-heading font-medium text-2xl mb-2">Visa Process</h3>
            <p className="text-muted-foreground">Step-by-step guidance for your German student visa.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "1", title: "University Admission", desc: "Apply and receive admission letter" },
            { step: "2", title: "Blocked Account", desc: "Open and fund blocked account" },
            { step: "3", title: "Visa Application", desc: "Apply at German embassy/consulate" },
          ].map((visa, i) => (
            <Card key={visa.step} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold mb-3">
                  {visa.step}
                </div>
                <h4 className="font-medium mb-2">{visa.title}</h4>
                <p className="text-sm text-muted-foreground">{visa.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
