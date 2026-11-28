import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rwatendo Works and Services Ltd | Building a Brighter Tomorrow",
  description:
    "Rwatendo Works and Services Ltd — Quality construction, renovation, tiling, terrazzo, plumbing, electrical, roofing and solar services in Uganda. Reliable, Affordable, Professional. From foundation to finish, we do it all!",
  keywords: [
    "Rwatendo",
    "construction Uganda",
    "tiles installation",
    "terrazzo",
    "plumbing",
    "electrical",
    "roofing",
    "solar panels",
    "renovation",
    "Nsambya",
    "Kampala construction",
  ],
  authors: [{ name: "Rwatendo Works and Services Ltd" }],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Rwatendo Works and Services Ltd",
    description:
      "Building a Brighter Tomorrow. Quality construction, renovation & general services in Uganda.",
    siteName: "Rwatendo Works and Services Ltd",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rwatendo Works and Services Ltd",
    description:
      "Building a Brighter Tomorrow. Quality construction, renovation & general services in Uganda.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
