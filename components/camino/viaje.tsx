"use client";

import { ArrowRight } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, type CSSProperties, type FocusEvent } from "react";

import { Foto } from "@/components/camino/foto";
import { Caminante, Sentado } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

const letras = (palabra: string) => (
  <span className="cm-palabra" aria-hidden="true">
    <b>{palabra}</b>
  </span>
);

/** Recorrido horizontal: al bajar, la página avanza de lado del grano a la aplicación, con las fotos reales. */
export function Viaje({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);
  const h = textosCamino[locale].historia;
  const { cafe, tarjeta, gabinete, app } = h;

  // Con teclado, la página viaja hasta el tramo que tiene el foco.
  const alEnfocar = (e: FocusEvent<HTMLElement>) => {
    const tramo = (e.target as HTMLElement).closest<HTMLElement>(".cm-tramo");
    const el = raiz.current;
    if (!tramo || !el || !e.target.matches(":focus-visible") || getComputedStyle(el.firstElementChild!).position !== "sticky") return;
    const pista = tramo.parentElement!;
    const recorrido = pista.scrollWidth - window.innerWidth;
    const x = Math.min(Math.max(tramo.offsetLeft + tramo.offsetWidth / 2 - window.innerWidth / 2, 0), recorrido);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (x / recorrido) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={raiz} id="secador" className="cm-viaje" aria-labelledby="cm-viaje-titulo" onFocusCapture={alEnfocar}>
      <div className="cm-ventana">
        <div className="cm-pista">
          <div className="cm-tramo cm-t-inicio">
            <div className="cm-t-cabeza">
              <h2 id="cm-viaje-titulo">
                {h.titulo.map((l, i) => (
                  <span key={l} style={{ "--w": h.anchos[i] } as CSSProperties}>
                    {l}{" "}
                  </span>
                ))}
              </h2>
              <p>{h.intro}</p>
            </div>
            <p className="cm-sello" lang="ja" aria-hidden="true">
              ディエゴ・ピンタ
            </p>
            <div className="cm-camina" aria-hidden="true">
              <Caminante sizes="(max-width: 767px) 200px, 320px" />
            </div>
          </div>

          <article className="cm-tramo cm-t-cafe">
            {letras(cafe.palabra)}
            <Foto src="/camino/foto-cafe.webp" alt={cafe.alt} ancho={1600} alto={1200} sizes="(max-width: 767px) 160vw, 90vw" acercar={h.acercar} alejar={h.alejar} />
            <div className="cm-cartela">
              <div className="cm-en-cartela">
                <Caminante sizes="(max-width: 767px) 80px, 130px" />
              </div>
              <h3>{cafe.titulo}</h3>
              <p>{cafe.texto}</p>
            </div>
          </article>

          <article className="cm-tramo cm-t-tarjeta">
            {letras(tarjeta.palabra)}
            <div className="cm-giro">
              <div className="cm-placa">
                <Image src="/camino/tarjeta.webp" alt={tarjeta.alt} width={1712} height={2406} sizes="(max-width: 767px) 90vw, 60vw" quality={90} />
              </div>
            </div>
            <div className="cm-cuelga">
              <Caminante sizes="(max-width: 767px) 80px, 140px" />
            </div>
            <div className="cm-t-texto">
              <h3>{tarjeta.titulo}</h3>
              <p>{tarjeta.texto}</p>
              <dl className="cm-datos">
                {tarjeta.datos.map(([n, t]) => (
                  <div key={t}>
                    <dt>{t}</dt>
                    <dd>{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          <article className="cm-tramo cm-t-gabinete">
            {letras(gabinete.palabra)}
            <Foto src="/camino/foto-gabinete.webp" alt={gabinete.alt} ancho={1800} alto={2940} sizes="(max-width: 767px) 110vw, 60vw" acercar={h.acercar} alejar={h.alejar} />
            <div className="cm-cartela">
              <div className="cm-senala">
                <Caminante sizes="(max-width: 767px) 90px, 220px" />
              </div>
              <h3>{gabinete.titulo}</h3>
              <p>{gabinete.texto}</p>
            </div>
          </article>

          <article className="cm-tramo cm-t-app">
            {letras(app.palabra)}
            <div className="cm-giro">
              <Image className="cm-telefono" src="/camino/app-siscan.webp" alt={app.alt} width={1080} height={2400} sizes="(max-width: 767px) 60vw, 30vw" quality={90} />
            </div>
            <div className="cm-sentado">
              <Sentado sizes="(max-width: 767px) 50vw, 380px" />
            </div>
            <div className="cm-t-texto">
              <h3>{app.titulo}</h3>
              <p>{app.texto}</p>
              <a className="cm-boton cm-boton-lleno" href={locale === "es" ? "/proyectos/siscan" : "/en/projects/siscan"}>
                {h.verProyecto}
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
