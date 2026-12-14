import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "OMMIO Immobilier — Votre agence immobilière à Cugnaux",
    template: "%s — OMMIO Immobilier",
  },
  description:
    "OMMIO Immobilier, votre agence immobilière proche de ses clients à Cugnaux (31270) : syndic, gestion locative, location, achat et vente.",
  openGraph: { type: "website", siteName: SITE.nom, locale: "fr_FR" },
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
      </body>
    </html>
  );
}
