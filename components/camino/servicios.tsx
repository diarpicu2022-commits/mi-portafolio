"use client";

import { Browsers, Cpu, FilmSlate } from "@phosphor-icons/react";
import { useRef, type CSSProperties } from "react";

import { Caminante } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

const emblemas = [Browsers, Cpu, FilmSlate];

/** Lo que ofrece cuelga como el noren, la cortina que las tiendas japonesas sacan cuando están abiertas. Diego pasa por detrás y sale a mostrarla. */
export function Servicios({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz, ["start 0.6", "end end"]);
  const t = textosCamino[locale].servicios;
  const caso = (id: string) => (id.startsWith("#") ? id : locale === "es" ? `/proyectos/${id}` : `/en/projects/${id}`);
  return (
    <section ref={raiz} id="servicios" className="cm-servicios" aria-labelledby="cm-servicios-titulo">
      <h2 id="cm-servicios-titulo">{t.titulo}</h2>
      <div className="cm-noren">
        <div className="cm-tras-noren">
          <Caminante sizes="(max-width: 767px) 90px, 260px" />
        </div>
        <ul>
          {t.lista.map(({ nombre, texto, ejemplos }, i) => {
            const Emblema = emblemas[i];
            return (
              <li key={nombre} style={{ "--i": i } as CSSProperties}>
                <div className="cm-tela">
                  <Emblema className="cm-emblema" weight="fill" aria-hidden="true" />
                  <h3>{nombre}</h3>
                  <p>{texto}</p>
                  <p className="cm-ejemplos">
                    <span>{t.ejemplos}</span>
                    {ejemplos.map(([id, e]) => (
                      <a key={id} href={caso(id)}>
                        {e}
                      </a>
                    ))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
