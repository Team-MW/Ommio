import Icon from "./Icon";
import { SITE } from "@/lib/site";

/** Bandeau orange à bord en vague, repris de l'ancien site : « Nos réseaux sociaux » */
export default function SocialBand({ fond = "white" }: { fond?: "white" | "paper" }) {
  return (
    <section className={`wave-band wave-on-${fond}`} aria-labelledby="reseaux-titre">
      <svg className="wave-edge" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
        {/* la vague */}
        <path
          className="wave-fill"
          d="M0 62c70-8 150-6 230 12 110 24 250 6 330-18 60-18 110-22 170-8 120 28 250 74 360 78 150 6 300-58 420-70 110-10 250 34 370 30 60-2 120-18 160-40V130H0z"
        />
        {/* traits de pinceau orange, au-dessus de la vague */}
        <g className="wave-strokes-out">
          <path d="M40 52c50-6 95 6 120 14-45-4-80-12-120-14z" />
          <path d="M360 26c20-8 36-10 46-8-18 4-30 8-46 8z" />
          <path d="M372 44c40-16 70-18 88-16-34 4-58 12-88 16z" />
          <path d="M476 20c20 2 34 8 40 12-16-4-28-6-40-12z" />
          <path d="M752 92c60 2 130-22 190-40-70 30-120 44-190 40z" />
          <path d="M956 54c20-12 40-20 56-22-22 8-36 16-56 22z" />
          <path d="M1048 20c70 0 130 22 180 30-70-4-120-24-180-30z" />
          <path d="M1280 44c20 6 36 6 46 4-18 0-30-2-46-4z" />
          <path d="M1384 52c22-6 40-14 56-24v6c-18 10-36 16-56 18z" />
        </g>
        {/* reflets clairs, dans la vague */}
        <g className="wave-strokes-in">
          <path d="M80 70c26 2 44 8 58 14-20-6-36-10-58-14z" />
          <path d="M214 92c30-6 60 6 90-10-26 14-56 6-90 10z" />
          <path d="M384 66c12-6 24-8 32-6-12 2-20 4-32 6z" />
          <path d="M666 112c44 8 84 16 120 12-44 2-80-4-120-12z" />
          <path d="M960 80c20-10 42-18 62-20-24 8-40 14-62 20z" />
          <path d="M1040 68c10-4 20-4 26-2-10 0-16 0-26 2z" />
          <path d="M1250 84c40 8 86 14 120 10-40 2-80-2-120-10z" />
        </g>
      </svg>
      <div className="wrap wave-content">
        <h2 id="reseaux-titre">Nos réseaux sociaux</h2>
        <div className="wave-socials">
          <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="OMMIO sur Facebook">
            <Icon name="facebook" />
          </a>
          <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="OMMIO sur Instagram">
            <Icon name="instagram" />
          </a>
        </div>
      </div>
    </section>
  );
}
