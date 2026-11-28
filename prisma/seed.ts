import { db } from "../src/lib/db";

async function main() {
  // Clear existing data
  await db.service.deleteMany();
  await db.companyInfo.deleteMany();
  await db.trustBadge.deleteMany();

  // ---- Company Info ----
  await db.companyInfo.create({
    data: {
      name: "Rwatendo",
      legalName: "Rwatendo Works and Services Ltd",
      tagline: "Building a Brighter Tomorrow",
      about:
        "Rwatendo Works and Services Ltd is a Ugandan construction and general services company headquartered in Nsambya, Kampala. We deliver reliable, affordable and professional solutions for residential, commercial and institutional projects across the country. From foundation to finish, our skilled teams handle every detail so that your dream becomes durable, beautiful reality.",
      mission:
        "To provide reliable, affordable and professional construction, renovation and general services that build lasting value for our clients and communities.",
      vision:
        "To be Uganda's most trusted works and services partner — building a brighter tomorrow, one project at a time.",
      phones: "0757419103, 0774104958",
      email: "tendomukibi119@gmail.com",
      address: "Nsambya, Kevins Road",
      poBox: "P.O. Box 930150 Kibuye",
      location: "Nsambya, Kampala",
      country: "Uganda",
      tiktok: "@mukibitendo",
      established: "Uganda",
    },
  });

  // ---- Services ----
  const services = [
    {
      slug: "tiles-installation",
      name: "Tiles Installation",
      tagline: "Supply & Installation",
      description:
        "Professional supply and installation of tiles of all types and sizes. From floor to wall, kitchen to bathroom — flawless finishes that last.",
      icon: "Grid2x2",
      image: "/images/service-tiles.jpg",
      features:
        "All types & sizes of tiles,Adhesive supply,White cement,Grout,Precision laying",
      featured: true,
      order: 1,
    },
    {
      slug: "terrazzo",
      name: "Terrazzo",
      tagline: "For Houses & Graves",
      description:
        "Beautiful, durable terrazzo finishes for houses and memorial sites. Custom designs, polished to a lasting shine.",
      icon: "Layers",
      image: "/images/service-terrazzo.jpg",
      features:
        "House terrazzo,Grave terrazzo,Custom designs,Polished finishes,Durable surfaces",
      featured: false,
      order: 2,
    },
    {
      slug: "grave-terrazzo",
      name: "Grave Terrazzo",
      tagline: "Beautiful & Durable",
      description:
        "Honour your loved ones with elegant, weather-resistant grave terrazzo. Crafted with respect and built to endure.",
      icon: "Monument",
      image: "/images/service-terrazzo.jpg",
      features:
        "Memorial terrazzo,Weather resistant,Custom inscriptions,Durable,Respectful craftsmanship",
      featured: false,
      order: 3,
    },
    {
      slug: "plumbing",
      name: "Plumbing",
      tagline: "Repairs & Installations",
      description:
        "Full-service plumbing — repairs, new installations, fittings and water systems. Clean, code-compliant and leak-free.",
      icon: "Wrench",
      image: "/images/service-plumbing.jpg",
      features:
        "Repairs,New installations,Fittings,Water systems,Leak detection",
      featured: false,
      order: 4,
    },
    {
      slug: "electrical",
      name: "Electrical",
      tagline: "Wiring & Installations",
      description:
        "Safe, certified electrical wiring and installations for homes and businesses. From sockets to full rewiring and panels.",
      icon: "Zap",
      image: "/images/service-electrical.jpg",
      features:
        "Wiring,Installations,Panel upgrades,Sockets & lighting,Safety inspections",
      featured: true,
      order: 5,
    },
    {
      slug: "construction",
      name: "Construction",
      tagline: "New Projects & Extensions",
      description:
        "New builds, extensions and structural works delivered on time and on budget. Quality from foundation to roof.",
      icon: "Building2",
      image: "/images/service-construction.jpg",
      features:
        "New builds,Extensions,Structural works,Foundations,Renovations",
      featured: true,
      order: 6,
    },
    {
      slug: "renovation",
      name: "Renovation",
      tagline: "Modern & Affordable",
      description:
        "Modern, affordable renovations that transform any space. Interior and exterior upgrades tailored to your budget.",
      icon: "Home",
      image: "/images/service-renovation.jpg",
      features:
        "Interior upgrades,Exterior upgrades,Budget-friendly,Modern finishes,Full transformation",
      featured: false,
      order: 7,
    },
    {
      slug: "roofing",
      name: "Roofing",
      tagline: "Strong & Long Lasting",
      description:
        "Strong, long-lasting roofing installation and repairs. Weather-tight systems that protect what matters most.",
      icon: "Triangle",
      image: "/images/service-roofing.jpg",
      features:
        "Roof installation,Repairs,Guttering,Waterproofing,Long-lasting materials",
      featured: false,
      order: 8,
    },
  ];

  for (const s of services) {
    await db.service.create({ data: s });
  }

  // ---- Trust Badges ----
  const badges = [
    {
      title: "Quality Workmanship",
      description: "Every project finished to the highest standard.",
      icon: "Award",
      order: 1,
    },
    {
      title: "On Time Delivery",
      description: "We respect your schedule and deliver when promised.",
      icon: "Clock",
      order: 2,
    },
    {
      title: "Customer Satisfaction",
      description: "Your happiness with our work is our top priority.",
      icon: "HeartHandshake",
      order: 3,
    },
    {
      title: "Competitive Prices",
      description: "Premium service at honest, affordable rates.",
      icon: "BadgePercent",
      order: 4,
    },
  ];

  for (const b of badges) {
    await db.trustBadge.create({ data: b });
  }

  console.log("Seed complete:", services.length, "services,", badges.length, "badges");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
