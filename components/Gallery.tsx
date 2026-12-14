"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export default function Gallery({ photos, titre }: { photos: string[]; titre: string }) {
  const [current, setCurrent] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const shown = photos.slice(0, 5);
  const isOpen = current !== null;

  const open = (i: number, e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    setCurrent(i);
  };
  const close = useCallback(() => {
    setCurrent(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setCurrent((c) => (c === null ? c : (c + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step]);

  return (
    <>
      <div className={`gallery count-${shown.length}`}>
        {shown.map((src, i) => (
          <button key={src} type="button" onClick={(e) => open(i, e)} aria-label={`Agrandir la photo ${i + 1} sur ${photos.length}`}>
            <Image
              src={src}
              alt={`${titre} — photo ${i + 1}`}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(max-width: 760px) 100vw, 600px" : "(max-width: 760px) 50vw, 300px"}
            />
            {i === shown.length - 1 && photos.length > shown.length && <span className="more">+ {photos.length - shown.length} photos</span>}
          </button>
        ))}
      </div>
      <button type="button" className="btn btn-ghost btn-sm gallery-all" onClick={(e) => open(0, e)}>
        <Icon name="grid" />
        Voir les {photos.length} photos
      </button>

      {isOpen && (
        <div
          className="lightbox open"
          role="dialog"
          aria-modal="true"
          aria-label="Photos du bien"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="lb-top">
            <span>
              {current + 1} / {photos.length}
            </span>
            <button ref={closeBtn} type="button" className="lb-btn" aria-label="Fermer" onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          <div
            className="lb-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <button type="button" className="lb-btn lb-prev" aria-label="Photo précédente" onClick={() => step(-1)}>
              <Icon name="left" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photos[current]} alt={`${titre} — photo ${current + 1}`} />
            <button type="button" className="lb-btn lb-next" aria-label="Photo suivante" onClick={() => step(1)}>
              <Icon name="right" />
            </button>
          </div>
          <div className="lb-thumbs">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Photo ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                onClick={() => setCurrent(i)}
                ref={i === current ? (el) => el?.scrollIntoView({ block: "nearest", inline: "center" }) : undefined}
              >
                <Image src={src} alt="" width={168} height={116} />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
