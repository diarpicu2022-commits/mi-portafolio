"use client";

import { scroll } from "motion";
import { useEffect, useRef, type RefObject } from "react";

type Tramo = NonNullable<NonNullable<Parameters<typeof scroll>[1]>["offset"]>;
const ENTERO: Tramo = ["start start", "end end"];

/**
 * Escribe en `--p` cuánto se ha recorrido de una sección alta con marco fijo, de 0 a 1.
 * Con ratón el valor persigue al scroll para que la rueda no dé tirones. Con el dedo va directo.
 */
export function useAvance(ref: RefObject<HTMLElement | null>, tramo: Tramo = ENTERO) {
  const inicial = useRef(tramo);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paso = window.matchMedia("(pointer: fine)").matches ? 0.16 : 1;
    let meta = 0;
    let actual = -1;
    let cuadro = 0;
    const pintar = () => {
      actual = actual < 0 || Math.abs(meta - actual) < 0.0004 ? meta : actual + (meta - actual) * paso;
      el.style.setProperty("--p", actual.toFixed(4));
      cuadro = actual === meta ? 0 : requestAnimationFrame(pintar);
    };
    const parar = scroll(
      (p: number) => {
        meta = p;
        if (!cuadro) cuadro = requestAnimationFrame(pintar);
      },
      { target: el, offset: inicial.current },
    );
    return () => {
      parar();
      cancelAnimationFrame(cuadro);
    };
  }, [ref]);
}
