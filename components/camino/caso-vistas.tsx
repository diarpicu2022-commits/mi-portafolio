"use client";

import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, useState } from "react";

import type { ProjectImage } from "@/data/projects";

type Textos = { ampliar: string; cerrar: string; anterior: string; proxima: string };

/** Tira de capturas que se desliza. Al tocar una se abre en grande, con flechas y teclado. */
export function CasoVistas({ titulo, fotos, t }: { titulo: string; fotos: ProjectImage[]; t: Textos }) {
  const visor = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const mover = (d: number) => setI((n) => (n + d + fotos.length) % fotos.length);
  const foto = fotos[i];
  return (
    <section className="cm-caso-vistas" aria-labelledby="vistas">
      <h2 id="vistas">{titulo}</h2>
      <ul>
        {fotos.map((f, n) => (
          <li key={f.src} style={{ aspectRatio: `${f.width} / ${f.height}`, maxWidth: f.width }}>
            <button
              type="button"
              aria-label={`${t.ampliar}: ${f.alt}`}
              onClick={() => {
                setI(n);
                visor.current?.showModal();
              }}
            >
              <Image src={f.src} alt="" width={f.width} height={f.height} sizes="(max-width: 767px) 86vw, 860px" quality={90} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={visor}
        className="cm-visor"
        aria-label={titulo}
        onClick={(e) => e.target === e.currentTarget && visor.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") mover(1);
          if (e.key === "ArrowLeft") mover(-1);
        }}
      >
        <Image key={foto.src} src={foto.src} alt={foto.alt} width={foto.width} height={foto.height} sizes="96vw" quality={90} />
        <div>
          {fotos.length > 1 && (
            <>
              <button type="button" aria-label={t.anterior} onClick={() => mover(-1)}><ArrowLeft size={24} weight="bold" aria-hidden="true" /></button>
              <button type="button" aria-label={t.proxima} onClick={() => mover(1)}><ArrowRight size={24} weight="bold" aria-hidden="true" /></button>
            </>
          )}
          <button type="button" aria-label={t.cerrar} onClick={() => visor.current?.close()}><X size={24} weight="bold" aria-hidden="true" /></button>
        </div>
      </dialog>
    </section>
  );
}
