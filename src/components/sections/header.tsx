"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCompany } from "@/hooks/use-site-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#solar", label: "Solar" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { data: company } = useCompany();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const phones = company?.phones.split(",")[0]?.trim() ?? "0757419103";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur shadow-md py-2"
          : "bg-white/90 backdrop-blur-sm py-3"
      )}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center shrink-0">
            <Image
              src="/images/logo.png"
              alt="Rwatendo Works and Services Ltd logo"
              width={170}
              height={46}
              priority
              className="transition-all"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm font-semibold text-navy/85 hover:text-navy hover:bg-navy/5 rounded-md transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${phones.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm font-bold text-navy"
            >
              <span className="grid place-items-center size-9 rounded-full bg-gold text-navy shadow-sm">
                <Phone className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                  Call Now
                </span>
                {phones}
              </span>
            </a>
          </div>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-navy"
                aria-label="Open menu"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] sm:w-[360px] bg-white p-0"
            >
              <div className="flex items-center justify-between p-4 border-b border-navy/10">
                <Image
                  src="/images/logo.png"
                  alt="Rwatendo logo"
                  width={140}
                  height={38}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </Button>
              </div>
              <nav className="flex flex-col p-4 gap-1">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 text-base font-semibold text-navy hover:bg-navy/5 rounded-md transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={`tel:${phones.replace(/\s/g, "")}`}
                  className="mt-4 flex items-center justify-center gap-2 bg-gold text-navy font-bold px-4 py-3 rounded-md hover:bg-gold-dark transition-colors"
                >
                  <Phone className="size-4" />
                  Call {phones}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
