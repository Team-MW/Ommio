"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Fait apparaître en douceur les blocs « .reveal » la première fois qu'ils
   entrent à l'écran. Sans JavaScript, tout reste simplement visible. */
export default function Reveal() {
  const pathname = usePathname();

  useIsoLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const vus = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        let rang = 0;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const delai = Math.min(rang++, 5) * 70;
          el.style.setProperty("--reveal-delay", `${delai}ms`);
          el.classList.add("is-in");
          // une fois apparu, le bloc retrouve ses propres transitions (survol…)
          window.setTimeout(() => el.classList.add("is-done"), delai + 800);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const suivre = () => {
      document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
        if (vus.has(el)) return;
        vus.add(el);
        // déjà à l'écran au chargement : visible tout de suite, sans effet
        const r = el.getBoundingClientRect();
        if (!root.classList.contains("reveal-on") && r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in", "is-done");
        else io.observe(el);
      });
    };

    suivre();
    root.classList.add("reveal-on");
    const mo = new MutationObserver(suivre);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
