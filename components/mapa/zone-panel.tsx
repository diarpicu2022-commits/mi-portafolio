"use client";

import { ArrowRight, ArrowUpRight, FastForward, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Sprite, playerPixels } from "@/components/mapa/pixel-sprites";
import { textosCamino } from "@/data/camino";
import { GITHUB_PROFILE, LINKEDIN_PROFILE, getPortfolio, projectPath, sectionHref, type Locale, type Zone } from "@/data/portfolio";

/** `returnFocus: false` lets an anchor link move focus/scroll to its target instead of back to the map. */
type ZonePanelProps = { locale: Locale; zone: Zone; onClose: (returnFocus?: boolean) => void };

const TYPE_MS = 28;

/** Reveals `text` one character at a time, or all at once when the user prefers reduced motion. */
function useTypewriter(text: string) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount(reduced ? text.length : 0);
    if (reduced) return;
    const timer = setInterval(() => {
      setCount((value) => {
        if (value >= text.length) clearInterval(timer);
        return Math.min(value + 1, text.length);
      });
    }, TYPE_MS);
    return () => clearInterval(timer);
  }, [text]);

  return { shown: text.slice(0, count), done: count >= text.length, finish: () => setCount(text.length) };
}

export function ZonePanel({ locale, zone, onClose }: ZonePanelProps) {
  const { identity, projects, education, testimonials, cvPath, t } = getPortfolio(locale);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const headingId = `zone-${zone.id}-title`;
  const zoneProjects = projects.filter((project) => zone.projectIds?.includes(project.id));
  const dialogue = useTypewriter(zone.dialogue);

  useEffect(() => {
    closeRef.current?.focus();
  }, [zone.id]);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;

    // Keep keyboard focus inside the modal.
    const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="cm-zona" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={headingId} onKeyDown={handleKeyDown}>
        <div className="cm-zona-cabeza">
          <div>
            <h2 id={headingId}>{zone.name}</h2>
            <p>{zone.summary}</p>
          </div>
          <button ref={closeRef} type="button" className="cm-zona-cierra" aria-label={`${t.panel.close} ${t.panel.closeHidden}`} onClick={() => onClose()}>
            <X size={24} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="cm-zona-habla">
          <Sprite pixels={playerPixels("down", 0)} />
          <p>
            <span aria-hidden="true">{dialogue.shown}</span>
            <span className="sr-only">{zone.dialogue}</span>
          </p>
          {!dialogue.done && (
            <button type="button" aria-label={t.panel.skipDialogue} onClick={dialogue.finish}>
              <FastForward size={22} weight="fill" aria-hidden="true" />
            </button>
          )}
        </div>

        {zone.id === "lab" && <p>{identity.pitch}</p>}
        {zone.id === "academy" && (
          <ul className="cm-zona-lista">
            {education.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                <span>{item.place}. {item.period}</span>
              </li>
            ))}
          </ul>
        )}
        {zoneProjects.length > 0 && (
          <ul className="cm-zona-proyectos">
            {zoneProjects.map((project) => {
              const foto = project.image ?? project.ilustracion;
              return (
                <li key={project.id}>
                  <a href={projectPath(locale, project.id)}>
                    {foto && <Image src={foto.src} alt="" width={foto.width} height={foto.height} sizes="160px" />}
                    <span>
                      <b>{project.name}</b>
                      <span>{project.summary}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
        {zone.id === "inn" && (
          <ul className="cm-zona-lista">
            {testimonials.map((item) => (
              <li key={item.author}>
                <q>{item.quote}</q>
                <b>{item.author}</b>
              </li>
            ))}
          </ul>
        )}
        {zone.id === "plaza" && (
          <div className="cm-acciones">
            <a className="cm-boton cm-boton-lleno" href={`mailto:${identity.email}`}>{textosCamino[locale].escribeme}</a>
            {[["LinkedIn", LINKEDIN_PROFILE], ["GitHub", GITHUB_PROFILE]].map(([nombre, href]) => (
              <a key={nombre} className="cm-boton" href={href} target="_blank" rel="me noopener noreferrer">
                {nombre}
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </a>
            ))}
            <a className="cm-boton" href={cvPath} download>{t.hero.downloadCv}</a>
          </div>
        )}

        <a className="cm-zona-seccion" href={sectionHref(locale, zone.section)} onClick={() => onClose(false)}>
          {t.panel.fullSection}
          <ArrowRight size={20} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
