"use client";

import { useEffect } from "react";

/* Fait apparaître en douceur les blocs « .reveal » la première fois qu'ils
   entrent à l'écran. L'effet passe par l'API d'animation du navigateur : le
   HTML n'est pas modifié, et sans JavaScript tout reste simplement visible. */
export default function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const suivis = new WeakSet<Element>();
    let premierPassage = true;

    const io = new IntersectionObserver((entries) => {
      let rang = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        // ce qui est déjà à l'écran à l'arrivée sur la page reste affiché tel quel
        if (premierPassage) return;
        e.target.animate(
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 700, delay: Math.min(rang++, 5) * 70, easing: "cubic-bezier(.2, .7, .2, 1)", fill: "backwards" },
        );
      });
      premierPassage = false;
    });

    const suivre = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (suivis.has(el)) return;
        suivis.add(el);
        io.observe(el);
      });
    };

    suivre();
    const mo = new MutationObserver(suivre);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
