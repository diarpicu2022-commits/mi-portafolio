import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

import { Vineta } from "@/components/camino/vineta";
import { textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

/** «Del sensor a la interfaz» contado en cuatro viñetas con el secador de café. */
export function Historia({ locale }: { locale: Locale }) {
  const h = textosCamino[locale].historia;
  return (
    <section className="cm-historia" aria-labelledby="cm-historia-titulo">
      <header>
        <h2 id="cm-historia-titulo">{h.titulo}</h2>
        <p>{h.intro}</p>
      </header>
      <ol className="cm-pagina">
        {h.vinetas.map((v) => (
          <Vineta key={v.id} v={v} verFoto={h.verFoto} verDibujo={h.verDibujo}>
            {v.id === "panel" ? <Image className="cm-v-sale" src="/camino/personaje-portatil.webp" alt="" width={470} height={621} sizes="(max-width: 767px) 46vw, 300px" /> : null}
          </Vineta>
        ))}
      </ol>
      <a className="cm-boton cm-boton-lleno" href={locale === "es" ? "/proyectos/siscan" : "/en/projects/siscan"}>
        {h.verProyecto}
        <ArrowRight size={20} weight="bold" aria-hidden="true" />
      </a>
    </section>
  );
}
