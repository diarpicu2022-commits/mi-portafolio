"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { Caminante, DeEspaldas, Sentado } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import { questPath, type Locale } from "@/data/portfolio";

// Avance de la sección en el que cada pantalla queda de frente. La vuelta 0 es el título.
const paradas = [0.16, 0.32, 0.48, 0.64, 0.8, 0.96];
const casos = ["notascan", "ecos", null, "campuswatch", null, "setpasto"];
// Productos con página propia ya publicada, por posición.
const paginas: Record<number, string> = { 2: "https://pasto-noticias-senal.vercel.app/senal/" };
const ancha = "(max-width: 767px) 88vw, 58vw";

/** Los productos son pantallas alrededor de una sala. Al bajar, la sala gira y Diego las mira desde adentro. */
export function Productos({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);
  const [activa, setActiva] = useState(0);
  const [cerca, setCerca] = useState(false);
  const t = textosCamino[locale].productos;
  const caso = (id: string) => (locale === "es" ? `/proyectos/${id}` : `/en/projects/${id}`);

  // La sala recorta lo que queda a los lados, así que la carga diferida del navegador no vería esas imágenes.
  // Se piden todas cuando la sección está a una pantalla y media.
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const llega = new IntersectionObserver(([e]) => e.isIntersecting && (setCerca(true), llega.disconnect()), { rootMargin: "150% 0px" });
    llega.observe(el);
    const marcas = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActiva(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-50% 0px -50% 0px" });
    el.querySelectorAll(".cm-marca-v").forEach((m) => marcas.observe(m));
    return () => {
      llega.disconnect();
      marcas.disconnect();
    };
  }, []);

  const girar = (i: number) => {
    const el = raiz.current;
    if (!el || getComputedStyle(el.querySelector(".cm-sala")!).position !== "sticky") return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + paradas[i] * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  const foto = (src: string, w: number, h: number, sizes: string, clase?: string) => (
    <Image className={clase} src={`/camino/${src}.webp`} alt="" width={w} height={h} sizes={sizes} quality={90} loading={cerca ? "eager" : "lazy"} />
  );
  // Las aplicaciones que tienen tema claro y oscuro cambian junto con la página.
  const diaNoche = (src: string, w: number, h: number, sizes: string) => (
    <>
      {foto(`${src}-dia`, w, h, sizes)}
      {foto(`${src}-noche`, w, h, sizes, "cm-noche")}
    </>
  );
  const pantallas: ReactNode[] = [
    <span key="n" className="cm-monitor">{diaNoche(`nota-${locale}`, 2880, 1800, ancha)}</span>,
    <span key="e" className="cm-monitor cm-ecos">
      {foto("ecos-enfermo", 1712, 1070, ancha)}
      <span className="cm-sana">{foto("ecos-sano", 1712, 1070, ancha)}</span>
      <span className="cm-partida">{foto("ecos-juego", 1280, 720, "(max-width: 767px) 50vw, 28vw")}</span>
    </span>,
    <span key="pn" className="cm-dupla cm-dupla-tv">
      <span className="cm-tv">{foto("pn-web", 2880, 1620, ancha)}</span>
      <span className="cm-movil">{foto("pn-app", 780, 1688, "(max-width: 767px) 30vw, 16vw")}</span>
    </span>,
    <span key="c" className="cm-dupla">
      <span className="cm-movil">{diaNoche("agenda", 1080, 2400, "(max-width: 767px) 50vw, 26vw")}</span>
      <span className="cm-reloj">{diaNoche("reloj", 454, 454, "227px")}</span>
    </span>,
    <span key="s" className="cm-dupla cm-dupla-tv">
      <span className="cm-tv">{foto("senal-tv", 1280, 720, ancha)}</span>
      <span className="cm-movil">{foto("senal-celular", 780, 1688, "(max-width: 767px) 30vw, 16vw")}</span>
    </span>,
    <span key="p" className="cm-monitor">{diaNoche(`setpasto-${locale}`, 2880, 1800, ancha)}</span>,
  ];

  return (
    <>
      <section ref={raiz} id="productos" className="cm-productos" aria-labelledby="cm-productos-titulo">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <i key={i} className="cm-marca-v" data-i={i} aria-hidden="true" />
        ))}
        <div className="cm-sala">
          <i className="cm-piso" aria-hidden="true" />
          <div className="cm-ranura cm-ranura-titulo" style={{ "--i": 0 } as CSSProperties}>
            <h2 id="cm-productos-titulo">
              {t.titulo.map((l) => (
                <span key={l}>{l} </span>
              ))}
            </h2>
          </div>
          <p className="cm-producto cm-producto-intro" style={{ "--i": 0 } as CSSProperties}>{t.intro}</p>
          {t.lista.map((p, i) => (
            <article key={p.nombre} style={{ "--i": i + 1 } as CSSProperties} data-activa={activa === i + 1} onFocusCapture={(e) => (e.target as HTMLElement).matches(":focus-visible") && girar(i)}>
              <button type="button" className="cm-ranura" aria-label={`${p.nombre}. ${p.alt}`} onClick={() => girar(i)}>
                {pantallas[i]}
              </button>
              <div className="cm-producto">
                <h3>{p.nombre}</h3>
                <div>
                  <p>{p.texto}</p>
                  {casos[i] && (
                    <a className="cm-boton cm-boton-lleno" href={caso(casos[i])} aria-label={`${t.ver}, ${p.nombre}`}>
                      {t.ver}
                      <ArrowRight size={20} weight="bold" aria-hidden="true" />
                    </a>
                  )}
                  {paginas[i] && (
                    <a className="cm-boton cm-boton-lleno" href={paginas[i]} target="_blank" rel="noopener noreferrer" aria-label={`${t.verPagina}, ${p.nombre}`}>
                      {t.verPagina}
                      <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div className="cm-mirando" data-pose={activa % 2 ? "espalda" : "senala"} aria-hidden="true">
            <div className="cm-mirando-espalda">
              <DeEspaldas sizes="(max-width: 767px) 80px, 180px" />
            </div>
            <div className="cm-mirando-anda">
              <Caminante sizes="(max-width: 767px) 130px, 280px" />
            </div>
          </div>
        </div>
      </section>
      <section data-seccion="productos" className="cm-otros" aria-labelledby="cm-otros-titulo">
        <h2 id="cm-otros-titulo">{t.otrosTitulo}</h2>
        <ul>
          {t.otros.map(([id, nombre, que]) => (
            <li key={id}>
              <a href={caso(id)}>
                <b>{nombre}</b>
                <span>{que}</span>
              </a>
            </li>
          ))}
          <li>
            <a href={questPath[locale]}>
              <b>{t.mapa[0]}</b>
              <span>{t.mapa[1]}</span>
            </a>
          </li>
        </ul>
        <div className="cm-salta-otros">
          <Sentado sizes="(max-width: 767px) 130px, 240px" />
        </div>
      </section>
    </>
  );
}
