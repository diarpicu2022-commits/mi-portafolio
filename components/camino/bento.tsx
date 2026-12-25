"use client";

import { useRef, useState } from "react";

import { Caminante } from "@/components/camino/personaje";
import { brincar } from "@/components/camino/vida";
import { useAvance } from "@/components/camino/use-avance";

type Uso = { nombre: string; href?: string };
type Item = { nombre: string; logo?: string; usos: Uso[] };

/** Caja bento. Diego camina por el borde y corre la tapa. Cada tecnología dice en qué proyecto se usó. */
export function Bento({ titulo, intro, usada, cajas }: { titulo: string; intro: string; usada: string; cajas: { titulo: string; items: Item[] }[] }) {
  const caja = useRef<HTMLDivElement>(null);
  useAvance(caja, ["start 0.8", "start 0.22"]);
  const [elegida, elegir] = useState<Item>(cajas[0].items[0]);
  return (
    <section id="tecnologias" className="cm-tecnologias" aria-labelledby="cm-tecnologias-titulo">
      <h2 id="cm-tecnologias-titulo">{titulo}</h2>
      <p>{intro}</p>
      <div ref={caja} className="cm-bento">
        <div className="cm-destapa">
          <Caminante sizes="160px" />
        </div>
        <div className="cm-bento-caja">
          {cajas.map((c) => (
            <div key={c.titulo} className="cm-bento-puesto">
              <h3>{c.titulo}</h3>
              <ul>
                {c.items.map((i) => (
                  <li key={i.nombre}>
                    <button type="button" aria-pressed={i.nombre === elegida.nombre} onClick={() => {
                      elegir(i);
                      brincar(caja.current?.querySelector(".cm-pj"));
                    }}>
                      {i.logo && (
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                          <path d={i.logo} />
                        </svg>
                      )}
                      {i.nombre}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="cm-bento-uso" aria-live="polite">
            <p key={elegida.nombre}>
              <b>{elegida.nombre}</b> <span>{usada}</span>
              {elegida.usos.map((u) =>
                u.href ? (
                  <a key={u.nombre} href={u.href}>
                    {u.nombre}
                  </a>
                ) : (
                  <span key={u.nombre}>{u.nombre}</span>
                ),
              )}
            </p>
          </div>
          <i className="cm-bento-tapa" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
