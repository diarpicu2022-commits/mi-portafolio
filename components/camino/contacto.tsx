"use client";

import { EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";

import { Caminante, Saluda } from "@/components/camino/personaje";
import { useAvance } from "@/components/camino/use-avance";
import { NOMBRE, caminoPath, textosCamino } from "@/data/camino";
import { EMAIL, GITHUB_PROFILE, LINKEDIN_PROFILE, cvPath, type Locale } from "@/data/portfolio";

/** El camino termina en un poste de señales, como los de los senderos antiguos de Japón. Diego llega corriendo. */
export function Contacto({ locale }: { locale: Locale }) {
  const raiz = useRef<HTMLElement>(null);
  useAvance(raiz);
  const t = textosCamino[locale].contacto;
  const senales = [
    { nombre: t.correo, detalle: EMAIL, href: `mailto:${EMAIL}`, Icono: EnvelopeSimple },
    { nombre: "LinkedIn", detalle: "Diego Pinta Cuasquen", href: LINKEDIN_PROFILE, Icono: LinkedinLogo },
    { nombre: "GitHub", detalle: "diarpicu2022-commits", href: GITHUB_PROFILE, Icono: GithubLogo },
  ];
  return (
    <section ref={raiz} id="contacto" style={{ backgroundColor: "var(--agua)" }} className="cm-contacto" aria-labelledby="cm-contacto-titulo">
      <div className="cm-llegada">
        <div className="cm-llegada-cielo" aria-hidden="true">
          <Image src="/camino/cielo-dia.webp" alt="" fill sizes="110vw" />
          <Image className="cm-noche" src="/camino/cielo-noche.webp" alt="" fill sizes="110vw" />
        </div>
        <div className="cm-llegada-tierra" aria-hidden="true">
          <Image src="/camino/tierra-dia.webp" alt="" fill sizes="(max-width: 767px) 220vw, 112vw" quality={75} />
          <Image className="cm-noche" src="/camino/tierra-noche.webp" alt="" fill sizes="(max-width: 767px) 220vw, 112vw" quality={75} />
        </div>
        <i className="cm-llegada-loma" aria-hidden="true" />
        <div className="cm-llegada-texto">
          <h2 id="cm-contacto-titulo">{t.titulo}</h2>
          <p>{t.texto}</p>
        </div>
        <ul className="cm-poste">
          {senales.map(({ nombre, detalle, href, Icono }, i) => (
            <li key={nombre} style={{ "--i": i } as CSSProperties}>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "me noopener noreferrer" } : {})}>
                <Icono size={34} weight="fill" aria-hidden="true" />
                <span>
                  <b>{nombre}</b>
                  <small>{detalle}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="cm-corre">
          <div className="cm-corre-anda"><Caminante sizes="(max-width: 767px) 120px, 260px" /></div>
          <div className="cm-corre-llega"><Saluda sizes="(max-width: 767px) 120px, 260px" /></div>
        </div>
        <footer className="cm-final">
          <span>{NOMBRE}</span>
          <a href={cvPath[locale]} download>{t.cv}</a>
          <a href={locale === "es" ? "/privacidad" : "/en/privacy"}>{t.privacidad}</a>
          <a href={caminoPath[locale]}>{t.inicio}</a>
        </footer>
      </div>
    </section>
  );
}
