import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

import { Barra } from "@/components/camino/barra";
import { BorrarProgreso } from "@/components/camino/borrar-progreso";
import { Cabecera } from "@/components/camino/cabecera";
import { clasesFuentesCamino } from "@/components/camino/fuentes";
import { Caminante, Saluda } from "@/components/camino/personaje";
import { Vida } from "@/components/camino/vida";
import { caminoPath, textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";
import { privacidad, privacyPath } from "@/data/privacidad";
import "../../app/camino.css";
import "../../app/camino-vivo.css";
import "../../app/caso.css";
import "../../app/paginas.css";

/** El correo y las direcciones web de la política se pueden tocar. */
function ConEnlaces({ texto }: { texto: string }) {
  return texto.split(/(https:\/\/[^\s]+[^\s.]|[\w.]+@[\w.]+\w)/).map((parte, i) =>
    i % 2 ? (
      <a key={i} href={parte.includes("@") ? `mailto:${parte}` : parte}>
        {parte}
      </a>
    ) : (
      parte
    ),
  );
}

/** Política de privacidad. Primero lo que importa en cuatro frases, después el texto completo con su índice y al final el botón que borra. */
export function PaginaPrivacidad({ locale }: { locale: Locale }) {
  const t = textosCamino[locale];
  const p = privacidad[locale];
  const inicio = caminoPath[locale];
  const ancla = (i: number) => `parte-${i + 1}`;

  return (
    <div className={`camino cm-caso cm-privacidad ${clasesFuentesCamino}`}>
      <Cabecera locale={locale} otra={privacyPath[locale === "es" ? "en" : "es"]} />
      <main id="contenido" tabIndex={-1}>
        <article>
          <header className="cm-priv-cabeza">
            <div className="cm-caso-textos">
              <a className="cm-caso-volver" href={inicio}>
                <ArrowLeft size={20} weight="bold" aria-hidden="true" />
                {p.volver}
              </a>
              <h1>{p.titulo}</h1>
              <p>{p.vigente}</p>
            </div>
            <div className="cm-priv-diego"><Saluda sizes="(max-width: 767px) 90px, 200px" /></div>
          </header>
          <ul className="cm-priv-breve" aria-label={p.breveTitulo}>
            {p.breve.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="cm-priv-cuerpo">
            <nav aria-label={p.indice}>
              <ul>
                {p.bloques.map((b, i) => <li key={b.titulo}><a href={`#${ancla(i)}`}>{b.titulo}</a></li>)}
              </ul>
            </nav>
            <div>
              {p.bloques.map((b, i) => (
                <section key={b.titulo} id={ancla(i)}>
                  <h2>{b.titulo}</h2>
                  {b.parrafos.map((texto) => <p key={texto}><ConEnlaces texto={texto} /></p>)}
                  {b.lista && <ul>{b.lista.map((item) => <li key={item}><ConEnlaces texto={item} /></li>)}</ul>}
                </section>
              ))}
            </div>
          </div>
          <section className="cm-borra" aria-labelledby="borra-titulo">
            <div>
              <h2 id="borra-titulo">{p.borrar.titulo}</h2>
              <p>{p.borrar.texto}</p>
              <BorrarProgreso t={p.borrar} />
            </div>
            <div className="cm-borra-diego"><Caminante sizes="(max-width: 767px) 90px, 170px" /></div>
          </section>
        </article>
      </main>
      <Barra locale={locale} t={{ ...t.barra, escribeme: t.escribeme }} enlaces={t.secciones} base={inicio} />
      <Vida />
    </div>
  );
}
