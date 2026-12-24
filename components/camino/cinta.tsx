"use client";

import { Pause, Play } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

/** Video corto sin sonido. Corre solo cuando se ve, se puede pausar y con movimiento reducido espera a que lo pidan. */
export function Cinta({ src, alt, ancho, alto, reproducir, pausar, activa }: { src: string; alt: string; ancho: number; alto: number; reproducir: string; pausar: string; activa: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [corre, setCorre] = useState(false);
  const [elegida, setElegida] = useState<boolean | null>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (activa && (elegida ?? !quieto)) v.play().catch(() => {});
    else v.pause();
  }, [activa, elegida]);

  return (
    <button type="button" className="cm-cinta" aria-label={`${corre ? pausar : reproducir}. ${alt}`} onClick={() => setElegida(!corre)}>
      <video ref={video} src={src} poster={src.replace(".mp4", ".webp")} width={ancho} height={alto} muted loop playsInline preload="none" onPlay={() => setCorre(true)} onPause={() => setCorre(false)} />
      <span className="cm-lupa" aria-hidden="true">
        {corre ? <Pause size={22} weight="fill" /> : <Play size={22} weight="fill" />}
      </span>
    </button>
  );
}
