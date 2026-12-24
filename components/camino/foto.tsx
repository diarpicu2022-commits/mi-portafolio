"use client";

import { MagnifyingGlassMinus, MagnifyingGlassPlus } from "@phosphor-icons/react";
import Image from "next/image";
import { useState, type MouseEvent } from "react";

/** Foto real que se acerca al punto donde se toca. */
export function Foto({ src, alt, ancho, alto, sizes, acercar, alejar }: { src: string; alt: string; ancho: number; alto: number; sizes: string; acercar: string; alejar: string }) {
  const [cerca, setCerca] = useState(false);
  const [origen, setOrigen] = useState("50% 50%");
  const pulsar = (e: MouseEvent<HTMLButtonElement>) => {
    if (!cerca && e.detail > 0) {
      const r = e.currentTarget.getBoundingClientRect();
      setOrigen(`${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}% ${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    }
    setCerca(!cerca);
  };
  return (
    <button type="button" className="cm-foto" data-cerca={cerca} aria-pressed={cerca} aria-label={`${cerca ? alejar : acercar}. ${alt}`} onClick={pulsar}>
      <span className="cm-foto-lente" style={{ transformOrigin: origen }}>
        <Image src={src} alt="" width={ancho} height={alto} sizes={sizes} quality={90} />
      </span>
      <span className="cm-lupa" aria-hidden="true">
        <MagnifyingGlassPlus size={24} weight="bold" />
        <MagnifyingGlassMinus size={24} weight="bold" />
      </span>
    </button>
  );
}
