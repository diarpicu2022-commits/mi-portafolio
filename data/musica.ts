import type { Locale } from "@/data/portfolio";

/** Piezas originales hechas con código (scripts/musica). `largo` es lo que dura el bucle en segundos y `bpm` el pulso con que baila el personaje. */
export type Pista = { id: string; archivo: string; bpm: number; largo: number; nombre: Record<Locale, string>; que: Record<Locale, string> };

export const pistas: Pista[] = [
  { id: "camino", archivo: "musica.mp3", bpm: 84, largo: (96 * 60) / 84, nombre: { es: "El camino", en: "The path" }, que: { es: "Koto y flauta, tranquila", en: "Koto and flute, calm" } },
  { id: "carnaval", archivo: "musica-carnaval.mp3", bpm: 104, largo: (96 * 60) / 104, nombre: { es: "Carnaval", en: "Carnival" }, que: { es: "Quena y bombo, para bailar", en: "Andean flute and drum, to dance" } },
  { id: "lluvia", archivo: "musica-lluvia.mp3", bpm: 74, largo: (96 * 60) / 74, nombre: { es: "Lluvia", en: "Rain" }, que: { es: "Lofi con piano, para leer", en: "Lofi with piano, to read" } },
  { id: "bits", archivo: "musica-bits.mp3", bpm: 120, largo: 64, nombre: { es: "Ocho bits", en: "Eight bits" }, que: { es: "Como en una consola vieja", en: "Like an old console" } },
];
