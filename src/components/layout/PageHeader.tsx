import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumb?: { label: string; href: string }[];
  className?: string;
  background?: "none" | "muted" | "primary";
}

export function PageHeader({ title, description, breadcrumb, className, background = "none" }: PageHeaderProps) {
  const bgClass = { none: "", muted: "bg-muted/50", primary: "bg-primary text-primary-foreground" }[background];

  return (
    <header className={cn("py-16 md:py-24", bgClass, className)}>
      <Container size="md">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              {breadcrumb.map((item, i) => (
                <li key={item.href} className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  {i === breadcrumb.length - 1 ? (
                    <span aria-current="page" className="text-foreground font-medium">{item.label}</span>
                  ) : (
                    <Link href={item.href} className="hover:text-foreground transition-colors">{item.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="font-heading font-medium tracking-tight text-4xl md:text-5xl lg:text-6xl mb-4">{title}</h1>
        {description && <p className="text-body-lg text-muted-foreground max-w-2xl leading-relaxed">{description}</p>}
      </Container>
    </header>
  );
}