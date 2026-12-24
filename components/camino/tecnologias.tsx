import * as iconos from "simple-icons";

import { Bento } from "@/components/camino/bento";
import { textosCamino } from "@/data/camino";
import { getPortfolio, projectPath, type Locale } from "@/data/portfolio";
import { cajas, otros } from "@/data/tecnologias";

/** Los íconos y los nombres se resuelven en el servidor, así el navegador no descarga la biblioteca completa. */
export function Tecnologias({ locale }: { locale: Locale }) {
  const t = textosCamino[locale].tecnologias;
  const { projects } = getPortfolio(locale);
  const logos = iconos as unknown as Record<string, { path: string } | undefined>;
  return (
    <Bento
      titulo={t.titulo}
      intro={t.intro}
      usada={t.usada}
      cajas={cajas.map((c) => ({
        titulo: c.titulo[locale],
        items: c.items.map((i) => ({
          nombre: i.nombre,
          logo: i.icono ? logos[i.icono]?.path : undefined,
          usos: i.en.map((id) => {
            const p = projects.find((x) => x.id === id);
            return p ? { nombre: p.name, href: projectPath(locale, p.id) } : { nombre: otros[id][locale] };
          }),
        })),
      }))}
    />
  );
}
