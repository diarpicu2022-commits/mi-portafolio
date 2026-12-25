"use client";

import { LinkedinLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";

import { Caminante } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { textosCamino } from "@/data/camino";
import { getPortfolio, type Locale } from "@/data/portfolio";

type Testimonio = ReturnType<typeof getPortfolio>["testimonials"][number];

/** La última frase va en grande. El texto es el autorizado, completo y en su orden. */
export function partir(cita: string): [string, string] {
  const corte = cita.lastIndexOf(". ", cita.length - 2) + 1;
  return [cita.slice(0, corte), cita.slice(corte + 1)];
}

function Hoja({ t, i }: { t: Testimonio; i: number }) {
  const hoja = useRef<HTMLLIElement>(null);
  useAvance(hoja, ["start 0.95", "start 0.35"]);
  const [antes, final] = partir(t.quote);
  return (
    <li ref={hoja} style={{ "--i": i } as CSSProperties}>
      <figure>
        <div className="cm-biombo-valle" aria-hidden="true">
          <Image src="/camino/tierra-dia.webp" alt="" fill sizes="(max-width: 1023px) 260vw, 100vw" quality={75} />
          <Image className="cm-noche" src="/camino/tierra-noche.webp" alt="" fill sizes="(max-width: 1023px) 260vw, 100vw" quality={75} />
        </div>
        <blockquote>
          <p>{antes}</p>
          <p>{final}</p>
        </blockquote>
        <figcaption>
          {t.linkedin ? (
            <a href={t.linkedin} target="_blank" rel="noopener noreferrer">
              {t.author}
              <LinkedinLogo size={22} weight="fill" aria-label="LinkedIn" />
            </a>
          ) : (
            <b>{t.author}</b>
          )}
          <span>{t.role}</span>
        </figcaption>
      </figure>
    </li>
  );
}

/** Biombo de tres hojas con un solo valle pintado de lado a lado. Se despliega al llegar. */
export function Testimonios({ locale }: { locale: Locale }) {
  return (
    <section id="testimonios" style={{ backgroundColor: "var(--durazno)" }} className="cm-testimonios" aria-labelledby="cm-testimonios-titulo">
      <h2 id="cm-testimonios-titulo">{textosCamino[locale].testimonios.titulo}</h2>
      <div className="cm-tras-biombo">
        <Caminante sizes="(max-width: 767px) 110px, 150px" />
      </div>
      <ul className="cm-biombo">
        {getPortfolio(locale).testimonials.filter((t) => !t.pending).map((t, i) => (
          <Hoja key={t.author} t={t} i={i} />
        ))}
      </ul>
    </section>
  );
}
