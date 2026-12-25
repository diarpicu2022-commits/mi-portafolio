"use client";

import { useRef } from "react";

import { Caminante } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";

/** Los pasos del proyecto van a un lado del camino. Diego lo recorre al ritmo de la lectura. */
export function CasoCamino({ titulo, pasos }: { titulo: string; pasos: string[] }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz, ["start 0.7", "end 0.7"]);
  return (
    <section ref={raiz} className="cm-caso-pasos" aria-labelledby="enfoque">
      <h2 id="enfoque">{titulo}</h2>
      <div>
        <div className="cm-caso-via" aria-hidden="true">
          <div className="cm-caso-anda">
            <Caminante sizes="(max-width: 767px) 70px, 130px" />
          </div>
        </div>
        <ol>
          {pasos.map((paso) => (
            <li key={paso}>{paso}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
