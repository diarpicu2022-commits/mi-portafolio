import type { Locale } from "@/data/portfolio";

/** Textos de la dirección «El camino» (anexo 2026-12-23). Cada clave existe en los dos idiomas. */
export const caminoPath: Record<Locale, string> = { es: "/camino", en: "/en/camino" };

export const textosCamino = {
  es: {
    titulo: ["Del sensor", "a la interfaz"],
    // Ancho de cada línea (eje wdth) para que las dos midan lo mismo, en computador y en celular.
    anchos: [[76.6, 60.6], [66, 52.8]],
    intro: "Soy Diego Pinta. Diseño el circuito, escribo el firmware y construyo la interfaz para quien la va a usar.",
    escribeme: "Escríbeme",
    cv: "Descargar CV",
    otroIdioma: "English",
    tema: "Cambiar entre día y noche",
    nav: "Principal",
    descripcion: "Portafolio de Diego Pinta, ingeniería electrónica y de software.",
    historia: {
      titulo: ["El café", "se seca", "con datos"],
      anchos: [112, 104, 78],
      intro: "Mi trabajo de grado es un secador solar y eléctrico para café. Diseñé la tarjeta, el gabinete y la aplicación.",
      acercar: "Acercar la foto",
      alejar: "Alejar la foto",
      verProyecto: "Ver el proyecto",
      cafe: { palabra: "Grano", titulo: "Entra húmedo", texto: "El café pergamino se extiende en la cama y los sensores miden el calor por debajo y por encima.", alt: "Cama de café pergamino dentro del secador, con dos lámparas de calor colgadas." },
      tarjeta: { palabra: "Tarjeta", titulo: "La tarjeta decide", texto: "La diseñé para este secador. Lee los sensores y maneja el calor.", alt: "Tarjeta electrónica verde con dos módulos ESP32, conectores blancos y borneras azules.", datos: [["2", "módulos ESP32"], ["6", "entradas para DHT"], ["3", "salidas de potencia"]] },
      gabinete: { palabra: "Gabinete", titulo: "Todo queda a la vista", texto: "La pantalla muestra cada zona del secador. Si se pasa de calor, apaga el calefactor.", alt: "Gabinete azul y blanco de SISCAN montado en el secador, con la pantalla encendida." },
      app: { palabra: "SISCAN", titulo: "Y llega al celular", texto: "La aplicación dice cuánta humedad tiene el lote y cuándo está listo.", alt: "Aplicación SISCAN con un lote terminado en 10,6 % de humedad." },
    },
  },
  en: {
    titulo: ["From sensor", "to interface"],
    anchos: [[64.2, 50], [67.9, 54]],
    intro: "I'm Diego Pinta. I design the circuit, write the firmware and build the interface for whoever will use it.",
    escribeme: "Write to me",
    cv: "Download CV",
    otroIdioma: "Español",
    tema: "Switch between day and night",
    nav: "Main",
    descripcion: "Portfolio of Diego Pinta, electronic and software engineering.",
    historia: {
      titulo: ["Coffee", "dried", "with data"],
      anchos: [112, 150, 86],
      intro: "My degree project is a solar and electric dryer for coffee. I designed the board, the cabinet and the app.",
      acercar: "Zoom in",
      alejar: "Zoom out",
      verProyecto: "See the project",
      cafe: { palabra: "Beans", titulo: "They go in wet", texto: "Parchment coffee is spread on the bed while sensors measure the heat below and above it.", alt: "Bed of parchment coffee inside the dryer, with two heat lamps hanging above." },
      tarjeta: { palabra: "Board", titulo: "The board decides", texto: "I designed it for this dryer. It reads the sensors and drives the heat.", alt: "Green circuit board with two ESP32 modules, white connectors and blue terminals.", datos: [["2", "ESP32 modules"], ["6", "DHT inputs"], ["3", "power outputs"]] },
      gabinete: { palabra: "Cabinet", titulo: "Everything in sight", texto: "The screen shows every zone of the dryer. If it gets too hot, it cuts the heater.", alt: "Blue and white SISCAN cabinet mounted on the dryer, with its screen on." },
      app: { palabra: "SISCAN", titulo: "And reaches the phone", texto: "The app tells how much moisture the batch holds and when it is ready.", alt: "SISCAN app in Spanish with a finished batch at 10.6% moisture." },
    },
  },
} as const satisfies Record<Locale, unknown>;
