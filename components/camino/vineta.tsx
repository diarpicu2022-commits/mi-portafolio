"use client";

import { Camera, PencilSimple } from "@phosphor-icons/react";
import Image from "next/image";
import { useState } from "react";

export type DatosVineta = { id: string; titulo: string; texto: string; ancho: number; alto: number; alt: string; onomatopeya?: string };

/** Una viñeta. Al pulsarla, un corte inclinado cambia el dibujo por la foto de la que salió. */
export function Vineta({ v, verFoto, verDibujo, children }: { v: DatosVineta; verFoto: string; verDibujo: string; children?: React.ReactNode }) {
  const [real, setReal] = useState(false);
  // Esta viñeta se queda en dibujo hasta que se apruebe publicar su foto.
  const conFoto = v.id !== "gabinete";
  const tam = "(max-width: 767px) 100vw, 62vw";
  return (
    <li className={`cm-v cm-v-${v.id}`} data-real={real}>
      <button type="button" className="cm-v-marco" aria-pressed={conFoto ? real : undefined} disabled={!conFoto} aria-label={conFoto ? `${v.titulo} ${real ? verDibujo : verFoto}` : v.titulo} onClick={() => setReal(!real)}>
        <span className="cm-v-lienzo">
          <Image className="cm-v-img" src={`/camino/vineta-${v.id}-dibujo.webp`} alt={v.alt} width={v.ancho} height={v.alto} sizes={tam} quality={75} />
          {conFoto ? <span className="cm-v-corte" aria-hidden="true">
            <span className="cm-v-contra">
              <Image className="cm-v-img" src={`/camino/vineta-${v.id}-foto.webp`} alt="" width={v.ancho} height={v.alto} sizes={tam} quality={75} />
            </span>
          </span> : null}
          {v.onomatopeya ? <span className="cm-v-sonido" aria-hidden="true" lang="ja">{v.onomatopeya}</span> : null}
        </span>
      </button>
      {children}
      <div className="cm-v-texto">
        <h3>{v.titulo}</h3>
        <p>{v.texto}</p>
      </div>
      {conFoto ? <span className="cm-v-chapa" aria-hidden="true">
        <Camera size={22} weight="fill" />
        <PencilSimple size={22} weight="fill" />
      </span> : null}
    </li>
  );
}
