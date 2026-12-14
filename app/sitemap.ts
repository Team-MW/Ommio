import type { MetadataRoute } from "next";
import { ANNONCES } from "@/lib/annonces";
import { SITE } from "@/lib/site";

/* Plan du site pour les moteurs de recherche : https://ommio.fr/sitemap.xml */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/location`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/vente`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/gestion`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/syndic`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/devis`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/conditions-generales`, changeFrequency: "yearly", priority: 0.2 },
  ];
  const annonces: MetadataRoute.Sitemap = ANNONCES.map((a) => ({
    url: `${SITE.url}/annonces/${a.id}`,
    changeFrequency: "weekly",
    priority: a.statut ? 0.4 : 0.7,
    images: a.photos.slice(0, 5).map((p) => SITE.url + p),
  }));
  return [...pages, ...annonces];
}
