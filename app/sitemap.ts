import type { MetadataRoute } from "next";
import { ANNONCES } from "@/lib/annonces";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/location", "/vente", "/gestion", "/syndic", "/devis", "/mentions-legales", "/conditions-generales"];
  return [...pages, ...ANNONCES.map((a) => `/annonces/${a.id}`)].map((p) => ({ url: SITE.url + p }));
}
