"use client";

import Image from "next/image";
import { Check, ArrowUpRight } from "lucide-react";
import { useServices } from "@/hooks/use-site-data";
import { getIcon } from "@/lib/icons";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export function Services() {
  const { data: services, isLoading } = useServices();

  return (
    <section id="services" className="py-20 sm:py-28 bg-muted/40">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              What We Do
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
            Our Services
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Quality construction, renovation and general services. Whatever
            you need built, fixed or finished — our team delivers.
          </p>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-[420px] rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services?.map((s) => {
              const Icon = getIcon(s.icon);
              const features = s.features.split(",").filter(Boolean);
              return (
                <article
                  key={s.id}
                  className="group relative flex flex-col rounded-2xl bg-white border border-navy/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                    {/* Icon badge */}
                    <div className="absolute -bottom-6 left-5 grid place-items-center size-12 rounded-xl bg-gold text-navy shadow-lg ring-4 ring-white">
                      <Icon className="size-6" />
                    </div>
                    {s.featured && (
                      <Badge className="absolute top-3 right-3 bg-gold text-navy border-0 hover:bg-gold">
                        Popular
                      </Badge>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-5 pt-8">
                    <h3 className="text-lg font-bold text-navy leading-tight">
                      {s.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                      {s.tagline}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {s.description}
                    </p>

                    {/* Features */}
                    <ul className="mt-4 space-y-1.5">
                      {features.slice(0, 4).map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-xs text-navy/80"
                        >
                          <Check className="size-3.5 text-gold-dark shrink-0" />
                          <span className="truncate">{f.trim()}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-navy hover:text-gold-dark transition-colors"
                    >
                      Enquire
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Supply & install note */}
        <div className="mt-12 rounded-2xl bg-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold">
              Supply &amp; Install — Building Materials &amp; Solar Equipment
            </h3>
            <p className="mt-2 text-white/80 text-sm">
              We supply and install tiles (all types &amp; sizes), adhesive,
              white cement, grout, building materials and solar equipment &amp;
              accessories.
            </p>
          </div>
          <a
            href="#solar"
            className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-5 py-3 rounded-md hover:bg-gold-dark transition-colors shrink-0"
          >
            View Solar Solutions
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
