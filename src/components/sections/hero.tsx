"use client";

import Image from "next/image";
import { ArrowRight, Phone, ShieldCheck, Star } from "lucide-react";
import { useCompany } from "@/hooks/use-site-data";

export function Hero() {
  const { data: company } = useCompany();
  const phones = company?.phones.split(",")[0]?.trim() ?? "0757419103";

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-house.jpg"
          alt="Modern two-storey house built by Rwatendo Works and Services"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-navy/30" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 pt-28 pb-16 sm:pt-32 sm:pb-24 relative z-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/40 px-4 py-1.5 mb-6 backdrop-blur-sm">
            <Star className="size-3.5 text-gold fill-gold" />
            <span className="text-xs font-bold uppercase tracking-wider text-gold">
              Reliable · Affordable · Professional
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
            Building a{" "}
            <span className="relative inline-block">
              <span className="text-gold">Brighter Tomorrow</span>
              <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-gold/80" />
            </span>
          </h1>

          <p className="mt-3 text-xl sm:text-2xl font-semibold text-white/90">
            Your Dream, Our Work.
          </p>

          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Quality construction, renovation and general services in Uganda.
            From foundation to finish, we do it all — tiling, terrazzo,
            plumbing, electrical, roofing, construction, renovation and solar.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-6 py-3.5 rounded-md hover:bg-gold-dark transition-all shadow-lg shadow-gold/20 hover:shadow-gold/30 hover:-translate-y-0.5"
            >
              Explore Our Services
              <ArrowRight className="size-4" />
            </a>
            <a
              href={`tel:${phones.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-6 py-3.5 rounded-md hover:bg-white/20 transition-all"
            >
              <Phone className="size-4" />
              Call {phones}
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            {[
              { icon: ShieldCheck, label: "Quality Workmanship" },
              { icon: Star, label: "On Time Delivery" },
              { icon: Phone, label: "Customer Satisfaction" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-white/85"
              >
                <Icon className="size-5 text-gold" />
                <span className="text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom diagonal accent */}
      <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-r from-gold via-gold-dark to-gold" />
    </section>
  );
}
