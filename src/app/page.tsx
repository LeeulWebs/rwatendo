"use client";

import { Phone } from "lucide-react";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Solar } from "@/components/sections/solar";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { useCompany } from "@/hooks/use-site-data";

function FloatingCall() {
  const { data: company } = useCompany();
  const phone = company?.phones.split(",")[0]?.trim() ?? "0757419103";
  return (
    <a
      href={`tel:${phone.replace(/\s/g, "")}`}
      aria-label={`Call ${phone}`}
      className="lg:hidden fixed bottom-5 right-5 z-50 grid place-items-center size-14 rounded-full bg-gold text-navy shadow-xl shadow-gold/30 hover:bg-gold-dark transition-colors animate-pulse"
    >
      <Phone className="size-6" />
    </a>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Solar />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </div>
  );
}
