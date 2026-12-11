import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const footerLinks = {
  company: [
    { href: "/about", label: "About AMR" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    { href: "/services#placement", label: "University Placement" },
    { href: "/services#visa", label: "Visa Guidance" },
    { href: "/services#preparation", label: "Preparation" },
    { href: "/services#settlement", label: "Settlement" },
  ],
  resources: [
    { href: "/study-in-germany", label: "Study in Germany" },
  ],
  legal: [
    { href: "/impressum", label: "Impressum" },
    { href: "/datenschutz", label: "Datenschutz" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30" role="contentinfo">
      <Container size="md" className="py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 font-heading font-medium text-2xl text-foreground">
              <span className="text-primary">AMR</span>
              <span className="text-accent">Education</span>
            </Link>
            <p className="text-muted-foreground text-body-lg max-w-xs">
              Your journey to studying in Germany, guided by AMR.
            </p>
          </div>

          <nav aria-label="Company"><h3 className="font-heading font-medium text-lg mb-4">Company</h3>
            <ul className="space-y-3">{footerLinks.company.map(l => <li key={l.href}><Link href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Services"><h3 className="font-heading font-medium text-lg mb-4">Services</h3>
            <ul className="space-y-3">{footerLinks.services.map(l => <li key={l.href}><Link href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Resources"><h3 className="font-heading font-medium text-lg mb-4">Resources</h3>
            <ul className="space-y-3">{footerLinks.resources.map(l => <li key={l.href}><Link href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Legal"><h3 className="font-heading font-medium text-lg mb-4">Legal</h3>
            <ul className="space-y-3">{footerLinks.legal.map(l => <li key={l.href}><Link href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link></li>)}</ul>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}