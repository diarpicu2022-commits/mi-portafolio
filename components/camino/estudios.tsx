"use client";

import { Desktop } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";

import { Caminante, Estampa } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

// La portada del tomo de sistemas va sin foto porque no hay una propia de esos estudios.
const portadas = ["/camino/tomo-cafe.webp", null, "/camino/tomo-electronica.webp", "/projects/campuswatch-esferas.webp"];

/** Los estudios son cuatro tomos de una repisa. Al bajar, cada uno gira del lomo a la portada y Diego camina por encima. */
export function Estudios({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);
  const e = textosCamino[locale].estudios;
  const abrir = (i: number) => {
    const el = raiz.current;
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (i / 3) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={raiz} id="estudios" className="cm-estudios" aria-labelledby="cm-estudios-titulo">
      <div className="cm-repisa">
        <i className="cm-astro" aria-hidden="true" />
        <div className="cm-e-cabeza">
          <h2 id="cm-estudios-titulo">
            {e.titulo.map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h2>
          <p>{e.intro}</p>
        </div>
        <div className="cm-tomos">
          {e.tomos.map((t, i) => (
            <button key={t.lomo} type="button" className={`cm-tomo cm-tomo-${i}`} aria-label={`${t.titulo}, ${t.ano}`} data-largo={t.lomo.length > 4 || undefined} onClick={() => abrir(i)}>
              <span className="cm-lomo" aria-hidden="true">
                <b>{t.lomo}</b>
                <em>{t.ano}</em>
              </span>
              <span className="cm-tapa" aria-hidden="true">
                <b>{t.lomo}</b>
                <span className="cm-tapa-foto">
                  {portadas[i] ? <Image src={portadas[i]} alt="" fill sizes="(max-width: 767px) 260px, 480px" quality={90} /> : <Desktop weight="fill" />}
                </span>
              </span>
            </button>
          ))}
          <div className="cm-andante" aria-hidden="true">
            <div className="cm-va"><Caminante sizes="(max-width: 767px) 110px, 200px" /></div>
            <div className="cm-esta"><Estampa n="libro" sizes="(max-width: 767px) 60px, 130px" /></div>
          </div>
        </div>
        <div className="cm-fichas">
          {e.tomos.map((t, i) => (
            <article key={t.lomo} style={{ "--a": `var(--a${i})`, "--i": i } as CSSProperties}>
              <p className="cm-ano">{t.ano}</p>
              <div>
                <h3>{t.titulo}</h3>
                <p className="cm-lugar">{t.lugar}</p>
                <p>{t.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
