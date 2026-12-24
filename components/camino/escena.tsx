"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Escena de la portada: valle de día y de noche superpuestos, y el personaje en tres capas (mano, cuerpo y párpados).
 * Con ratón, el valle y el personaje se desplazan distinto. El valor va a variables CSS, nunca al estado de React.
 */
export function Escena({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLElement>(null);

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

  return (
    <section ref={raiz} className="cm-portada">
      <div className="cm-cielo" aria-hidden="true">
        <div className="cm-valle">
          <Image src="/camino/valle-dia.webp" alt="" fill preload sizes="(max-width: 900px) 200vw, 108vw" quality={75} />
          <Image className="cm-noche" src="/camino/valle-noche.webp" alt="" fill loading="eager" sizes="(max-width: 900px) 200vw, 108vw" quality={75} />
        </div>
      </div>
      <div className="cm-personaje" aria-hidden="true">
        <div className="cm-respira">
          <Image className="cm-mano" src="/camino/personaje-mano.webp" alt="" fill sizes="(max-width: 900px) 200px, 260px" />
          <Image src="/camino/personaje-cuerpo.webp" alt="" fill preload sizes="(max-width: 900px) 200px, 260px" />
          <Image className="cm-parpados" src="/camino/personaje-parpados.webp" alt="" fill sizes="(max-width: 900px) 200px, 260px" />
        </div>
      </div>
      <div className="cm-aire" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="cm-rama" aria-hidden="true">
        <Image src="/camino/rama-cafe.webp" alt="" fill sizes="(max-width: 900px) 240px, 480px" />
      </div>
      {children}
    </section>
  );
}
