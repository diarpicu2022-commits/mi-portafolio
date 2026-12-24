"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

import { useAvance } from "@/components/camino/use-avance";

/**
 * Portada en capas: cielo, título, tierra, personaje y ramas. El título queda detrás del volcán.
 * Al bajar, la cámara entra al valle y el título se oculta tras la montaña.
 */
export function Escena({ titulo, children }: { titulo: ReactNode; children: ReactNode }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);

  useEffect(() => {
    const el = raiz.current;
    if (!el || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let cuadro = 0;
    const mover = (e: PointerEvent) => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    el.addEventListener("pointermove", mover);
    return () => {
      cancelAnimationFrame(cuadro);
      el.removeEventListener("pointermove", mover);
    };
  }, []);

  // El paisaje se pinta borroso desde el primer cuadro. Se aclara cuando sus imágenes ya están listas, nunca a medias.
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    let vivo = true;
    // Las ramas esperan al paisaje y a su propia imagen, para brotar y no aparecer de golpe.
    const brotar = () => {
      if (vivo) el.dataset.ramas = "";
    };
    const mostrar = () => {
      if (!vivo) return;
      el.dataset.lista = "";
      const ramas = [...el.querySelectorAll<HTMLImageElement>(".cm-rama img")];
      Promise.allSettled(ramas.map((r) => r.decode())).then(brotar);
    };
    const hora = document.documentElement.getAttribute("data-tema") === "oscuro" ? "noche" : "dia";
    const fotos = [...el.querySelectorAll<HTMLImageElement>(`[data-hora="${hora}"], [data-hora="siempre"]`)];
    Promise.allSettled(fotos.map((f) => f.decode())).then(mostrar);
    const tope = setTimeout(mostrar, 6000);
    return () => {
      vivo = false;
      clearTimeout(tope);
    };
  }, []);

  const ancho = "(max-width: 900px) 200vw, 112vw";
  const figura = "(max-width: 900px) 260px, 340px";
  return (
    <section ref={raiz} className="cm-portada">
      <div className="cm-toma">
        <div className="cm-cielo" aria-hidden="true">
          <div className="cm-borrosa cm-cielo-borrosa" />
          <div className="cm-nitida">
            <Image data-hora="dia" src="/camino/cielo-dia.webp" alt="" fill preload sizes="150vw" />
            <Image data-hora="noche" className="cm-noche" src="/camino/cielo-noche.webp" alt="" fill loading="eager" sizes="150vw" />
          </div>
        </div>
        {titulo}
        <div className="cm-tierra" aria-hidden="true">
          <div className="cm-tierra-raton">
            <div className="cm-borrosa cm-tierra-borrosa" />
            <div className="cm-nitida">
              <Image data-hora="dia" src="/camino/tierra-dia.webp" alt="" fill preload sizes={ancho} quality={85} />
              <Image data-hora="noche" className="cm-noche" src="/camino/tierra-noche.webp" alt="" fill loading="eager" sizes={ancho} quality={85} />
            </div>
          </div>
        </div>
        <div className="cm-personaje" aria-hidden="true">
          <div className="cm-personaje-raton">
            <div className="cm-respira">
              <Image className="cm-mano" src="/camino/personaje-mano.webp" alt="" fill loading="eager" sizes={figura} quality={85} />
              <Image data-hora="siempre" src="/camino/personaje-cuerpo.webp" alt="" fill preload sizes={figura} quality={85} />
              <Image className="cm-parpados" src="/camino/personaje-parpados.webp" alt="" fill sizes={figura} />
            </div>
          </div>
        </div>
        <div className="cm-aire" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--n": (i * 5) % 14 } as React.CSSProperties} />
          ))}
        </div>
        <div className="cm-rama cm-rama-der" aria-hidden="true">
          <Image src="/camino/rama-cafe.webp" alt="" fill loading="eager" fetchPriority="low" sizes="(max-width: 900px) 240px, 520px" quality={85} />
        </div>
        <div className="cm-rama cm-rama-izq" aria-hidden="true">
          <Image src="/camino/rama-cafe.webp" alt="" fill loading="eager" fetchPriority="low" sizes="(max-width: 900px) 240px, 520px" quality={85} />
        </div>
        {children}
      </div>
    </section>
  );
}
