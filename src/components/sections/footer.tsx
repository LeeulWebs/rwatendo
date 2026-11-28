"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from "lucide-react";
import { useCompany } from "@/hooks/use-site-data";

const SERVICE_LINKS = [
  "Tiles Installation",
  "Terrazzo",
  "Grave Terrazzo",
  "Plumbing",
  "Electrical",
  "Construction",
  "Renovation",
  "Roofing",
];

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#solar", label: "Solar" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const { data: company } = useCompany();
  const phones = company?.phones
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean) ?? ["0757419103", "0774104958"];

  return (
    <footer className="bg-navy-dark text-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-2 inline-block mb-4">
              <Image
                src="/images/logo.png"
                alt="Rwatendo Works and Services Ltd"
                width={160}
                height={43}
              />
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              {company?.tagline ?? "Building a Brighter Tomorrow."}
            </p>
            <p className="mt-3 text-white/60 text-xs">
              Reliable, Affordable, Professional. Your dream, our work.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-gold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/70 hover:text-gold text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-gold mb-4 text-sm uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-2">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/70 hover:text-gold text-sm transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gold mb-4 text-sm uppercase tracking-wider">
              Reach Us
            </h4>
            <ul className="space-y-3">
              {phones.map((p) => (
                <li key={p}>
                  <a
                    href={`tel:${p.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 text-white/70 hover:text-gold text-sm transition-colors"
                  >
                    <Phone className="size-4 text-gold shrink-0" />
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${company?.email}`}
                  className="flex items-center gap-2 text-white/70 hover:text-gold text-sm transition-colors break-all"
                >
                  <Mail className="size-4 text-gold shrink-0 mt-0.5" />
                  <span>{company?.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin className="size-4 text-gold shrink-0 mt-0.5" />
                <span>
                  {company?.address}, {company?.location}
                  <br />
                  {company?.poBox}, {company?.country}
                </span>
              </li>
              <li>
                <a
                  href={`https://www.tiktok.com/${company?.tiktok}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-gold text-sm transition-colors"
                >
                  <MessageCircle className="size-4 text-gold shrink-0" />
                  TikTok: {company?.tiktok}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/60 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            {company?.legalName ?? "Rwatendo Works and Services Ltd"}. All
            rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-gold transition-colors"
          >
            Back to top
            <span className="grid place-items-center size-7 rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-colors">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
