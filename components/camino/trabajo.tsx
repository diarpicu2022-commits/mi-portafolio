"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { Cinta } from "@/components/camino/cinta";
import { Caminante, Estampa } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

const paradas = [0.06, 0.49, 0.96];

/** El recorrido profesional es una página de tres viñetas inclinadas. Se abren al bajar o al tocar su año. */
export function Trabajo({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);
  const cruce = useRef<HTMLDivElement>(null);
  useAvance(cruce, ["start end", "end start"]);
  const [activa, setActiva] = useState(-1);
  const t = textosCamino[locale].trabajo;
  const [tv, pn, gob] = t.sitios;

  // Tres marcas repartidas por la sección dicen qué viñeta está abierta. Solo la abierta reproduce su video.
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => setActiva((a) => (e.isIntersecting ? Number((e.target as HTMLElement).dataset.i) : a === Number((e.target as HTMLElement).dataset.i) ? -1 : a))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    el.querySelectorAll(".cm-marca-v").forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);

  const abrir = (i: number) => {
    const el = raiz.current;
    if (!el) return;
    if (getComputedStyle(el.querySelector(".cm-pagina")!).position !== "sticky") return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + paradas[i] * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const obras: ReactNode[] = [
    <div key="tv" className="cm-tele">
      <Cinta src="/camino/chaski.mp4" alt={tv.alt} ancho={1280} alto={720} reproducir={t.reproducir} pausar={t.pausar} activa={activa === 0} />
    </div>,
    <div key="pn" className="cm-noticias">
      <Image className="cm-plantilla-h" src="/camino/plantilla-horizontal.webp" alt={pn.altFoto} width={1600} height={900} sizes="(max-width: 767px) 70vw, 34vw" quality={90} />
      <Image className="cm-plantilla-c" src="/camino/plantilla-cuadrada.webp" alt={pn.altFoto2} width={1080} height={1080} sizes="(max-width: 767px) 44vw, 22vw" quality={90} />
      <Cinta src="/camino/fondo.mp4" alt={pn.alt} ancho={720} alto={1280} reproducir={t.reproducir} pausar={t.pausar} activa={activa === 1} />
    </div>,
    <div key="gob" className="cm-caja">
      <div className="cm-caja-giro" role="img" aria-label={gob.alt}>
        <Image src="/camino/npk-giro.webp" alt="" width={3120} height={2080} sizes="(max-width: 767px) 300vw, 190vw" quality={85} />
      </div>
      <Image className="cm-caja-foto" src="/camino/npk-real.webp" alt={gob.altFoto} width={760} height={900} sizes="(max-width: 767px) 34vw, 300px" quality={90} />
    </div>,
  ];

  return (
    <>
      <div className="cm-t-titulo" id="trabajo">
        <h2>
          {t.titulo.map((l) => (
            <span key={l}>{l} </span>
          ))}
        </h2>
        <div ref={cruce} className="cm-cruza" aria-hidden="true">
          <div>
            <Caminante sizes="(max-width: 767px) 110px, 140px" />
          </div>
        </div>
      </div>
      <section ref={raiz} data-seccion="trabajo" className="cm-trabajo" aria-label={t.titulo.join(" ")}>
        {[0, 1, 2].map((i) => (
          <i key={i} className="cm-marca-v" data-i={i} aria-hidden="true" />
        ))}
        <div className="cm-pagina">
          {t.sitios.map((s, i) => (
            <article key={s.ano} className={`cm-panel cm-panel-${i}`} data-abierto={activa === i} style={{ "--i": i } as CSSProperties} onFocusCapture={(e) => (e.target as HTMLElement).matches(":focus-visible") && abrir(i)}>
              <button type="button" className="cm-indice" aria-label={`${t.ver} ${s.titulo}`} onClick={() => abrir(i)}>
                <b>{s.ano}</b>
                <span>{s.corto}</span>
              </button>
              <div className="cm-panel-dentro">
                <div className="cm-panel-texto">
                  <h3>{s.titulo}</h3>
                  <p className="cm-lugar">{s.lugar}</p>
                  <p className="cm-fechas">{s.fechas}</p>
                  <p>{s.texto}</p>
                  {i === 1 && (
                    <a className="cm-creditos" href="/camino/creditos-fondo.txt">
                      {t.creditos}
                    </a>
                  )}
                </div>
                {obras[i]}
              </div>
            </article>
          ))}
          <div className="cm-andante cm-andante-p" aria-hidden="true">
            <div className="cm-va"><Caminante sizes="200px" /></div>
            <div className="cm-esta"><Estampa n="trabaja" sizes="150px" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
