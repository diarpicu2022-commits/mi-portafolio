"use client";

import { EnvelopeSimple, List, MusicNotes, SpeakerSlash } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { irA } from "@/components/camino/menu";
import { EMAIL } from "@/data/portfolio";

// La pieza dura 24 compases a 84 pulsos. El archivo trae medio segundo de más a cada lado para que el bucle no salte.
const INICIO = 0.5;
const LARGO = (24 * 4 * 60) / 84;

type Textos = { musica: string; callar: string; escribeme: string; menu: string; barra: string; fallo: string };

/** Acompaña toda la página. En la portada solo ofrece la música y después suma el menú y el correo. */
export function Barra({ t, enlaces, base = "" }: { t: Textos; enlaces: readonly (readonly [string, string])[]; base?: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const audio = useRef<{ ctx: AudioContext; salida: GainNode } | null>(null);
  const [suena, setSuena] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [fallo, setFallo] = useState(false);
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

  // El personaje baila mientras suena. Si la pestaña queda atrás, la música se detiene.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-musica", suena);
    const visible = () => {
      const a = audio.current;
      if (a && suena) void (document.hidden ? a.ctx.suspend() : a.ctx.resume());
    };
    document.addEventListener("visibilitychange", visible);
    return () => {
      document.removeEventListener("visibilitychange", visible);
      document.documentElement.removeAttribute("data-musica");
    };
  }, [suena]);
  useEffect(() => () => void audio.current?.ctx.close(), []);

  const alternar = async () => {
    if (cargando) return;
    const a = audio.current;
    if (a) {
      const ahora = a.ctx.currentTime;
      a.salida.gain.cancelScheduledValues(ahora);
      a.salida.gain.setValueAtTime(a.salida.gain.value, ahora);
      if (suena) {
        a.salida.gain.linearRampToValueAtTime(0, ahora + 0.5);
        setTimeout(() => a.salida.gain.value === 0 && void a.ctx.suspend(), 620);
      } else {
        await a.ctx.resume();
        a.salida.gain.linearRampToValueAtTime(0.5, a.ctx.currentTime + 1);
      }
      setSuena(!suena);
      return;
    }
    const ctx = new AudioContext();
    setCargando(true);
    setFallo(false);
    try {
      const r = await fetch("/camino/musica.mp3");
      if (!r.ok) throw new Error(String(r.status));
      const pista = ctx.createBufferSource();
      pista.buffer = await ctx.decodeAudioData(await r.arrayBuffer());
      pista.loop = true;
      pista.loopStart = INICIO;
      pista.loopEnd = INICIO + LARGO;
      const salida = ctx.createGain();
      salida.gain.setValueAtTime(0, ctx.currentTime);
      salida.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.6);
      pista.connect(salida).connect(ctx.destination);
      pista.start(0, INICIO);
      await ctx.resume();
      audio.current = { ctx, salida };
      setSuena(true);
    } catch {
      void ctx.close();
      setFallo(true);
    } finally {
      setCargando(false);
    }
  };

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
        <button type="button" className="cm-barra-musica" aria-pressed={suena} aria-busy={cargando} aria-label={suena ? t.callar : t.musica} onClick={alternar}>
          <MusicNotes size={22} weight="fill" aria-hidden="true" />
          <SpeakerSlash size={22} weight="fill" aria-hidden="true" />
          <span>{fallo ? t.fallo : suena ? t.callar : t.musica}</span>
        </button>
        <a className="cm-barra-correo" href={`mailto:${EMAIL}`} inert={lugar !== "camino"}>
          <EnvelopeSimple size={22} weight="fill" aria-hidden="true" />
          {t.escribeme}
        </a>
      </div>
    </>
  );
}
