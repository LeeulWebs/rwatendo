"use client";

import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Navigation,
} from "lucide-react";
import { useCompany } from "@/hooks/use-site-data";
import { Skeleton } from "@/components/ui/skeleton";

export function Contact() {
  const { data: company, isLoading } = useCompany();

  const phones = company?.phones
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean) ?? ["0757419103", "0774104958"];

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-navy text-white overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Get In Touch
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            Let&apos;s Build Together
          </h2>
          <p className="mt-4 text-white/80 text-base sm:text-lg">
            Ready to start your project? Reach out to Rwatendo Works and
            Services Ltd — we&apos;re here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact details card */}
          <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="grid place-items-center size-9 rounded-lg bg-gold text-navy">
                <Phone className="size-5" />
              </span>
              Contact Details
            </h3>

            {/* Phones */}
            <div className="mb-6">
              <div className="text-xs font-bold uppercase tracking-wider text-gold mb-3">
                Phone Numbers
              </div>
              {isLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-12 w-full bg-white/10" />
                  <Skeleton className="h-12 w-full bg-white/10" />
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="group flex items-center gap-3 rounded-xl bg-white/[0.07] border border-white/10 px-4 py-3 hover:bg-gold hover:text-navy hover:border-gold transition-all"
                    >
                      <span className="grid place-items-center size-9 rounded-full bg-gold/15 text-gold group-hover:bg-navy group-hover:text-gold shrink-0 transition-colors">
                        <Phone className="size-4" />
                      </span>
                      <span className="font-bold text-base tracking-wide">
                        {p}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Email */}
            <div className="mb-6">
              <div className="text-xs font-bold uppercase tracking-wider text-gold mb-3">
                Email
              </div>
              {isLoading ? (
                <Skeleton className="h-12 w-full bg-white/10" />
              ) : (
                <a
                  href={`mailto:${company?.email}`}
                  className="group flex items-center gap-3 rounded-xl bg-white/[0.07] border border-white/10 px-4 py-3 hover:bg-gold hover:text-navy hover:border-gold transition-all"
                >
                  <span className="grid place-items-center size-9 rounded-full bg-gold/15 text-gold group-hover:bg-navy group-hover:text-gold shrink-0 transition-colors">
                    <Mail className="size-4" />
                  </span>
                  <span className="font-semibold text-sm sm:text-base break-all">
                    {company?.email}
                  </span>
                </a>
              )}
            </div>

            {/* TikTok */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold mb-3">
                Follow Us
              </div>
              {isLoading ? (
                <Skeleton className="h-12 w-full bg-white/10" />
              ) : (
                <a
                  href={`https://www.tiktok.com/${company?.tiktok}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl bg-white/[0.07] border border-white/10 px-4 py-3 hover:bg-gold hover:text-navy hover:border-gold transition-all"
                >
                  <span className="grid place-items-center size-9 rounded-full bg-gold/15 text-gold group-hover:bg-navy group-hover:text-gold shrink-0 transition-colors">
                    <MessageCircle className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-white/60 group-hover:text-navy/70">
                      TikTok
                    </span>
                    <span className="font-bold text-sm">
                      {company?.tiktok}
                    </span>
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Address card */}
          <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="grid place-items-center size-9 rounded-lg bg-gold text-navy">
                <MapPin className="size-5" />
              </span>
              Visit Our Office
            </h3>

            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-5 w-full bg-white/10" />
                <Skeleton className="h-5 w-2/3 bg-white/10" />
                <Skeleton className="h-32 w-full bg-white/10" />
              </div>
            ) : (
              <>
                <div className="rounded-xl bg-white/[0.07] border border-white/10 p-5">
                  <div className="flex items-start gap-3">
                    <Navigation className="size-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">{company?.legalName}</div>
                      <div className="text-white/80 text-sm mt-1">
                        {company?.address}
                        <br />
                        {company?.location}, {company?.country}
                        <br />
                        {company?.poBox}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map embed */}
                <div className="mt-5 rounded-xl overflow-hidden border border-white/10 h-48 bg-navy-dark">
                  <iframe
                    title="Rwatendo office location — Nsambya, Kampala"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=32.570%2C0.295%2C32.590%2C0.305&layer=mapnik&marker=0.300%2C32.580"
                    className="w-full h-full grayscale-[0.3] contrast-110"
                    loading="lazy"
                  />
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl bg-gold/10 border border-gold/30 p-4">
                  <Clock className="size-5 text-gold shrink-0" />
                  <div className="text-sm">
                    <div className="font-bold text-gold">
                      Available for projects across Uganda
                    </div>
                    <div className="text-white/70">
                      Call us to schedule a consultation or site visit.
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
