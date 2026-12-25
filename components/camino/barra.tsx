"use client";

import { EnvelopeSimple, List } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { irA } from "@/components/camino/menu";
import { Musica } from "@/components/camino/musica";
import { EMAIL, type Locale } from "@/data/portfolio";

type Textos = { musica: string; elige: string; suena: string; escribeme: string; menu: string; barra: string; fallo: string };

/** Acompaña toda la página. En la portada solo ofrece la música y después suma el menú y el correo. */
export function Barra({ t, locale, enlaces, base = "" }: { t: Textos; locale: Locale; enlaces: readonly (readonly [string, string])[]; base?: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const [lugar, setLugar] = useState<"portada" | "camino" | "final">(base ? "camino" : "portada");
  const [actual, setActual] = useState("");

  useEffect(() => {
    // En las páginas de proyecto los enlaces van al inicio, así que no hay secciones que seguir.
    if (base) return;
    const portada = document.querySelector(".cm-portada");
    const final = document.getElementById("contacto");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const cual = e.target === portada ? "portada" : "final";
          setLugar((l) => (e.isIntersecting ? cual : l === cual ? "camino" : l));
        }),
      { rootMargin: "-45% 0px -55% 0px" },
    );
    if (portada) io.observe(portada);
    if (final) io.observe(final);
    const secciones = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActual((e.target as HTMLElement).dataset.seccion ?? e.target.id)), { rootMargin: "-50% 0px -50% 0px" });
    enlaces.forEach(([id]) => {
      document.querySelectorAll(`#${id}, [data-seccion="${id}"]`).forEach((s) => secciones.observe(s));
    });
    return () => {
      io.disconnect();
      secciones.disconnect();
    };
  }, [enlaces, base]);

  const nombre = enlaces.find(([id]) => id === actual)?.[1] ?? t.menu;
  return (
    <>
      <div ref={panel} id="cm-panel-barra" popover="auto" className="cm-barra-panel">
        {enlaces.map(([id, texto]) => (
          <a key={id} href={`${base}#${id}`} aria-current={id === actual || undefined} onClick={(e) => irA(e, id, panel.current)}>
            {texto}
          </a>
        ))}
      </div>
      <div className="cm-barra" role="group" aria-label={t.barra} data-lugar={lugar}>
        <button type="button" className="cm-barra-lugar" popoverTarget="cm-panel-barra" inert={lugar !== "camino"} aria-label={`${t.menu}, ${nombre}`}>
          <List size={22} weight="bold" aria-hidden="true" />
          <span key={nombre}>{nombre}</span>
        </button>
        <Musica t={t} locale={locale} />
        <a className="cm-barra-correo" href={`mailto:${EMAIL}`} inert={lugar !== "camino"}>
          <EnvelopeSimple size={22} weight="fill" aria-hidden="true" />
          {t.escribeme}
        </a>
      </div>
    </>
  );
}
