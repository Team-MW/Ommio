import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Image src="/logo-ommio.png" alt="OMMIO Immobilier" width={640} height={203} />
          <p>Votre agence immobilière proche de ses clients, près de chez vous : syndic, gestion locative, location, achat et vente.</p>
          <div className="footer-social">
            <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook">
              <Icon name="facebook" />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <Icon name="instagram" />
            </a>
          </div>
        </div>
        <div>
          <h2>Nos services</h2>
          <ul>
            <li><Link href="/location">Location</Link></li>
            <li><Link href="/vente">Vente</Link></li>
            <li><Link href="/gestion">Gestion locative</Link></li>
            <li><Link href="/syndic">Syndic</Link></li>
          </ul>
        </div>
        <div>
          <h2>Informations</h2>
          <ul>
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/conditions-generales">Conditions générales d’utilisation</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <address>
            <a href={SITE.itineraire} target="_blank" rel="noopener">
              {SITE.adresse}
              <br />
              {SITE.ville}
              <br />({SITE.complement})
            </a>
            <a href={SITE.telephoneLien}>{SITE.telephone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </address>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© OMMIO Immobilier</span>
        <span>
          Propulsé par{" "}
          <a href="https://microdidact.com/" target="_blank" rel="noopener">
            MICRODIDACT
          </a>
        </span>
      </div>
    </footer>
  );
}
