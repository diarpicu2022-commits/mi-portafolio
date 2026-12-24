import type { Locale } from "@/data/portfolio";

/** Textos de la dirección «El camino» (anexo 2026-12-23). Cada clave existe en los dos idiomas. */
export const caminoPath: Record<Locale, string> = { es: "/camino", en: "/en/camino" };

export const textosCamino = {
  es: {
    titulo: ["Del sensor", "a la interfaz."],
    intro: "Soy Diego Pinta. Diseño el circuito, escribo el firmware y construyo la interfaz para quien la va a usar.",
    escribeme: "Escríbeme",
    cv: "Descargar CV",
    otroIdioma: "English",
    tema: "Cambiar entre día y noche",
    nav: "Principal",
    descripcion: "Portafolio de Diego Pinta, ingeniería electrónica y de software.",
    historia: {
      titulo: "Un secador de café, contado en viñetas",
      intro: "Es mi trabajo de grado. Toca una viñeta y el dibujo se vuelve la foto real.",
      verFoto: "Ver la foto real",
      verDibujo: "Volver al dibujo",
      verProyecto: "Ver el proyecto",
      vinetas: [
        { id: "cafe", titulo: "El grano entra húmedo.", texto: "Los sensores miden el calor debajo y encima de la cama.", alt: "Cama de café pergamino secándose dentro del secador, con dos lámparas de calor.", ancho: 1000, alto: 538, onomatopeya: "ジリジリ" },
        { id: "tarjeta", titulo: "La tarjeta lee y controla.", texto: "Dos ESP32 en una placa que diseñé para este secador.", alt: "Tarjeta electrónica verde con dos módulos ESP32 y borneras azules.", ancho: 1000, alto: 1394, onomatopeya: undefined },
        { id: "gabinete", titulo: "El gabinete responde.", texto: "Tiene pantalla propia y apaga el calefactor si se pasa de calor.", alt: "Diego Pinta junto al gabinete de control del secador.", ancho: 1100, alto: 1318, onomatopeya: "ピッ" },
        { id: "panel", titulo: "El dato llega a la pantalla.", texto: "SISCAN muestra la humedad del lote y dice cuándo está listo.", alt: "Panel de SISCAN con un lote en 10,6 % de humedad y su curva de secado.", ancho: 1008, alto: 682, onomatopeya: undefined },
      ],
    },
  },
  en: {
    titulo: ["From sensor", "to interface."],
    intro: "I'm Diego Pinta. I design the circuit, write the firmware and build the interface for whoever will use it.",
    escribeme: "Write to me",
    cv: "Download CV",
    otroIdioma: "Español",
    tema: "Switch between day and night",
    nav: "Main",
    descripcion: "Portfolio of Diego Pinta, electronic and software engineering.",
    historia: {
      titulo: "A coffee dryer, told in panels",
      intro: "It is my degree project. Tap a panel and the drawing turns into the real photo.",
      verFoto: "See the real photo",
      verDibujo: "Back to the drawing",
      verProyecto: "See the project",
      vinetas: [
        { id: "cafe", titulo: "The beans go in wet.", texto: "Sensors measure the heat below and above the bed.", alt: "Bed of parchment coffee drying inside the dryer, under two heat lamps.", ancho: 1000, alto: 538, onomatopeya: "ジリジリ" },
        { id: "tarjeta", titulo: "The board reads and controls.", texto: "Two ESP32 on a board I designed for this dryer.", alt: "Green circuit board with two ESP32 modules and blue terminals.", ancho: 1000, alto: 1394, onomatopeya: undefined },
        { id: "gabinete", titulo: "The cabinet responds.", texto: "It has its own screen and cuts the heater if it gets too hot.", alt: "Diego Pinta next to the control cabinet of the dryer.", ancho: 1100, alto: 1318, onomatopeya: "ピッ" },
        { id: "panel", titulo: "The data reaches the screen.", texto: "SISCAN shows the batch moisture and says when it is ready.", alt: "SISCAN dashboard with a batch at 10.6% moisture and its drying curve.", ancho: 1008, alto: 682, onomatopeya: undefined },
      ],
    },
  },
} as const satisfies Record<Locale, unknown>;
