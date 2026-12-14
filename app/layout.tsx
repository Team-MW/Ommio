import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-manrope",
});

/* Image affichée quand une page du site est partagée (réseaux sociaux, messageries) */
const IMAGE_PARTAGE = "/annonces/maison-saint-agne/01.jpg";

/* Fiche de l'agence pour les moteurs de recherche */
const AGENCE = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE.url}/#agence`,
  name: SITE.nom,
  url: SITE.url,
  logo: `${SITE.url}/logo-ommio.png`,
  image: SITE.url + IMAGE_PARTAGE,
  telephone: "+33650623122",
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.adresse}, ${SITE.complement}`,
    postalCode: "31270",
    addressLocality: "Cugnaux",
    addressCountry: "FR",
  },
  geo: { "@type": "GeoCoordinates", latitude: 43.53206, longitude: 1.3563055 },
  areaServed: ["Toulouse", "Cugnaux", "Villeneuve-Tolosane", "Frouzins", "Seysses"],
  sameAs: [SITE.facebook, SITE.instagram],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "OMMIO Immobilier — Votre agence immobilière à Cugnaux",
    template: "%s — OMMIO Immobilier",
  },
  description:
    "OMMIO Immobilier, votre agence immobilière proche de ses clients à Cugnaux (31270) : syndic, gestion locative, location, achat et vente.",
  openGraph: { type: "website", siteName: SITE.nom, locale: "fr_FR", images: [IMAGE_PARTAGE] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#101113" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={manrope.variable}>
      <body>
        <a className="skip" href="#contenu">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <Reveal />
        <JsonLd data={AGENCE} />
      </body>
    </html>
  );
}
