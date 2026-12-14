"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { className?: string; priority?: boolean; onNavigate?: () => void };

/** Logo cliquable : ramène toujours en haut de la page d'accueil (zone d'en-tête) */
export default function LogoLink({ className, priority = false, onNavigate }: Props) {
  const pathname = usePathname();
  return (
    <Link
      className={className}
      href="/"
      aria-label="OMMIO Immobilier — retour à l’accueil"
      onClick={(e) => {
        onNavigate?.();
        // déjà sur l'accueil : on remonte simplement en haut de page
        if (pathname === "/") {
          e.preventDefault();
          window.history.replaceState(null, "", "/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
    >
      <Image src="/logo-ommio.png" alt="OMMIO Immobilier" width={640} height={203} priority={priority} />
    </Link>
  );
}
