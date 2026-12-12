import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "full";
  className?: string;
}

export function Container({ children, size = "md", className }: ContainerProps) {
  const maxWidth = {
    sm: "max-w-3xl",
    md: "max-w-6xl",
    lg: "max-w-7xl",
    full: "max-w-full",
  }[size];

  return (
    <div className={cn("mx-auto px-[var(--space-container)]", maxWidth, className)}>
      {children}
    </div>
  );
}