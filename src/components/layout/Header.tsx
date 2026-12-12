"use client";

import { Menu, X, Mail } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

function useMobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { isOpen, setIsOpen, isScrolled, toggle: () => setIsOpen(o => !o), close: () => setIsOpen(false) };
}

function useFocusTrap(enabled: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!enabled || !containerRef.current) return;

    if (e.key === "Escape") {
      return;
    }

    if (e.key !== "Tab") return;

    const container = containerRef.current;
    const focusableElements = Array.from(container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ));

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (firstElement === undefined || lastElement === undefined) return;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    if (!container) return;

    previousActiveElement.current = document.activeElement as HTMLElement;
    container.addEventListener("keydown", handleKeyDown);

    const focusableElements = Array.from(container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ));
    focusableElements[0]?.focus();

    return () => {
      container.removeEventListener("keydown", handleKeyDown);
      previousActiveElement.current?.focus();
    };
  }, [enabled, handleKeyDown]);

  return containerRef;
}

export function Header() {
  const { isOpen, setIsOpen, isScrolled, close } = useMobileNav();
  const drawerRef = useFocusTrap(isOpen);
  const pathname = usePathname();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-200", isScrolled ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm" : "bg-transparent")}>
      <nav className="mx-auto max-w-screen-2xl px-6" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo - mx-6 from left border */}
          <Link href="/" className="flex items-center gap-2 font-heading font-medium text-xl text-foreground" aria-label={`${siteConfig.name} - Home`}>
            <span className="text-primary">AMR</span>
            <span className="text-accent">Education</span>
          </Link>

          {/* Desktop Navigation - centered */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {siteConfig.navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={cn("text-sm font-medium transition-colors", pathname === item.href ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Contact - mx-6 from right border */}
          <div className="hidden md:flex md:items-center">
            <Link
              href="/contact"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div ref={drawerRef} id="mobile-nav" className={cn("md:hidden overflow-hidden transition-all duration-300 ease-in-out", isOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0")} onKeyDown={handleKeyDown}>
          <div className="flex flex-col gap-2 pt-4">
            {siteConfig.navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={cn("px-4 py-3 text-base font-medium rounded-lg", pathname === item.href ? "bg-muted text-foreground" : "text-foreground hover:bg-muted")}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-border my-2" />
            <Link
              href="/contact"
              className="flex items-center gap-2 px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={close}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}