"use client";

import { useQuery } from "@tanstack/react-query";

export type Service = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  image: string;
  features: string;
  featured: boolean;
  order: number;
};

export type CompanyInfo = {
  id: string;
  name: string;
  legalName: string;
  tagline: string;
  about: string;
  mission: string;
  vision: string;
  phones: string;
  email: string;
  address: string;
  poBox: string;
  location: string;
  country: string;
  tiktok: string;
  established: string;
};

export type TrustBadge = {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json() as Promise<T>;
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: () =>
      fetchJson<{ success: boolean; services: Service[] }>("/api/services"),
    select: (d) => d.services,
  });
}

export function useCompany() {
  return useQuery({
    queryKey: ["company"],
    queryFn: () =>
      fetchJson<{ success: boolean; company: CompanyInfo }>("/api/company"),
    select: (d) => d.company,
  });
}

export function useBadges() {
  return useQuery({
    queryKey: ["badges"],
    queryFn: () =>
      fetchJson<{ success: boolean; badges: TrustBadge[] }>("/api/badges"),
    select: (d) => d.badges,
  });
}
