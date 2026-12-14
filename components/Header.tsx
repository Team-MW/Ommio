"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { NAV, SITE } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={"site-header" + (open ? " nav-open" : "")}>
      <div className="wrap header-inner">
        <Link className="brand" href="/" aria-label="OMMIO Immobilier — accueil" onClick={() => setOpen(false)}>
          <Image src="/logo-ommio.png" alt="OMMIO Immobilier" width={640} height={203} priority />
        </Link>
        <nav className="nav" id="menu" aria-label="Navigation principale">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contact" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="header-cta">
          <a className="btn btn-primary btn-sm" href={SITE.telephoneLien} aria-label={`Appeler le ${SITE.telephone}`}>
            <Icon name="phone" />
            <span>{SITE.telephone}</span>
          </a>
        </div>
        <button
          className="nav-toggle"
          type="button"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name="menu" className="icon i-menu" />
          <Icon name="close" className="icon i-close" />
        </button>
      </div>
    </header>
  );
}
