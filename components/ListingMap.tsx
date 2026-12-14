"use client";

import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap, Marker } from "leaflet";
import { useEffect, useRef } from "react";
import { type Annonce, euro, lieu } from "@/lib/annonces";

type Props = { annonces: Annonce[]; actif?: string | null };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

function prixCourt(a: Annonce) {
  if (a.transaction === "location") return euro(a.prix);
  return a.prix >= 1000 ? `${Math.round(a.prix / 1000)} k€` : euro(a.prix);
}

/** Carte OpenStreetMap avec une étiquette de prix par bien */
export default function ListingMap({ annonces, actif }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef<Map<string, Marker>>(new Map());

  useEffect(() => {
    let annule = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (annule || !el.current) return;

      if (!map.current) {
        map.current = L.map(el.current, { scrollWheelZoom: false, zoomControl: true }).setView([43.58, 1.43], 11);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map.current);
        // le zoom à la molette ne s'active qu'après un clic, pour ne pas bloquer le défilement de la page
        map.current.on("click", () => map.current?.scrollWheelZoom.enable());
        map.current.on("mouseout", () => map.current?.scrollWheelZoom.disable());
      }
      const m = map.current;

      markers.current.forEach((mk) => mk.remove());
      markers.current.clear();

      const places = annonces.filter((a) => typeof a.lat === "number" && typeof a.lng === "number");
      places.forEach((a) => {
        const icon = L.divIcon({
          className: "map-pin-wrap",
          html: `<span class="map-pin${a.statut ? " is-off" : ""}">${esc(prixCourt(a))}</span>`,
          iconSize: [0, 0],
        });
        const mk = L.marker([a.lat as number, a.lng as number], { icon, title: a.titre, riseOnHover: true }).addTo(m);
        mk.bindPopup(
          `<a class="map-card" href="/annonces/${encodeURIComponent(a.id)}">` +
            `<img src="${esc(a.photos[0])}" alt="" width="240" height="140" loading="lazy">` +
            `<span class="map-card-body"><b>${esc(euro(a.prix))}${a.transaction === "location" ? " / mois" : ""}</b>` +
            `<span>${esc(a.titre)}</span><small>${esc(a.type)} · ${esc(lieu(a))}${a.statut ? " · " + esc(a.statut) : ""}</small></span></a>`,
          { closeButton: false, minWidth: 240, maxWidth: 240, offset: [0, -14] },
        );
        markers.current.set(a.id, mk);
      });

      if (places.length === 1) m.setView([places[0].lat as number, places[0].lng as number], 14);
      else if (places.length > 1) m.fitBounds(L.latLngBounds(places.map((a) => [a.lat as number, a.lng as number])), { padding: [48, 48], maxZoom: 14 });
      setTimeout(() => m.invalidateSize(), 0);
    })();
    return () => {
      annule = true;
    };
  }, [annonces]);

  // met en évidence l'étiquette du bien survolé dans la liste
  useEffect(() => {
    markers.current.forEach((mk, id) => {
      mk.getElement()?.querySelector(".map-pin")?.classList.toggle("is-active", id === actif);
      mk.setZIndexOffset(id === actif ? 1000 : 0);
    });
  }, [actif]);

  useEffect(
    () => () => {
      map.current?.remove();
      map.current = null;
    },
    [],
  );

  return <div ref={el} className="listing-map" role="region" aria-label="Carte des biens" />;
}
