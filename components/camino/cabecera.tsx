import { BotonTema } from "@/components/camino/boton-tema";
import { Menu } from "@/components/camino/menu";
import { NOMBRE, caminoPath, textosCamino } from "@/data/camino";
import type { Locale } from "@/data/portfolio";

/** Cabecera de las páginas interiores. `otra` es la dirección de esta misma página en el otro idioma. */
export function Cabecera({ locale, otra }: { locale: Locale; otra: string }) {
  const t = textosCamino[locale];
  const otro: Locale = locale === "es" ? "en" : "es";
  const inicio = caminoPath[locale];
  return (
    <>
      <a className="cm-salto" href="#contenido">{t.salto}</a>
      <header className="cm-nav">
        <nav aria-label={t.nav}>
          <a className="cm-firma" href={inicio} aria-label={NOMBRE}>
            <span aria-hidden="true"><b>{NOMBRE}</b></span>
            <i lang="ja" aria-hidden="true">ピンタ</i>
          </a>
          <Menu etiqueta={t.menu} enlaces={t.secciones} base={inicio} />
          <a className="cm-idioma" href={otra} hrefLang={otro} lang={otro}>{t.otroIdioma}</a>
          <BotonTema etiqueta={t.tema} />
        </nav>
      </header>
    </>
  );
}
