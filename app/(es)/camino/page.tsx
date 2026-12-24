import type { Metadata } from "next";

import { PaginaCamino } from "@/components/camino/pagina-camino";
import { textosCamino } from "@/data/camino";

// Se construye por pasos y no reemplaza la portada hasta que Diego la apruebe.
export const metadata: Metadata = {
  title: textosCamino.es.titulo.join(" "),
  description: textosCamino.es.descripcion,
  robots: { index: false, follow: false },
};

export default function Camino() {
  return <PaginaCamino locale="es" />;
}
