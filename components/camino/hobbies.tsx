"use client";

import { MusicNotes } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Caminante, DeEspaldas, Saluda, Sentado } from "@/components/camino/personaje";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

const TURNO = 3600;
/** Qué dibujo acompaña cada hobby. */
const POSE: Record<string, string> = { caminatas: "anda", fotografia: "mira", videojuegos: "sentado", anime: "sentado", musica: "saluda", cafe: "mira", armar: "sentado" };

/** Lo que Diego hace por gusto. Las fotos son suyas y el personaje hace cada cosa. Da una sola vuelta solo y se queda quieto en cuanto alguien elige. */
export function Hobbies({ locale }: { locale: Locale }) {
  const t = textosCamino[locale].hobbies;
  const raiz = useRef<HTMLElement>(null);
  const [cual, setCual] = useState(0);
  const [solo, setSolo] = useState(true);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const el = raiz.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setVisto(e.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!solo || !visto) return;
    const reloj = setTimeout(() => {
      setCual((c) => (c + 1) % t.lista.length);
      if (cual === t.lista.length - 1) setSolo(false);
    }, TURNO);
    return () => clearTimeout(reloj);
  }, [solo, visto, cual, t.lista.length]);

  const elegir = (i: number) => {
    setSolo(false);
    if (i === cual) return;
    setCual(i);
  };
  const activo = t.lista[cual];
  return (
    <section ref={raiz} id="hobbies" className="cm-hobbies" data-hobby={activo.id} data-diego={POSE[activo.id]} aria-labelledby="cm-hobbies-titulo">
      <div className="cm-hobbies-foto">
        {t.lista.map((h, i) => (
          <span key={h.id} data-activa={i === cual || undefined} aria-hidden={i !== cual}>
            {h.id === "anime" ? (
              <>
                <Image src="/camino/cielo-dia.webp" alt="" fill sizes="66vw" quality={75} />
                <Image className="cm-noche" src="/camino/cielo-noche.webp" alt="" fill sizes="66vw" quality={75} />
                <Image src="/camino/tierra-dia.webp" alt={h.alt} fill sizes="(max-width: 1023px) 120vh, 110vh" quality={75} />
                <Image className="cm-noche" src="/camino/tierra-noche.webp" alt="" fill sizes="(max-width: 1023px) 120vh, 110vh" quality={75} />
              </>
            ) : (
              <Image src={`/camino/hobby-${h.id}.webp`} alt={h.alt} fill sizes="(max-width: 1023px) 100vw, 66vw" quality={75} />
            )}
          </span>
        ))}
        <div className="cm-hobbies-diego">
          <div data-pose="anda"><Caminante sizes="(max-width: 1023px) 130px, 250px" /></div>
          <div data-pose="mira"><DeEspaldas sizes="(max-width: 1023px) 80px, 140px" /></div>
          <div data-pose="sentado"><Sentado sizes="(max-width: 1023px) 160px, 330px" /></div>
          <div data-pose="saluda"><Saluda sizes="(max-width: 1023px) 110px, 210px" /></div>
        </div>
      </div>
      <div className="cm-hobbies-texto">
        <h2 id="cm-hobbies-titulo">{t.titulo}</h2>
        <ul>
          {t.lista.map((h, i) => (
            <li key={h.id}>
              <button type="button" aria-pressed={i === cual} onClick={() => elegir(i)} onPointerEnter={(e) => e.pointerType === "mouse" && elegir(i)}>
                {h.nombre}
              </button>
            </li>
          ))}
        </ul>
        <div className="cm-hobbies-detalle" aria-live={solo ? "off" : "polite"}>
          {t.lista.map((h, i) => (
            <p key={h.id} data-activa={i === cual || undefined} aria-hidden={i !== cual}>
              {h.texto}
            </p>
          ))}
        </div>
        <button type="button" className="cm-boton cm-boton-lleno cm-hobbies-musica" popoverTarget="cm-panel-musica">
          <MusicNotes size={20} weight="fill" aria-hidden="true" />
          {t.musica}
        </button>
      </div>
    </section>
  );
}
