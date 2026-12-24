import type { Locale } from "@/data/portfolio";

export const NOMBRE = "Diego Armando Pinta Cuasquen";

/** Textos de la dirección «El camino» (anexo 2026-12-23). Cada clave existe en los dos idiomas. */
export const caminoPath: Record<Locale, string> = { es: "/camino", en: "/en/camino" };

export const textosCamino = {
  es: {
    titulo: ["Del sensor", "a la interfaz"],
    // Ancho de cada línea (eje wdth) para que las dos midan lo mismo, en computador y en celular.
    anchos: [[76.6, 60.6], [66, 52.8]],
    intro: "Hago electrónica y software. Busco trabajo y proyectos donde se necesiten las dos cosas.",
    escribeme: "Escríbeme",
    cv: "Descargar CV",
    otroIdioma: "English",
    tema: "Cambiar entre día y noche",
    nav: "Principal",
    descripcion: "Portafolio de Diego Pinta, ingeniería electrónica y de software.",
    estudios: {
      titulo: ["Café antes", "que circuitos"],
      intro: "Mis estudios empezaron en el SENA, con cafés especiales. Después vinieron los sistemas y dos ingenierías.",
      tomos: [
        { ano: "2020", lomo: "Café", titulo: "Producción de cafés especiales", lugar: "Técnico, SENA Regional Nariño", texto: "Aprendí el proceso del grano, desde la mata hasta el secado. Años después construí un secador.", alt: "Cafetal con granos verdes." },
        { ano: "2022", lomo: "Sistemas", titulo: "Soporte, sistemas e informática", lugar: "Técnico, INETCOL", texto: "Cuatro semestres de formación técnica en equipos y sistemas.", alt: "" },
        { ano: "2025", lomo: "Electrónica", titulo: "Ingeniería Electrónica", lugar: "Universidad de Nariño, 2021 a 2025", texto: "Profundicé en automatización y control. Mi trabajo de grado, el secador de café, fue aprobado como Meritorio.", alt: "Tarjeta electrónica con dos módulos ESP32 montados." },
        { ano: "Hoy", lomo: "Software", titulo: "Ingeniería de Software", lugar: "Universidad Cooperativa de Colombia, en curso", texto: "Estudio patrones, estructuras de datos, diseño de interfaces y desarrollo web.", alt: "Pantallas de CampusWatch, una agenda para el reloj." },
      ],
    },
    trabajo: {
      titulo: ["Dónde he", "trabajado"],
      ver: "Ver",
      reproducir: "Reproducir el video",
      pausar: "Pausar el video",
      creditos: "Créditos de las fotos",
      sitios: [
        { ano: "2023", corto: "Televisión", titulo: "Televisión universitaria", lugar: "Monitor en el CECUN, Universidad de Nariño", fechas: "Junio de 2023 a hoy", texto: "Grabo notas en campo y edito Chaski, el programa de la universidad. También hice su cabezote de 2026.", alt: "Cabezote 2026 de Chaski, con el logo sobre figuras de colores." },
        { ano: "2025", corto: "Gobernación", titulo: "Gobernación de Nariño", lugar: "Pasante de ingeniería", fechas: "Julio de 2025 a octubre de 2026", texto: "Diseñé la caja del sensor de suelo NPK, reparé su tarjeta y armé su página web. Después construí el secador de café.", alt: "Modelo 3D de la caja que diseñé para el sensor NPK, con seis patas de conexión.", altFoto: "Sensor NPK terminado, con la pantalla encendida." },
        { ano: "2026", corto: "Noticias", titulo: "Pasto Noticias", lugar: "Monitor de diseño y animación", fechas: "Octubre de 2026 a hoy", texto: "Diseñé plantillas editables para redes y transmisión, y el fondo animado para la pantalla del estudio.", alt: "Fondo vertical animado con el logo de Pasto Noticias y fotos de la ciudad.", altFoto: "Plantilla horizontal de noticia en azul y rojo.", altFoto2: "Plantilla cuadrada de noticia con resumen y puntos clave." },
      ],
    },
    productos: {
      titulo: ["Productos", "desarrollados"],
      intro: "Una app para colegios, un videojuego, una agenda con reloj, un sistema para televisores y un portal de buses.",
      ver: "Ver el proyecto",
      lista: [
        { nombre: "NotaScan", texto: "Lee con IA la nota escrita en el examen de papel. El docente la revisa y el sistema la guarda.", alt: "Panel del docente con las evaluaciones por revisar." },
        { nombre: "Ecos de la Tierra", texto: "Juego de rol en pixel art hecho entre dos. Cada combate se gana curando el paisaje.", alt: "Mapa de la cuenca, primero seca y después con bosque y agua." },
        { nombre: "CampusWatch", texto: "Avisa cuándo salir para llegar a clase o al trabajo. Funciona en el celular y en el reloj, con los datos cifrados.", alt: "Aviso de salida en el celular y en el reloj." },
        { nombre: "Señal Digital", texto: "Los televisores de un local muestran lo que se les manda desde el celular, sin Internet.", alt: "Televisor con la promoción de un almuerzo y el celular que la controla." },
        { nombre: "SETPasto+", texto: "Propuesta de rediseño para el portal de buses de Pasto, con textos claros y en cuatro idiomas.", alt: "Portada del portal con el buscador de rutas." },
      ],
      otrosTitulo: "También hice",
      otros: [
        ["agropulse", "AgroPulse", "Invernadero con sensores"],
        ["hidromon", "HidroMon", "API de humedad para cultivos"],
        ["harmonia", "Harmonia", "Música con IA"],
        ["proxy-ia", "Proxy IA", "Control de uso de modelos"],
        ["ecovolt", "EcoVolt", "Panel de energía solar"],
        ["tower-defense", "Tower Defense", "Juego con patrón Decorator"],
      ],
    },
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
    intro: "I work in electronics and software. I'm looking for jobs and projects that need both.",
    escribeme: "Write to me",
    cv: "Download CV",
    otroIdioma: "Español",
    tema: "Switch between day and night",
    nav: "Main",
    descripcion: "Portfolio of Diego Pinta, electronic and software engineering.",
    estudios: {
      titulo: ["Coffee before", "circuits"],
      intro: "My studies began at SENA, with specialty coffee. Then came IT support and two engineering degrees.",
      tomos: [
        { ano: "2020", lomo: "Coffee", titulo: "Specialty coffee production", lugar: "Technician, SENA Nariño", texto: "I learned how the bean is processed, from the plant to the drying bed. Years later I built a dryer.", alt: "Coffee plants with green cherries." },
        { ano: "2022", lomo: "Systems", titulo: "IT support and systems", lugar: "Technician, INETCOL", texto: "Four semesters of technical training in computers and systems.", alt: "" },
        { ano: "2025", lomo: "Electronics", titulo: "Electronic Engineering", lugar: "Universidad de Nariño, 2021 to 2025", texto: "I specialized in automation and control. My degree project, the coffee dryer, was graded Meritorious.", alt: "Circuit board with two ESP32 modules mounted." },
        { ano: "Now", lomo: "Software", titulo: "Software Engineering", lugar: "Universidad Cooperativa de Colombia, in progress", texto: "I study patterns, data structures, interface design and web development.", alt: "CampusWatch screens, a schedule for the watch." },
      ],
    },
    trabajo: {
      titulo: ["Where I", "have worked"],
      ver: "See",
      reproducir: "Play the video",
      pausar: "Pause the video",
      creditos: "Photo credits",
      sitios: [
        { ano: "2023", corto: "Television", titulo: "University television", lugar: "Assistant at CECUN, Universidad de Nariño", fechas: "June 2023 to today", texto: "I shoot field stories and edit Chaski, the university's show. I also made its 2026 opening.", alt: "2026 Chaski opening, with the logo over colorful shapes." },
        { ano: "2025", corto: "Government", titulo: "Government of Nariño", lugar: "Engineering intern", fechas: "July 2025 to October 2026", texto: "I designed the case of the NPK soil sensor, repaired its board and built its web page. Then I built the coffee dryer.", alt: "3D model of the case I designed for the NPK sensor, with six connection legs.", altFoto: "Finished NPK sensor with its screen on." },
        { ano: "2026", corto: "News", titulo: "Pasto Noticias", lugar: "Design and animation assistant", fechas: "October 2026 to today", texto: "I designed editable templates for social media and broadcast, and the animated background for the studio screen.", alt: "Animated vertical background with the Pasto Noticias logo and city photos.", altFoto: "Horizontal news template in blue and red.", altFoto2: "Square news template with a summary and key points." },
      ],
    },
    productos: {
      titulo: ["Products", "I have built"],
      intro: "A school app, a video game, a planner with a watch, a system for TVs and a bus portal.",
      ver: "See the project",
      lista: [
        { nombre: "NotaScan", texto: "AI reads the grade written on the paper exam. The teacher checks it and the system stores it.", alt: "Teacher dashboard with the assessments to review." },
        { nombre: "Ecos de la Tierra", texto: "A pixel art role-playing game made by two people. You win each fight by healing the land.", alt: "Map of the basin, first dry and then with forest and water." },
        { nombre: "CampusWatch", texto: "It tells you when to leave for class or work. It runs on the phone and the watch, with encrypted data.", alt: "Departure alert on the phone and on the watch." },
        { nombre: "Señal Digital", texto: "The TVs in a restaurant or shop show whatever you send from your phone, with no Internet.", alt: "TV showing a lunch offer and the phone that controls it." },
        { nombre: "SETPasto+", texto: "A redesign proposal for the Pasto bus portal, with clear writing in four languages.", alt: "Portal home page with the route search." },
      ],
      otrosTitulo: "I also made",
      otros: [
        ["agropulse", "AgroPulse", "Greenhouse with sensors"],
        ["hidromon", "HidroMon", "Humidity API for crops"],
        ["harmonia", "Harmonia", "Music with AI"],
        ["proxy-ia", "Proxy IA", "Usage control for AI models"],
        ["ecovolt", "EcoVolt", "Solar energy dashboard"],
        ["tower-defense", "Tower Defense", "Game using the Decorator pattern"],
      ],
    },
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
