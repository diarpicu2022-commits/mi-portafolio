import type { CSSProperties } from "react";

import { Caminante } from "@/components/camino/personaje";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

/** Los cursos cuelgan de una vara como las tablillas ema de los templos japoneses y se mecen con el viento. */
export function Certificados({ locale }: { locale: Locale }) {
  const t = textosCamino[locale].certificados;
  return (
    <section id="certificados" className="cm-certificados" aria-labelledby="cm-certificados-titulo">
      <h2 id="cm-certificados-titulo">{t.titulo}</h2>
      <div className="cm-vara">
        <div className="cm-en-vara">
          <Caminante sizes="(max-width: 767px) 80px, 120px" />
        </div>
        <ul>
          {t.lista.map(([ano, nombre, lugar], i) => (
            <li key={nombre} style={{ "--i": i } as CSSProperties}>
              <div className="cm-ema">
                <div>
                  <b>{ano}</b>
                  <h3>{nombre}</h3>
                  <p>{lugar}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
