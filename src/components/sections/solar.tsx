"use client";

import Image from "next/image";
import {
  SunMedium,
  BatteryCharging,
  PlugZap,
  Lightbulb,
  Tv,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const SOLAR_PRODUCTS = [
  {
    icon: SunMedium,
    name: "Solar Panels",
    desc: "High-efficiency panels for homes & businesses.",
  },
  {
    icon: BatteryCharging,
    name: "Batteries",
    desc: "Reliable storage for round-the-clock power.",
  },
  {
    icon: PlugZap,
    name: "Inverters",
    desc: "Pure-sine inverters sized to your load.",
  },
  {
    icon: ShieldCheck,
    name: "Solar Security Lights",
    desc: "Bright, motion-activated, off-grid protection.",
  },
  {
    icon: Lightbulb,
    name: "Electric Gadgets",
    desc: "TVs, radios, cookers & more — solar-ready.",
  },
  {
    icon: Tv,
    name: "Accessories",
    desc: "Cables, mounts, controllers & fittings.",
  },
];

export function Solar() {
  return (
    <section id="solar" className="relative py-20 sm:py-28 bg-navy text-white overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-gold/15 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 -left-24 w-72 h-72 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/15">
              <Image
                src="/images/service-solar.jpg"
                alt="Solar panel installation by Rwatendo Works and Services"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-dark/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 rounded-xl bg-gold text-navy p-4 shadow-xl max-w-[220px]">
              <div className="text-3xl font-extrabold leading-none">100%</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider">
                Clean Energy Solutions
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Powering Your Future
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Solar Equipment Supply &amp;{" "}
              <span className="text-gold">Installation</span>
            </h2>

            <p className="mt-5 text-white/80 leading-relaxed">
              Go off-grid or supplement your power with reliable solar
              solutions. We supply and install complete solar systems and
              accessories — engineered for Ugandan conditions and built to
              last.
            </p>

            {/* Products grid */}
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {SOLAR_PRODUCTS.map(({ icon: Icon, name, desc }) => (
                <div
                  key={name}
                  className="flex items-start gap-3 rounded-xl bg-white/[0.06] border border-white/10 p-4 hover:bg-white/[0.1] transition-colors"
                >
                  <span className="grid place-items-center size-10 rounded-lg bg-gold/15 text-gold shrink-0">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <div className="font-bold text-sm">{name}</div>
                    <div className="text-xs text-white/70 mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 bg-gold text-navy font-bold px-6 py-3.5 rounded-md hover:bg-gold-dark transition-all shadow-lg shadow-gold/20"
            >
              Request a Solar Quote
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
