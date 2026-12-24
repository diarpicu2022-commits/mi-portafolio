import type { Metadata } from "next";

import { PaginaInicio } from "@/components/editorial/pagina-inicio";

// Portada anterior. Se conserva para consultarla, sin que la muestren los buscadores.
export const metadata: Metadata = { robots: { index: false, follow: true }, alternates: { canonical: "/en" } };

export default function Classic() {
  return <PaginaInicio locale="en" />;
}
