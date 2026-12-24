import type { CSSProperties } from "react";

import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

/** Los cursos cuelgan de una vara como las tablillas ema de los templos japoneses y se mecen con el viento. */
export function Certificados({ locale }: { locale: Locale }) {
  const t = textosCamino[locale].certificados;
  return (
    <section id="certificados" className="cm-certificados" aria-labelledby="cm-certificados-titulo">
      <h2 id="cm-certificados-titulo">{t.titulo}</h2>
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
    </section>
  );
}
