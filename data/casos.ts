import type { Locale } from "@/data/portfolio";

/** Frase con la que abre cada página de proyecto. Dice en qué quedó, antes de contar cómo se hizo. */
export const resultados: Record<Locale, Record<string, string>> = {
  es: {
    siscan: "Un secador de café que controla el calor por sí solo. Lo probé en campo con un ensayo de 221 horas.",
    ecos: "Seis combates jugables donde se gana curando el paisaje.",
    notascan: "La nota pasa del examen en papel al sistema, y el docente siempre la revisa antes de guardarla.",
    campuswatch: "Una agenda para el teléfono y el reloj, con los datos cifrados y sin copia en la nube.",
    setpasto: "Una propuesta de portal de buses con textos claros y en cuatro idiomas.",
    agropulse: "Un invernadero que se mide solo y prende la bomba, el ventilador o el calefactor cuando hace falta.",
    hidromon: "Una API que avisa cuando la humedad de un cultivo se sale del rango.",
    harmonia: "Un reproductor de música con cuentas de usuario y funciones de IA.",
    "proxy-ia": "Un servicio de IA que revisa la cuota antes de gastar en el modelo.",
    ecovolt: "El estado de los paneles solares, las baterías y las alertas en un mismo panel.",
    "tower-defense": "Un juego en el navegador donde cada mejora se apila sobre la torre.",
  },
  en: {
    siscan: "A coffee dryer that controls its own heat. I tested it in the field with a 221-hour trial.",
    ecos: "Six playable battles that you win by healing the landscape.",
    notascan: "Grades go from the paper exam to the system, and the teacher always checks them before saving.",
    campuswatch: "A planner for the phone and the watch, with encrypted data and no cloud copy.",
    setpasto: "A proposal for a bus portal with clear texts in four languages.",
    agropulse: "A greenhouse that measures itself and turns on the pump, the fan or the heater when needed.",
    hidromon: "An API that warns you when a crop's humidity goes out of range.",
    harmonia: "A music player with user accounts and AI features.",
    "proxy-ia": "An AI service that checks the quota before spending on the model.",
    ecovolt: "Solar panels, batteries and alerts on the same dashboard.",
    "tower-defense": "A browser game where every upgrade stacks on top of the tower.",
  },
};

export const textosCaso = {
  es: { volver: "Todos los proyectos", resultado: "Resultado", reto: "El reto", camino: "Cómo lo resolví", vistas: "Así se ve", armado: "Cómo está armado", tecnologias: "Tecnologías y código", siguiente: "Siguiente proyecto", ilustracion: "Ilustración", ampliar: "Ver en grande", cerrar: "Cerrar", anterior: "Anterior", proxima: "Siguiente", luego: "luego", cargo: "Mi trabajo", ano: "Año", estado: "Estado", altGabinete: "Gabinete del secador con su pantalla táctil, montado en la caseta." },
  en: { volver: "All projects", resultado: "Outcome", reto: "The challenge", camino: "How I solved it", vistas: "What it looks like", armado: "How it is built", tecnologias: "Stack and code", siguiente: "Next project", ilustracion: "Illustration", ampliar: "View large", cerrar: "Close", anterior: "Previous", proxima: "Next", luego: "then", cargo: "My work", ano: "Year", estado: "Status", altGabinete: "Dryer control cabinet with its touch screen, mounted in the drying shed." },
} as const;
