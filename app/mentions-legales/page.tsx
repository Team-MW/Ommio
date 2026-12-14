import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { MENTIONS_LEGALES } from "@/content/legal";

export const metadata: Metadata = { title: "Mentions légales", description: "Mentions légales du site ommio.fr.", alternates: { canonical: "/mentions-legales" } };

export default function Page() {
  return (
    <LegalPage
      titre="Mentions légales"
      texte="Les informations légales relatives au site ommio.fr : éditeur, hébergeur, accès et données."
      html={MENTIONS_LEGALES}
      autre={{ href: "/conditions-generales", label: "Conditions générales d’utilisation" }}
    />
  );
}
