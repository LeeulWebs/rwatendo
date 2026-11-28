"use client";

import { Target, Eye, Hammer } from "lucide-react";
import { useCompany } from "@/hooks/use-site-data";
import { Skeleton } from "@/components/ui/skeleton";

export function About() {
  const { data: company, isLoading } = useCompany();

  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                About Rwatendo
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
              From foundation to finish,{" "}
              <span className="text-gold-dark">we do it all.</span>
            </h2>

            {isLoading ? (
              <div className="mt-6 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-9/12" />
              </div>
            ) : (
              <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {company?.about}
              </p>
            )}

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { value: "8+", label: "Core Services" },
                { value: "100%", label: "Commitment" },
                { value: "1", label: "Goal — Your Dream" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-navy/10 bg-navy/[0.03] p-4 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-navy">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: mission & vision */}
          <div className="space-y-5">
            <div className="rounded-2xl bg-navy text-white p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-12 translate-x-12 blur-2xl" />
              <div className="flex items-center gap-3 mb-3">
                <span className="grid place-items-center size-11 rounded-lg bg-gold text-navy">
                  <Target className="size-5" />
                </span>
                <h3 className="text-xl font-bold">Our Mission</h3>
              </div>
              {isLoading ? (
                <Skeleton className="h-4 w-full bg-white/15" />
              ) : (
                <p className="text-white/85 leading-relaxed">
                  {company?.mission}
                </p>
              )}
            </div>

            <div className="rounded-2xl border-2 border-gold/40 bg-gold/[0.06] p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-navy/10 rounded-full -translate-y-12 translate-x-12 blur-2xl" />
              <div className="flex items-center gap-3 mb-3">
                <span className="grid place-items-center size-11 rounded-lg bg-navy text-gold">
                  <Eye className="size-5" />
                </span>
                <h3 className="text-xl font-bold text-navy">Our Vision</h3>
              </div>
              {isLoading ? (
                <Skeleton className="h-4 w-full" />
              ) : (
                <p className="text-navy/80 leading-relaxed">
                  {company?.vision}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-navy-dark text-white p-5">
              <span className="grid place-items-center size-12 rounded-lg bg-gold text-navy shrink-0">
                <Hammer className="size-6" />
              </span>
              <p className="font-semibold text-sm sm:text-base">
                <span className="text-gold">Let&apos;s Build Together!</span>
                <br />
                <span className="text-white/80 font-normal">
                  Reliable, affordable, professional — every project, every
                  time.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
