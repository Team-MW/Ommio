import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Anciennes adresses du site WordPress
    return [
      { source: "/nos-offres-locations", destination: "/location", permanent: true },
      { source: "/nos-offres-ventes", destination: "/vente", permanent: true },
      { source: "/mention-legales", destination: "/mentions-legales", permanent: true },
      { source: "/condition-dutilisation-generale", destination: "/conditions-generales", permanent: true },
      { source: "/annonces/toulouse-quartier-minimes-t3-meuble-de-67-m%c2%b2-avec-balcon-et-parking", destination: "/annonces/t3-meuble-minimes", permanent: true },
      { source: "/annonces/appartement-avec-jardin-villeneuve-tolosane", destination: "/annonces/appartement-jardin-villeneuve-tolosane", permanent: true },
      { source: "/annonces/local-st-orens", destination: "/annonces/local-saint-orens", permanent: true },
      { source: "/annonces/maison-st-agne", destination: "/annonces/maison-saint-agne", permanent: true },
      { source: "/annonces/maison-muret-110m2", destination: "/annonces/maison-muret", permanent: true },
    ];
  },
};

export default nextConfig;
