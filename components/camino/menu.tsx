"use client";

import { List } from "@phosphor-icons/react";
import { useRef, type MouseEvent } from "react";

/** En pantalla ancha es una fila de enlaces. En las demás, un panel que abre el botón. */
export function Menu({ etiqueta, enlaces }: { etiqueta: string; enlaces: readonly (readonly [string, string])[] }) {
  const panel = useRef<HTMLDivElement>(null);
  const ir = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const destino = document.getElementById(id);
    if (!destino) return;
    e.preventDefault();
    if (panel.current?.matches(":popover-open")) panel.current.hidePopover();
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    destino.scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
    destino.tabIndex = -1;
    destino.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
  };
  return (
    <>
      <button type="button" className="cm-tema cm-menu-boton" popoverTarget="cm-menu" aria-label={etiqueta}>
        <List size={26} weight="bold" aria-hidden="true" />
      </button>
      <div ref={panel} id="cm-menu" popover="auto" className="cm-menu">
        {enlaces.map(([id, nombre]) => (
          <a key={id} href={`#${id}`} onClick={(e) => ir(e, id)}>
            {nombre}
          </a>
        ))}
      </div>
    </>
  );
}
