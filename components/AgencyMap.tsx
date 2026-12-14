"use client";

import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef } from "react";

type Props = { lat: number; lng: number; titre: string };

/** Petite carte OpenStreetMap centrée sur l'agence, chargée quand elle approche de l'écran */
export default function AgencyMap({ lat, lng, titre }: Props) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const noeud = el.current;
    if (!noeud) return;
    let map: LeafletMap | null = null;
    let annule = false;
    let ro: ResizeObserver | null = null;

    const creer = async () => {
      const L = (await import("leaflet")).default;
      if (annule || map) return;
      map = L.map(noeud, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([lat, lng], 15);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      L.marker([lat, lng], {
        title: titre,
        icon: L.divIcon({ className: "map-pin-wrap", html: '<span class="agency-pin"></span>', iconSize: [0, 0] }),
      }).addTo(map);
      map.on("click", () => map?.scrollWheelZoom.enable());
      map.on("mouseout", () => map?.scrollWheelZoom.disable());
      // la carte recalcule sa taille si son cadre change (rotation, redimensionnement)
      ro = new ResizeObserver(() => map?.invalidateSize());
      ro.observe(noeud);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void creer();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(noeud);

    return () => {
      annule = true;
      io.disconnect();
      ro?.disconnect();
      map?.remove();
    };
  }, [lat, lng, titre]);

  return <div ref={el} className="agency-map" role="img" aria-label={titre} />;
}
