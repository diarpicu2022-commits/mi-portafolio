import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";

import { Barra } from "@/components/camino/barra";
import { BotonTema } from "@/components/camino/boton-tema";
import { CasoCamino } from "@/components/camino/caso-camino";
import { CasoVistas } from "@/components/camino/caso-vistas";
import { clasesFuentesCamino } from "@/components/camino/fuentes";
import { Menu } from "@/components/camino/menu";
import { Caminante } from "@/components/camino/personaje";
import { Vida } from "@/components/camino/vida";
import { NOMBRE, caminoPath, textosCamino } from "@/data/camino";
import { resultados, textosCaso } from "@/data/casos";
import { getPortfolio, projectPath, type Locale } from "@/data/portfolio";
import type { Project } from "@/data/projects";
import "../app/camino.css";
import "../app/camino-vivo.css";
import "../app/caso.css";

const ancha = "(max-width: 767px) 92vw, 56vw";
const chica = "(max-width: 767px) 40vw, 20vw";

/** La pantalla del proyecto que abre la página. Usa los archivos grandes de la portada cuando existen. */
function Vista({ project, locale, ilustracion }: { project: Project; locale: Locale; ilustracion: string }) {
  const alt = project.image?.alt ?? "";
  const foto = (src: string, w: number, h: number, sizes: string, texto = "", clase?: string) => (
    <Image className={clase} src={`/camino/${src}.webp`} alt={texto} width={w} height={h} sizes={sizes} quality={90} preload={!clase} />
  );
  const diaNoche = (src: string, w: number, h: number, sizes: string, texto: string) => (
    <>
      {foto(`${src}-dia`, w, h, sizes, texto)}
      {foto(`${src}-noche`, w, h, sizes, "", "cm-noche")}
    </>
  );
  const propias: Record<string, ReactNode> = {
    siscan: <span className="cm-dupla cm-caso-dupla"><span className="cm-movil">{foto("app-siscan", 1080, 2400, chica, alt)}</span></span>,
    notascan: <span className="cm-monitor">{diaNoche(`nota-${locale}`, 2880, 1800, ancha, project.galeria?.[0].alt ?? alt)}</span>,
    setpasto: <span className="cm-monitor">{diaNoche(`setpasto-${locale}`, 2880, 1800, ancha, project.galeria?.[0].alt ?? alt)}</span>,
    ecos: <span className="cm-tv cm-caso-tv">{foto("ecos-juego", 1280, 720, ancha, alt)}</span>,
    campuswatch: (
      <span className="cm-dupla cm-caso-dupla">
        <span className="cm-movil">{diaNoche("agenda", 1080, 2400, chica, project.name)}</span>
        <span className="cm-reloj">{diaNoche("reloj", 454, 454, "227px", alt)}</span>
      </span>
    ),
  };
  if (propias[project.id]) return propias[project.id];
  if (project.image) {
    const { src, width, height } = project.image;
    return <span className="cm-monitor"><Image src={src} alt={alt} width={width} height={height} sizes={ancha} quality={90} preload /></span>;
  }
  const dibujo = project.ilustracion;
  return dibujo ? (
    <figure className="cm-caso-dibujo">
      <Image src={dibujo.src} alt={dibujo.alt} width={dibujo.width} height={dibujo.height} sizes={ancha} preload />
      <figcaption>{ilustracion}</figcaption>
    </figure>
  ) : null;
}

