import { DownloadSimple, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";

import { BotonTema } from "@/components/camino/boton-tema";
import { Escena } from "@/components/camino/escena";
import { Historia } from "@/components/camino/historia";
import { clasesFuentesCamino } from "@/components/camino/fuentes";
import { caminoPath, textosCamino } from "@/data/camino";
import { EMAIL, cvPath, type Locale } from "@/data/portfolio";
import "../../app/camino.css";

export function PaginaCamino({ locale }: { locale: Locale }) {
  const t = textosCamino[locale];
  const otro: Locale = locale === "es" ? "en" : "es";

  return (
    <div className={`camino ${clasesFuentesCamino}`}>
      <header className="cm-nav">
        <nav aria-label={t.nav}>
          <a className="cm-marca" href={caminoPath[locale]}>
            Diego Pinta
          </a>
          <a className="cm-idioma" href={caminoPath[otro]} hrefLang={otro} lang={otro}>
            {t.otroIdioma}
          </a>
          <BotonTema etiqueta={t.tema} />
        </nav>
      </header>
      <main>
        <Escena>
          <div className="cm-cabeza">
            <h1 className="cm-titulo">
              {t.titulo.map((linea, i) => (
                <span key={linea} style={{ animationDelay: `${i * 90}ms` }}>
                  {linea}{" "}
                </span>
              ))}
            </h1>
            <p className="cm-sello" lang="ja" aria-hidden="true">
              ディエゴ・ピンタ
            </p>
          </div>
          <div className="cm-niebla">
            <p>{t.intro}</p>
            <div className="cm-acciones">
              <a className="cm-boton cm-boton-lleno" href={`mailto:${EMAIL}`}>
                <EnvelopeSimple size={20} weight="fill" aria-hidden="true" />
                {t.escribeme}
              </a>
              <a className="cm-boton" href={cvPath[locale]} download>
                <DownloadSimple size={20} weight="bold" aria-hidden="true" />
                {t.cv}
              </a>
            </div>
          </div>
        </Escena>
        <Historia locale={locale} />
      </main>
    </div>
  );
}
