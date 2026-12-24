import { Anybody, Kolker_Brush, Zen_Kaku_Gothic_New } from "next/font/google";

// Enmienda del 24-12-2026. Anybody va de muy estrecha a muy ancha con un solo archivo, y Zen Kaku Gothic New sigue en el texto.
const anybody = Anybody({ variable: "--font-anybody", axes: ["wdth"], subsets: ["latin", "latin-ext"] });
const zen = Zen_Kaku_Gothic_New({ variable: "--font-zen", weight: ["500", "700"], subsets: ["latin", "latin-ext"] });
// Solo para la firma del encabezado.
const kolker = Kolker_Brush({ variable: "--font-firma", weight: "400", subsets: ["latin"] });

export const clasesFuentesCamino = `${anybody.variable} ${zen.variable} ${kolker.variable}`;
