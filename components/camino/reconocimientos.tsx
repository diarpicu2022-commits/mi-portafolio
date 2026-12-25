"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";

import { Caminante, Estampa } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

/** El sol sale detrás de la placa, que tiene forma de montaña. Cada reconocimiento entra con el scroll y se queda. */
export function Reconocimientos({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);
  const t = textosCamino[locale].reconocimientos;

  // Con ratón, la placa se inclina hacia el puntero y el brillo del acrílico la recorre.
  useEffect(() => {
    const el = raiz.current;
    if (!el || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const mover = (e: PointerEvent) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    el.addEventListener("pointermove", mover);
    return () => el.removeEventListener("pointermove", mover);
  }, []);

  return (
    <section ref={raiz} id="reconocimientos" className="cm-mirador" aria-labelledby="cm-mirador-titulo">
      <div className="cm-cumbre">
        <i className="cm-sierra cm-sierra-lejos" aria-hidden="true" />
        <div className="cm-sol-alto" aria-hidden="true">
          <svg viewBox="0 0 400 400">
            <defs>
              <path id="cm-aro" d="M200 200m-172 0a172 172 0 1 1 344 0a172 172 0 1 1 -344 0" />
            </defs>
            <text>
              <textPath href="#cm-aro" textLength="1070" lengthAdjust="spacing">{t.aro}</textPath>
            </text>
          </svg>
        </div>
        <i className="cm-sierra cm-sierra-cerca" aria-hidden="true" />
        <div className="cm-mencion">
          <Image src="/camino/mencion.webp" alt={t.altMencion} width={1608} height={1411} sizes="(max-width: 767px) 56vw, 32vw" quality={90} />
        </div>
        <i className="cm-loma" aria-hidden="true" />
        <div className="cm-galardon">
          <div className="cm-galardon-giro">
            <Image src="/camino/placa.webp" alt={t.altPlaca} width={1500} height={1971} sizes="(max-width: 767px) 62vw, 34vw" quality={90} />
            <span className="cm-brillo" aria-hidden="true"><i /></span>
          </div>
        </div>
        <div className="cm-sube-loma" aria-hidden="true">
          <div className="cm-va"><Caminante sizes="(max-width: 767px) 90px, 160px" /></div>
          <div className="cm-esta"><Estampa n="trofeo" sizes="(max-width: 767px) 70px, 110px" /></div>
        </div>
        <div className="cm-honores">
          <h2 id="cm-mirador-titulo">
            {t.titulo.map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h2>
          <div className="cm-honores-lista">
            {t.lista.map(([nombre, texto], i) => (
              <article key={nombre} style={{ "--v": `var(--h${i})`, "--f": i < 2 ? `var(--h${i + 1})` : 0 } as CSSProperties}>
                <h3>{nombre}</h3>
                <p>{texto}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
