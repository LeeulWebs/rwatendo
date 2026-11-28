"use client";

import { useBadges } from "@/hooks/use-site-data";
import { getIcon } from "@/lib/icons";
import { Skeleton } from "@/components/ui/skeleton";

export function WhyChooseUs() {
  const { data: badges, isLoading } = useBadges();

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Why Choose Rwatendo
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
            Built on Trust, Delivered with Pride
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            We combine skilled craftsmanship, dependable scheduling and honest
            pricing on every single project.
          </p>
        </div>

        {/* Badges */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {badges?.map((b, i) => {
              const Icon = getIcon(b.icon);
              return (
                <div
                  key={b.id}
                  className="group relative rounded-2xl border border-navy/10 bg-white p-6 text-center hover:border-gold hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  {/* corner accent */}
                  <span className="absolute top-0 right-0 h-16 w-16 bg-gold/10 rounded-bl-full group-hover:bg-gold/20 transition-colors" />

                  <div className="relative mx-auto grid place-items-center size-16 rounded-2xl bg-navy text-gold mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="size-8" />
                  </div>
                  <div className="absolute top-3 left-3 text-5xl font-extrabold text-navy/5 leading-none select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="relative font-bold text-navy">{b.title}</h3>
                  <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-navy to-navy-light text-white p-6 sm:p-8 text-center">
          <p className="text-lg sm:text-xl font-bold">
            From foundation to finish, we do it all.
          </p>
          <p className="mt-1 text-white/80 text-sm">
            One trusted partner for construction, renovation, tiling, terrazzo,
            plumbing, electrical, roofing and solar.
          </p>
        </div>
      </div>
    </section>
  );
}
