"use client";

import { useState } from "react";

import { brincar } from "@/components/camino/vida";
import { aplicarTema } from "@/components/editorial/selector-tema";
import { QUEST_KEYS, TEMA_KEY, type Politica } from "@/data/privacidad";

/** Borra del navegador lo que guarda el sitio. El resultado se anuncia en una región viva. */
export function BorrarProgreso({ t }: { t: Politica["borrar"] }) {
  const [estado, setEstado] = useState("");

  function borrar(claves: readonly string[], hecho: string, vacio: string) {
    let habia = false;
    try {
      for (const clave of claves) {
        if (window.localStorage.getItem(clave) !== null) habia = true;
        window.localStorage.removeItem(clave);
      }
    } catch {
      // Almacenamiento bloqueado: no hay nada que borrar.
    }
    setEstado(habia ? hecho : vacio);
    if (habia) brincar(document.querySelector(".cm-borra .cm-pj"));
  }

  return (
    <>
      <div className="cm-acciones">
        <button type="button" className="cm-boton cm-boton-lleno" onClick={() => borrar(QUEST_KEYS, t.hecho, t.vacio)}>
          {t.boton}
        </button>
        <button
          type="button"
          className="cm-boton cm-boton-lleno"
          onClick={() => {
            borrar([TEMA_KEY], t.temaHecho, t.temaVacio);
            aplicarTema("sistema");
          }}
        >
          {t.tema}
        </button>
      </div>
      <p role="status">{estado}</p>
    </>
  );
}
