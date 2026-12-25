import { DownloadSimple, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties } from "react";

import { BotonTema } from "@/components/camino/boton-tema";
import { Barra } from "@/components/camino/barra";
import { Certificados } from "@/components/camino/certificados";
import { Contacto } from "@/components/camino/contacto";
import { Escena } from "@/components/camino/escena";
import { Estudios } from "@/components/camino/estudios";
import { clasesFuentesCamino } from "@/components/camino/fuentes";
import { Hobbies } from "@/components/camino/hobbies";
import { Menu } from "@/components/camino/menu";
import { Productos } from "@/components/camino/productos";
import { Reconocimientos } from "@/components/camino/reconocimientos";
import { Servicios } from "@/components/camino/servicios";
import { Tecnologias } from "@/components/camino/tecnologias";
import { Testimonios } from "@/components/camino/testimonios";
import { Trabajo } from "@/components/camino/trabajo";
import { Viaje } from "@/components/camino/viaje";
import { Vida } from "@/components/camino/vida";
import { NOMBRE, caminoPath, textosCamino } from "@/data/camino";
import { siteUrl } from "@/app/site-metadata";
import { EMAIL, GITHUB_PROFILE, LINKEDIN_PROFILE, cvPath, getPortfolio, type Locale } from "@/data/portfolio";
import "../../app/camino.css";
import "../../app/camino-vivo.css";

export function PaginaCamino({ locale }: { locale: Locale }) {
  const t = textosCamino[locale];
  const { identity, education } = getPortfolio(locale);
  // La barra nombra también las secciones que no caben en el menú de arriba.
  const extra: Record<string, readonly [string, string]> = t.lugares;
  const lugares = t.secciones.flatMap((s) => (s[0] === "contacto" ? [t.lugarHobbies, s] : extra[s[0]] ? [s, extra[s[0]]] : [s]));
  const otro: Locale = locale === "es" ? "en" : "es";

  return (
    <div className={`camino ${clasesFuentesCamino}`}>
      <a className="cm-salto" href="#contenido">
        {t.salto}
      </a>
      <script
        type="application/ld+json"
        // Datos públicos que ya están en la página. Sin teléfono.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: NOMBRE,
            email: `mailto:${EMAIL}`,
            url: `${siteUrl}${caminoPath[locale]}`,
            sameAs: [GITHUB_PROFILE, LINKEDIN_PROFILE],
            jobTitle: identity.role,
            alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.place })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <header className="cm-nav">
        <nav aria-label={t.nav}>
          <a className="cm-firma" href={caminoPath[locale]} aria-label={NOMBRE}>
            <span aria-hidden="true">
              <b>{NOMBRE}</b>
            </span>
            <i lang="ja" aria-hidden="true">
              ピンタ
            </i>
          </a>
          <Menu etiqueta={t.menu} enlaces={t.secciones} />
          <a className="cm-idioma" href={caminoPath[otro]} hrefLang={otro} lang={otro}>
            {t.otroIdioma}
          </a>
          <BotonTema etiqueta={t.tema} />
        </nav>
      </header>
      <main id="contenido" tabIndex={-1}>
        <Escena
          titulo={
            <h1 className="cm-titulo" aria-label={t.titulo.join(" ")}>
              {t.titulo.map((linea, i) => (
                <span key={linea} aria-hidden="true" style={{ "--w": t.anchos[i][0], "--wm": t.anchos[i][1] } as CSSProperties}>
                  {[...linea].map((letra, k) => (
                    <i key={k} style={{ animationDelay: `${120 + i * 160 + k * 38}ms` }}>
                      {letra}
                    </i>
                  ))}
                </span>
              ))}
            </h1>
          }
        >
          <div className="cm-pie">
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
        <Servicios locale={locale} />
        <Viaje locale={locale} />
        <Productos locale={locale} />
        <Tecnologias locale={locale} />
        <Estudios locale={locale} />
        <Certificados locale={locale} />
        <Trabajo locale={locale} />
        <Reconocimientos locale={locale} />
        <Testimonios locale={locale} />
        <Hobbies locale={locale} />
        <Contacto locale={locale} />
      </main>
      <Barra locale={locale} t={{ ...t.barra, escribeme: t.escribeme }} enlaces={lugares} />
      <Vida />
    </div>
  );
}
