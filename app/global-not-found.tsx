import type { Metadata } from "next";

import Image from "next/image";

import { RootShell } from "@/app/root-shell";
import { Cabecera } from "@/components/camino/cabecera";
import { clasesFuentesCamino } from "@/components/camino/fuentes";
import { DeEspaldas } from "@/components/camino/personaje";
import { Vida } from "@/components/camino/vida";
import { NAME, homePath } from "@/data/portfolio";
import "./camino.css";
import "./camino-vivo.css";
import "./caso.css";
import "./paginas.css";

export const metadata: Metadata = {
  title: `404 · ${NAME}`,
  robots: { index: false, follow: false },
};

/** 404 en los dos idiomas. Diego mira el valle desde el final del camino y hay dos salidas. */
export default function GlobalNotFound() {
  return (
    <RootShell lang="es">
      <div className={`camino cm-perdido ${clasesFuentesCamino}`}>
        <Cabecera locale="es" otra={homePath.en} />
        <main id="contenido" tabIndex={-1}>
          <p className="cm-perdido-cifra" aria-hidden="true">404</p>
          <div className="cm-perdido-textos">
            <h1>Esta página no existe.</h1>
            <p lang="en">This page does not exist.</p>
            <div>
              <a className="cm-boton cm-boton-lleno" href={homePath.es}>Volver al inicio</a>
              <a className="cm-boton" href={homePath.en} lang="en" hrefLang="en">Back to home</a>
            </div>
          </div>
          <div className="cm-perdido-valle" aria-hidden="true">
            <Image data-hora="dia" src="/camino/tierra-dia.webp" alt="" fill sizes="(max-width: 767px) 220vw, 100vw" />
            <Image data-hora="noche" src="/camino/tierra-noche.webp" alt="" fill sizes="(max-width: 767px) 220vw, 100vw" />
          </div>
          <div className="cm-perdido-diego"><DeEspaldas sizes="(max-width: 767px) 90px, 170px" /></div>
        </main>
        <Vida />
      </div>
    </RootShell>
  );
}
