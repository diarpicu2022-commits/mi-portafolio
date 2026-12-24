import { Dela_Gothic_One, Zen_Kaku_Gothic_New } from "next/font/google";

// Contrato «El camino», cláusula de tipografía. Dela Gothic One para titulares y Zen Kaku Gothic New para el texto.
const dela = Dela_Gothic_One({ variable: "--font-dela", weight: "400", subsets: ["latin", "latin-ext"] });
const zen = Zen_Kaku_Gothic_New({ variable: "--font-zen", weight: ["500", "700"], subsets: ["latin", "latin-ext"] });

export const clasesFuentesCamino = `${dela.variable} ${zen.variable}`;
