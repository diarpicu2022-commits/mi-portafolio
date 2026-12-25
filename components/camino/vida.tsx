"use client";

import { scroll } from "motion";
import { useEffect } from "react";

/** Salto con toma de impulso. Se reinicia si lo tocan otra vez. */
export function brincar(el: Element | null | undefined) {
  if (!(el instanceof HTMLElement) || el.dataset.brinca !== undefined) return;
  el.dataset.brinca = "";
  setTimeout(() => delete el.dataset.brinca, 920);
}

/**
 * Le da vida al personaje en toda la página. Se inclina con el envión del scroll, sigue el puntero con la cabeza y salta cuando lo tocan.
 * Los que no se ven en pantalla quedan en pausa para no gastar batería.
 */
export function Vida() {
  useEffect(() => {
    const todos = [...document.querySelectorAll<HTMLElement>(".camino .cm-pj, .camino .cm-personaje-raton")];
    const vistos = new Set<HTMLElement>();
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => {
        const el = e.target as HTMLElement;
        el.toggleAttribute("data-fuera", !e.isIntersecting);
        if (e.isIntersecting) vistos.add(el);
        else vistos.delete(el);
      }),
    );
    todos.forEach((el) => io.observe(el));
    // Las piezas se bajan apenas la página queda libre. Así ninguna pose aparece a medio cargar cuando le toca.
    const traer = () => document.querySelectorAll<HTMLImageElement>(".camino .cm-pj img").forEach((img) => {
      if (img.complete) return;
      img.fetchPriority = "low";
      img.loading = "eager";
    });
    const libre = () => ("requestIdleCallback" in window ? window.requestIdleCallback(traer, { timeout: 2500 }) : setTimeout(traer, 600));
    if (document.readyState === "complete") libre();
    else window.addEventListener("load", libre, { once: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();

    let meta = 0;
    let vel = 0;
    let ojo = 0;
    let ojoMeta = 0;
    let cuadro = 0;
    const pintar = () => {
      vel += (meta - vel) * 0.14;
      ojo += (ojoMeta - ojo) * 0.12;
      meta *= 0.86;
      const listo = Math.abs(vel) < 0.004 && Math.abs(meta) < 0.004 && Math.abs(ojo - ojoMeta) < 0.004;
      vistos.forEach((el) => {
        el.style.setProperty("--vel", listo ? "0" : vel.toFixed(3));
        el.style.setProperty("--ojo", ojo.toFixed(3));
      });
      cuadro = listo ? 0 : requestAnimationFrame(pintar);
    };
    const mover = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar);
    };
    const parar = scroll((_: number, info: { y: { velocity: number } }) => {
      const v = Math.max(-1, Math.min(1, info.y.velocity / 2600));
      if (Math.abs(v) < 0.03) return;
      meta = v;
      mover();
    });
    const puntero = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ojoMeta = (e.clientY / window.innerHeight - 0.45) * 1.6;
      mover();
    };
    const tocar = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button, dialog")) return;
      for (const el of vistos) {
        const r = el.getBoundingClientRect();
        if (e.clientX > r.left + r.width * 0.15 && e.clientX < r.right - r.width * 0.15 && e.clientY > r.top && e.clientY < r.bottom) return brincar(el);
      }
    };
    window.addEventListener("pointermove", puntero, { passive: true });
    document.addEventListener("click", tocar);
    return () => {
      io.disconnect();
      parar();
      cancelAnimationFrame(cuadro);
      window.removeEventListener("pointermove", puntero);
      document.removeEventListener("click", tocar);
    };
  }, []);
  return null;
}
