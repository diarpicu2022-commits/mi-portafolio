import { readFileSync } from "node:fs";
import path from "node:path";

import { ImageResponse } from "next/og";
import sharp from "sharp";

import { NAME, getPortfolio, type Locale } from "@/data/portfolio";
import type { Esquema } from "@/data/projects";

export const ogSize = { width: 1200, height: 630 };

// Satori no admite fuentes variables ni WOFF2: usa las instancias estáticas de assets/fuentes (scripts/fuentes-estaticas.py).
const fuente = (archivo: string) => readFileSync(path.join(process.cwd(), "assets", "fuentes", archivo));
const fuentes = () => [
  { name: "Titular", data: fuente("Anybody-Titular.ttf"), weight: 900 as const, style: "normal" as const },
  { name: "Texto", data: fuente("ZenKaku-Bold.ttf"), weight: 700 as const, style: "normal" as const },
];

const C = { agua: "#7dc0bd", durazno: "#ffb872", tinta: "#14264d", papel: "#eef6f1" };

/** Imagen del proyecto como PNG en data URL (Satori no lee WebP). */
async function imagenPng(archivo: string, ancho: number, alto: number) {
  const png = await sharp(archivo).resize({ width: ancho * 2, height: alto * 2, fit: "inside", withoutEnlargement: true }).png().toBuffer();
  const { width = 1, height = 1 } = await sharp(png).metadata();
  const escala = Math.min(ancho / width, alto / height);
  return { src: `data:image/png;base64,${png.toString("base64")}`, width: Math.round(width * escala), height: Math.round(height * escala) };
}

function EsquemaOg({ esquema }: { esquema: Esquema }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, background: C.papel, borderRadius: 20, padding: 22, width: 500 }}>
      {esquema.etapas.map((e, i) => (
        <div key={i} style={{ display: "flex", gap: 10 }}>
          {e.nodos.map((n) => (
            <div key={n.etiqueta} style={{ flex: 1, display: "flex", borderRadius: 10, padding: "9px 14px", fontFamily: "Texto", fontSize: 21, color: i % 2 ? C.tinta : C.papel, background: i % 2 ? C.durazno : C.tinta }}>
              {n.etiqueta}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Tarjeta social de un proyecto: nombre y resumen a la izquierda, su imagen inclinada sobre la franja durazno y la firma con la cara del personaje. */
export async function renderProjectOgImage(locale: Locale, id: string) {
  const p = getPortfolio(locale).projects.find((x) => x.id === id)!;
  const origen = p.image ?? p.ilustracion;
  const imagen = origen ? await imagenPng(path.join(process.cwd(), "public", origen.src.replace(/^\//, "")), 540, 420) : null;
  const cara = await imagenPng(path.join(process.cwd(), "app", "icon.png"), 64, 64);
  const larga = Math.max(...p.name.split(" ").map((w) => w.length));
  const cuerpo = Math.min(104, Math.floor(540 / (larga * 0.63)));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.agua, position: "relative", color: C.tinta }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="760,0 1200,0 1200,630 610,630" fill={C.durazno} />
        </svg>
        <div style={{ position: "absolute", left: 600, top: 0, width: 580, height: 630, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", transform: "rotate(3deg)", borderRadius: 14, boxShadow: "0 22px 44px rgba(20,38,77,0.34)" }}>
            {imagen ? (
              // eslint-disable-next-line @next/next/no-img-element -- Satori, sin next/image.
              <img src={imagen.src} width={imagen.width} height={imagen.height} style={{ borderRadius: 14 }} alt="" />
            ) : (
              p.esquema && <EsquemaOg esquema={p.esquema} />
            )}
          </div>
        </div>
        <div style={{ position: "absolute", left: 60, top: 62, width: 530, display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Titular", fontSize: cuerpo, lineHeight: 0.92, textTransform: "uppercase" }}>{p.name}</div>
          <div style={{ fontFamily: "Texto", fontSize: 28, lineHeight: 1.35, marginTop: 26, width: 480 }}>{p.summary}</div>
        </div>
        <div style={{ position: "absolute", left: 60, bottom: 44, display: "flex", alignItems: "center", gap: 16, fontFamily: "Texto", fontSize: 23 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori, sin next/image. */}
          <img src={cara.src} width={64} height={64} alt="" />
          {NAME}
        </div>
      </div>
    ),
    { ...ogSize, fonts: fuentes() },
  );
}
