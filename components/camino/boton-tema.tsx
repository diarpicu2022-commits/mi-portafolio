"use client";

import { Moon, Sun } from "@phosphor-icons/react";

import { aplicarTema } from "@/components/editorial/selector-tema";

/** Cambia la hora del valle. El icono visible lo decide el CSS para que no salte al hidratar. */
export function BotonTema({ etiqueta }: { etiqueta: string }) {
  return (
    <button
      type="button"
      className="cm-tema"
      aria-label={etiqueta}
      onClick={() => aplicarTema(document.documentElement.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro")}
    >
      <Moon className="cm-luna" size={24} weight="fill" aria-hidden="true" />
      <Sun className="cm-sol" size={24} weight="fill" aria-hidden="true" />
    </button>
  );
}
