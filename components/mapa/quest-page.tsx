import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

import { Cabecera } from "@/components/camino/cabecera";
import { clasesFuentesCamino } from "@/components/camino/fuentes";
import { Sentado } from "@/components/camino/personaje";
import { Vida } from "@/components/camino/vida";
import { PortfolioWorld } from "@/components/mapa/portfolio-world";
import { caminoPath, textosCamino } from "@/data/camino";
import { getPortfolio, questPath, type Locale } from "@/data/portfolio";
import "../../app/camino.css";
import "../../app/camino-vivo.css";
import "../../app/caso.css";
import "../../app/paginas.css";

/** El mapa en pixel art, metido en una consola. La consola y los paneles usan los colores y las letras del sitio. */
export function QuestPage({ locale }: { locale: Locale }) {
  const { t: base } = getPortfolio(locale);
  const t = textosCamino[locale];
  const inicio = caminoPath[locale];

  return (
    <div className={`camino cm-caso cm-mapa ${clasesFuentesCamino}`}>
      <Cabecera locale={locale} otra={questPath[locale === "es" ? "en" : "es"]} />
      <main id="contenido" tabIndex={-1}>
        <div className="cm-mapa-cabeza">
          <a className="cm-caso-volver" href={inicio}>
            <ArrowLeft size={20} weight="bold" aria-hidden="true" />
            {base.sections.questBack}
          </a>
          <h1>Diecu&apos;s Engineering Quest</h1>
        </div>
        <div className="cm-mapa-mesa">
          <div className="cm-mapa-diego"><Sentado sizes="(max-width: 767px) 110px, 160px" /></div>
          <PortfolioWorld locale={locale} />
        </div>
      </main>
      <Vida />
    </div>
  );
}