/** Página de proyecto con el lenguaje de «El camino». Primero el resultado, después el reto y cómo se resolvió. */
export function CaseStudyPage({ locale, id }: { locale: Locale; id: string }) {
  const { projects, t: base } = getPortfolio(locale);
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const t = textosCamino[locale];
  const c = textosCaso[locale];
  const otro: Locale = locale === "es" ? "en" : "es";
  const inicio = caminoPath[locale];
  const anos = [...new Set([project.start, project.end].filter((f) => f !== "present").map((f) => f.slice(0, 4)))].join(" - ");
  const galeria = project.galeria?.length ? [...(project.image ? [project.image] : []), ...project.galeria] : [];

  return (
    <div className={`camino cm-caso ${clasesFuentesCamino}`} data-tono={index % 2 ? "durazno" : "agua"}>
      <a className="cm-salto" href="#contenido">{t.salto}</a>
      <header className="cm-nav">
        <nav aria-label={t.nav}>
          <a className="cm-firma" href={inicio} aria-label={NOMBRE}>
            <span aria-hidden="true"><b>{NOMBRE}</b></span>
            <i lang="ja" aria-hidden="true">ピンタ</i>
          </a>
          <Menu etiqueta={t.menu} enlaces={t.secciones} base={inicio} />
          <a className="cm-idioma" href={projectPath(otro, id)} hrefLang={otro} lang={otro}>{t.otroIdioma}</a>
          <BotonTema etiqueta={t.tema} />
        </nav>
      </header>
      <main id="contenido" tabIndex={-1}>
        <article>
          <header className="cm-caso-cabeza">
            <div className="cm-caso-textos">
              <a className="cm-caso-volver" href={`${inicio}#productos`}>
                <ArrowLeft size={20} weight="bold" aria-hidden="true" />
                {c.volver}
              </a>
              <h1 style={{ "--n": Math.max(...project.name.split(" ").map((p) => p.length)) } as CSSProperties}>{project.name}</h1>
              <p>{resultados[locale][id]}</p>
            </div>
            <div className="cm-caso-vista">
              <Vista project={project} locale={locale} ilustracion={c.ilustracion} />
              <div className="cm-caso-muestra"><Caminante sizes="(max-width: 767px) 90px, 200px" /></div>
            </div>
          </header>

          <section className="cm-caso-resultado" aria-labelledby="resultado">
            <h2 id="resultado">{c.resultado}</h2>
            {id === "siscan" && (
              <Image className="cm-caso-foto" src="/camino/foto-gabinete.webp" alt={c.altGabinete} width={1800} height={2940} sizes="(max-width: 1023px) 70vw, 30vw" quality={90} />
            )}
            <ul>{project.outcome.map((o) => <li key={o}>{o}</li>)}</ul>
            <dl>
              <div><dt>{c.cargo}</dt><dd>{project.role}</dd></div>
              <div><dt>{c.ano}</dt><dd>{anos}</dd></div>
              <div><dt>{c.estado}</dt><dd>{base.card.status[project.status]}</dd></div>
            </dl>
          </section>

          <section className="cm-caso-reto" aria-labelledby="reto">
            <h2 id="reto">{c.reto}</h2>
            <p>{project.challenge}</p>
          </section>

          <CasoCamino titulo={c.camino} pasos={project.approach} />

          {galeria.length > 0 && <CasoVistas titulo={c.vistas} fotos={galeria} t={c} />}

          {project.esquema && (
            <section className="cm-caso-armado" aria-labelledby="armado">
              <h2 id="armado">{c.armado}</h2>
              <ol>
                {project.esquema.etapas.map((etapa, i) => (
                  <li key={i}>
                    {etapa.nodos.map((n) => (
                      <p key={n.etiqueta}><b>{n.etiqueta}</b>{n.detalle}</p>
                    ))}
                    {etapa.enlace && (
                      <span>
                        {etapa.enlace}
                        <ArrowRight size={26} weight="bold" aria-hidden="true" />
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="cm-caso-codigo" aria-labelledby="tecnologias">
            <h2 id="tecnologias">{c.tecnologias}</h2>
            <ul className="cm-caso-tec">{project.technologies.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="cm-acciones">
              {project.links.map((l) => (
                <a key={l.url} className="cm-boton cm-boton-lleno" href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <span className="sr-only"> · {project.name} (GitHub)</span>
                  <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          <nav className="cm-caso-siguiente" aria-label={c.siguiente}>
            <a href={projectPath(locale, next.id)}>
              <span>{c.siguiente}</span>
              <b>{next.name}</b>
              <ArrowRight size={64} weight="bold" aria-hidden="true" />
            </a>
            <div className="cm-caso-sigue"><Caminante sizes="(max-width: 767px) 80px, 130px" /></div>
          </nav>
        </article>
      </main>
      <Barra locale={locale} t={{ ...t.barra, escribeme: t.escribeme }} enlaces={t.secciones} base={inicio} />
      <Vida />
    </div>
  );
}
