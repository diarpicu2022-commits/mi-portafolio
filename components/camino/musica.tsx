"use client";

import { MusicNotes, Pause, Play } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { pistas, type Pista } from "@/data/musica";
import type { Locale } from "@/data/portfolio";

// Cada archivo trae medio segundo de más a cada lado para que el bucle no salte.
const INICIO = 0.5;
const VOLUMEN = 0.5;

type Textos = { musica: string; elige: string; suena: string; fallo: string };
type Sonando = { id: string; fuente: AudioBufferSourceNode; salida: GainNode };

/** Las canciones de la página. Nada se descarga ni suena hasta que alguien elige una, y la elección no se guarda. */
export function Musica({ t, locale }: { t: Textos; locale: Locale }) {
  const ctx = useRef<AudioContext | null>(null);
  const sonando = useRef<Sonando | null>(null);
  const pedido = useRef(0);
  const [actual, setActual] = useState<string | null>(null);
  const [cargando, setCargando] = useState<string | null>(null);
  const [fallo, setFallo] = useState(false);

  // El personaje baila al pulso de la canción. Si la pestaña queda atrás, la música se detiene.
  useEffect(() => {
    const raiz = document.documentElement;
    const pista = pistas.find((p) => p.id === actual);
    raiz.toggleAttribute("data-musica", !!pista);
    if (pista) raiz.style.setProperty("--pulso", `${(60 / pista.bpm).toFixed(4)}s`);
    const visible = () => {
      if (ctx.current && pista) void (document.hidden ? ctx.current.suspend() : ctx.current.resume());
    };
    document.addEventListener("visibilitychange", visible);
    return () => {
      document.removeEventListener("visibilitychange", visible);
      raiz.removeAttribute("data-musica");
    };
  }, [actual]);
  useEffect(() => () => void ctx.current?.close(), []);

  const apagar = (c: AudioContext) => {
    const s = sonando.current;
    if (!s) return;
    sonando.current = null;
    s.salida.gain.cancelScheduledValues(c.currentTime);
    s.salida.gain.setValueAtTime(s.salida.gain.value, c.currentTime);
    s.salida.gain.linearRampToValueAtTime(0, c.currentTime + 0.5);
    s.fuente.stop(c.currentTime + 0.55);
  };

  const elegir = async (p: Pista) => {
    const turno = ++pedido.current;
    ctx.current ??= new AudioContext();
    const c = ctx.current;
    setFallo(false);
    if (actual === p.id) {
      apagar(c);
      setActual(null);
      return;
    }
    setCargando(p.id);
    try {
      void c.resume();
      const r = await fetch(`/camino/${p.archivo}`);
      if (!r.ok) throw new Error(String(r.status));
      const buffer = await c.decodeAudioData(await r.arrayBuffer());
      if (turno !== pedido.current) return;
      apagar(c);
      const fuente = c.createBufferSource();
      fuente.buffer = buffer;
      fuente.loop = true;
      fuente.loopStart = INICIO;
      fuente.loopEnd = INICIO + p.largo;
      const salida = c.createGain();
      salida.gain.setValueAtTime(0, c.currentTime);
      salida.gain.linearRampToValueAtTime(VOLUMEN, c.currentTime + 1.2);
      fuente.connect(salida).connect(c.destination);
      fuente.start(0, INICIO);
      sonando.current = { id: p.id, fuente, salida };
      setActual(p.id);
    } catch {
      if (turno === pedido.current) setFallo(true);
    } finally {
      if (turno === pedido.current) setCargando(null);
    }
  };

  const nombre = pistas.find((p) => p.id === actual)?.nombre[locale];
  return (
    <>
      <div id="cm-panel-musica" popover="auto" className="cm-barra-panel cm-canciones" role="group" aria-label={t.elige}>
        <p>{t.elige}</p>
        {pistas.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === actual} aria-busy={p.id === cargando} onClick={() => elegir(p)}>
            <i aria-hidden="true">
              <Play size={24} weight="fill" />
              <Pause size={24} weight="fill" />
            </i>
            <b>{p.nombre[locale]}</b>
            <span>{p.que[locale]}</span>
          </button>
        ))}
        <p role="status" className="cm-canciones-fallo">{fallo ? t.fallo : ""}</p>
      </div>
      <button type="button" className="cm-barra-musica" popoverTarget="cm-panel-musica" data-suena={!!nombre || undefined} aria-label={nombre ? `${nombre}. ${t.suena}` : t.musica}>
        <MusicNotes size={22} weight="fill" aria-hidden="true" />
        <span key={nombre ?? ""}>{nombre ?? t.musica}</span>
      </button>
    </>
  );
}
