import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONDITIONS_GENERALES } from "@/content/legal";

export const metadata: Metadata = {
  title: "Conditions générales d’utilisation",
  description: "Conditions générales d’utilisation du site ommio.fr.",
  alternates: { canonical: "/conditions-generales" },
};

export default function Page() {
  return (
    <LegalPage
      titre="Conditions générales d’utilisation"
      texte="Les règles d’accès et d’utilisation du site ommio.fr et de ses services."
      html={CONDITIONS_GENERALES}
      autre={{ href: "/mentions-legales", label: "Mentions légales" }}
    />
  );
}
