import { SEO_LOCATION_PAGES, type SeoLocationPage } from "@/data/seoLocations";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type LocalSeoRow = Database["public"]["Tables"]["local_seo_pages"]["Row"];

export type DynamicSeoLocationPage = SeoLocationPage & {
  content?: string;
  status?: "published" | "pending" | "rejected";
};

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const findExistingLocalSeoPage = (city: string, neighborhood: string) =>
  SEO_LOCATION_PAGES.find(
    (page) =>
      page.neighborhood &&
      normalizeText(page.city) === normalizeText(city) &&
      normalizeText(page.neighborhood) === normalizeText(neighborhood),
  );

const rowToSeoPage = (row: LocalSeoRow): DynamicSeoLocationPage => ({
  slug: row.slug,
  kind: "neighborhood",
  city: /vespasiano/i.test(row.city) ? "Vespasiano" : "São José da Lapa",
  neighborhood: row.neighborhood,
  title: row.h1 || `Higienização de Sofá em ${row.neighborhood}, ${row.city}`,
  metaTitle: row.meta_title || `Higienização de Sofá ${row.neighborhood} | ${row.city}`,
  metaDescription:
    row.meta_description ||
    `Limpeza de sofá em ${row.neighborhood}, ${row.city}, com atendimento local, higienização profunda e orçamento pelo WhatsApp.`,
  mapQuery: `${row.neighborhood} ${row.city} MG higienização de sofá`,
  relatedNeighborhoods: [row.neighborhood, "Centro", "Nova Granja", "Morro Alto", "Santa Clara"].filter(Boolean),
  content: row.content || undefined,
  status: row.status,
});

export const getPublishedLocalSeoPage = async (slug?: string) => {
  if (!slug) return null;
  const { data, error } = await supabase.from("local_seo_pages").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  if (error || !data) return null;
  return rowToSeoPage(data);
};

export const requestLocalSeoPageFromLocation = async (city: string, neighborhood: string, source = "booking_flow") => {
  if (!city.trim() || !neighborhood.trim()) return null;

  const existingPage = findExistingLocalSeoPage(city, neighborhood);
  if (existingPage) {
    return { slug: existingPage.slug, status: "published" as const, already_exists: true };
  }

  const { data, error } = await supabase.rpc("request_local_seo_page", {
    _city: city,
    _neighborhood: neighborhood,
    _source: source,
  });

  if (error) return null;
  return data?.[0] || null;
};