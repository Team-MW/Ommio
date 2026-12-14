import Link from "next/link";
import Icon from "./Icon";
import PageHero from "./PageHero";
import { SITE } from "@/lib/site";

type Props = { titre: string; texte: string; html: string; autre: { href: string; label: string } };

/** Découpe le HTML en une introduction puis une section par <h2> */
function decouper(html: string) {
  const [intro, ...parts] = html.split(/<h2>/);
  const sections = parts.map((part, i) => {
    const [titre, contenu = ""] = part.split("</h2>");
    const m = titre.match(/^Article\s+(\d+)\s*[–:-]\s*(.*)$/i);
    return { id: `article-${i + 1}`, numero: m ? m[1] : String(i + 1), titre: (m ? m[2] : titre).trim(), html: contenu.trim() };
  });
  return { intro: intro.trim(), sections };
}

export default function LegalPage({ titre, texte, html, autre }: Props) {
  const { intro, sections } = decouper(html);
  return (
    <>
      <PageHero titre={titre} texte={texte} />
      <section className="legal">
        <div className="wrap legal-layout">
          <aside className="legal-nav" aria-label="Sommaire">
            <p className="legal-nav-title">Sommaire</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span>{s.numero.padStart(2, "0")}</span>
                    {s.titre}
                  </a>
                </li>
              ))}
            </ol>
            <Link className="link-arrow" href={autre.href}>
              {autre.label} <Icon name="arrow" />
            </Link>
          </aside>

          <div className="legal-content">
            <span className="updated">En vigueur au 29/10/2021</span>
            <div className="prose legal-intro" dangerouslySetInnerHTML={{ __html: intro }} />

            {sections.map((s) => (
              <article key={s.id} id={s.id} className="legal-card">
                <header>
                  <span className="legal-num">{s.numero.padStart(2, "0")}</span>
                  <h2>{s.titre}</h2>
                </header>
                <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
              </article>
            ))}

            <div className="legal-help">
              <div>
                <h2>Une question sur ces informations ?</h2>
                <p>Notre équipe vous répond par téléphone ou par e-mail.</p>
              </div>
              <div className="head-actions">
                <a className="btn btn-dark" href={SITE.telephoneLien}>
                  <Icon name="phone" />
                  {SITE.telephone}
                </a>
                <a className="btn btn-ghost" href={`mailto:${SITE.email}`}>
                  <Icon name="mail" />
                  Nous écrire
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
