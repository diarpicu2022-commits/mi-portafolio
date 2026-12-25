"use client";

import { List } from "@phosphor-icons/react";
import { useRef, type MouseEvent } from "react";

/** Viaja hasta la sección con movimiento suave y deja el foco allá. */
export function irA(e: MouseEvent<HTMLAnchorElement>, id: string, panel: HTMLElement | null) {
  const destino = document.getElementById(id);
  if (!destino) return;
  e.preventDefault();
  if (panel?.matches(":popover-open")) panel.hidePopover();
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  destino.scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
  destino.tabIndex = -1;
  destino.focus({ preventScroll: true });
  history.replaceState(null, "", `#${id}`);
}

/** `base` es la dirección del inicio cuando el menú está en otra página. En pantalla ancha es una fila de enlaces. En las demás, un panel que abre el botón. */
export function Menu({ etiqueta, enlaces, base = "" }: { etiqueta: string; enlaces: readonly (readonly [string, string])[]; base?: string }) {
  const panel = useRef<HTMLDivElement>(null);
  return (
    <>
      <button type="button" className="cm-tema cm-menu-boton" popoverTarget="cm-menu" aria-label={etiqueta}>
        <List size={26} weight="bold" aria-hidden="true" />
      </button>
      <div ref={panel} id="cm-menu" popover="auto" className="cm-menu">
        {enlaces.map(([id, nombre]) => (
          <a key={id} href={`${base}#${id}`} onClick={(e) => irA(e, id, panel.current)}>
            {nombre}
          </a>
        ))}
      </div>
    </>
  );
}
