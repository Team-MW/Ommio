import Link from "next/link";
import type { QuestionReponse } from "@/content/faq";
import JsonLd from "./JsonLd";

type Props = { questions: QuestionReponse[]; titre?: string; texte?: string; blanc?: boolean };

/** Questions fréquentes : accordéon natif (fonctionne sans JavaScript) + données structurées FAQPage */
export default function Faq({ questions, titre = "Questions fréquentes", texte = "Les réponses aux questions que l’on nous pose le plus souvent.", blanc = false }: Props) {
  return (
    <section className={"section faq" + (blanc ? " section-white" : "")}>
      <div className="wrap faq-layout">
        <div className="faq-intro reveal">
          <span className="eyebrow">FAQ</span>
          <h2>{titre}</h2>
          <p>{texte}</p>
          <Link className="btn btn-dark" href="/devis">
            Poser une autre question
          </Link>
        </div>
        <div className="faq-list">
          {questions.map((q) => (
            <details key={q.question} className="faq-item reveal" name="faq">
              <summary>
                <span>{q.question}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p>{q.reponse}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.reponse } })),
        }}
      />
    </section>
  );
}
