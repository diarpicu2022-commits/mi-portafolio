import type { Locale } from "@/data/portfolio";

/** Textos de la hoja de vida (anexo 2026-12-23, §23). Una página, solo hechos con fuente. Sin cédula, teléfono ni dirección. */
export type Puesto = { cargo: string; lugar: string; periodo: string; logros: string[] };
export type TextosCv = {
  oficio: string; ciudad: string; perfil: string; experiencia: Puesto[];
  proyectos: { id: string; texto: string }[];
  formacion: { titulo: string; lugar: string; periodo: string; detalle?: string }[];
  reconocimientos: string[]; habilidades: [string, string][]; cursos: string; idiomas: string;
  titulos: Record<"perfil" | "experiencia" | "proyectos" | "formacion" | "reconocimientos" | "habilidades" | "cursos" | "idiomas", string>;
  portafolio: string; codigo: string;
};

export const cv: Record<Locale, TextosCv> = {
  es: {
    oficio: "Ingeniero electrónico y estudiante de Ingeniería de Software",
    ciudad: "Pasto, Colombia",
    titulos: { perfil: "Perfil", experiencia: "Experiencia", proyectos: "Proyectos", formacion: "Formación", reconocimientos: "Reconocimientos", habilidades: "Habilidades", cursos: "Cursos", idiomas: "Idiomas" },
    portafolio: "Portafolio",
    codigo: "Código",
    perfil: "Me gradué de Ingeniería Electrónica en la Universidad de Nariño, con trabajo de grado Meritorio. Hago sistemas completos, desde el sensor y la tarjeta hasta la app o la página donde se ven los datos. Busco trabajo y proyectos donde se necesiten electrónica y software.",
    experiencia: [
      { cargo: "Pasante de ingeniería", lugar: "Centro de Innovación Social de Nariño (CISNA), Gobernación de Nariño", periodo: "may 2026 a oct 2026", logros: [
        "Diseñé y construí un secador de café solar-eléctrico con control automático en ESP32.",
        "El café se secó un 12 % más rápido que al aire libre, en un ensayo de 221 horas con cerca de 139.800 lecturas.",
        "Bajé de 42,6 h a 7,6 h el error mediano al pronosticar cuándo retirar el café.",
      ] },
      { cargo: "Pasante de ingeniería", lugar: "Subsecretaría de Innovación, Gobernación de Nariño", periodo: "jul 2025 a dic 2025", logros: [
        "Diseñé en Autodesk Inventor la carcasa de un medidor de nutrientes del suelo (NPK) y la imprimí en 3D.",
        "Reparé su tarjeta, cambié la pantalla OLED y arreglé la conexión del GPS.",
        "Hice su página web con panel de datos, manual, formulario de solicitud y roles de usuario.",
      ] },
      { cargo: "Monitor del noticiero", lugar: "Pasto Noticias, Universidad de Nariño", periodo: "2024 a dic 2026", logros: [
        "Hice tres plantillas editables para redes y transmisión, y el fondo animado en 4K del estudio.",
      ] },
      { cargo: "Monitor de televisión", lugar: "CECUN, Universidad de Nariño", periodo: "jun 2023 a dic 2026", logros: [
        "Grabé notas, edité capítulos del programa Chaski y animé su cabezote de 2026.",
      ] },
    ],
    proyectos: [
      { id: "siscan", texto: "App móvil del secador de café, conectada al ESP32 que lo controla." },
      { id: "agropulse", texto: "Monitoreo de invernaderos con firmware, API y panel web. Acciona bomba, ventilador, calefactor y puerta." },
      { id: "notascan", texto: "Sistema de notas en el que la IA lee la calificación escrita a mano y el docente la verifica." },
      { id: "campuswatch", texto: "Agenda para Android y reloj Wear OS, con los datos cifrados." },
    ],
    formacion: [
      { titulo: "Ingeniería Electrónica", lugar: "Universidad de Nariño", periodo: "2021 a 2026", detalle: "Énfasis en automatización y control. Grado el 18 de diciembre de 2026." },
      { titulo: "Ingeniería de Software, en curso", lugar: "Universidad Cooperativa de Colombia", periodo: "sexto semestre desde feb 2027" },
      { titulo: "Técnico en Soporte, Sistemas e Informática", lugar: "INETCOL", periodo: "2022" },
      { titulo: "Técnico en Producción de Cafés Especiales", lugar: "SENA, Regional Nariño", periodo: "2020" },
    ],
    reconocimientos: [
      "Trabajo de grado Meritorio, Universidad de Nariño, 2026.",
      "Gestión Social del Conocimiento y Mención Especial en Innovación Social y Metodología, Gala de Interacción Social de la Universidad de Nariño, 9 de diciembre de 2026.",
    ],
    habilidades: [
      ["Electrónica", "ESP32, Arduino, I²C, PWM, sensores y actuadores, PCB, MATLAB, Simulink, Autodesk Inventor, impresión 3D"],
      ["Lenguajes", "C/C++, Python, Java, TypeScript, JavaScript, Kotlin, Dart"],
      ["Software", "React, Next.js, Flutter, Jetpack Compose, Spring Boot, NestJS, FastAPI, PostgreSQL, MongoDB, Docker, Git"],
      ["Video y diseño", "Premiere Pro, After Effects, Photoshop"],
    ],
    cursos: "Python y análisis de datos, Universidad de Nariño, 40 horas, 2024. Fotografía digital, SENA, 40 horas, 2020.",
    idiomas: "Español nativo. Inglés, prueba de eficiencia aprobada en la Universidad de Nariño, 2024.",
  },
  en: {
    oficio: "Electronic engineer and Software Engineering student",
    ciudad: "Pasto, Colombia",
    titulos: { perfil: "Profile", experiencia: "Experience", proyectos: "Projects", formacion: "Education", reconocimientos: "Awards", habilidades: "Skills", cursos: "Courses", idiomas: "Languages" },
    portafolio: "Portfolio",
    codigo: "Code",
    perfil: "I graduated in Electronic Engineering from Universidad de Nariño, with a degree project graded Meritorious. I build complete systems, from the sensor and the board to the app or web page where the data is seen. I am looking for work and projects that need both electronics and software.",
    experiencia: [
      { cargo: "Engineering intern", lugar: "Nariño Social Innovation Center (CISNA), Government of Nariño", periodo: "May 2026 to Oct 2026", logros: [
        "Designed and built a solar-electric coffee dryer with automatic control on an ESP32.",
        "Coffee dried 12% faster than in open air, in a 221-hour trial with about 139,800 readings.",
        "Cut the median error when forecasting when the coffee is dry from 42.6 h to 7.6 h.",
      ] },
      { cargo: "Engineering intern", lugar: "Innovation Office, Government of Nariño", periodo: "Jul 2025 to Dec 2025", logros: [
        "Designed the enclosure of a soil nutrient meter (NPK) in Autodesk Inventor and 3D printed it.",
        "Repaired its board, replaced the OLED screen and fixed the GPS connection.",
        "Built its web page with a data dashboard, manual, request form and user roles.",
      ] },
      { cargo: "Newsroom student assistant", lugar: "Pasto Noticias, Universidad de Nariño", periodo: "2024 to Dec 2026", logros: [
        "Made three editable templates for social media and broadcast, and the studio's 4K animated background.",
      ] },
      { cargo: "Television student assistant", lugar: "CECUN, Universidad de Nariño", periodo: "Jun 2023 to Dec 2026", logros: [
        "Shot stories, edited episodes of the show Chaski and animated its 2026 opening.",
      ] },
    ],
    proyectos: [
      { id: "siscan", texto: "Mobile app for the coffee dryer, connected to the ESP32 that controls it." },
      { id: "agropulse", texto: "Greenhouse monitoring with firmware, API and web dashboard. Drives the pump, fan, heater and door." },
      { id: "notascan", texto: "Grading system where AI reads the handwritten grade and the teacher verifies it." },
      { id: "campuswatch", texto: "Planner for Android and Wear OS watches, with encrypted data." },
    ],
    formacion: [
      { titulo: "Electronic Engineering", lugar: "Universidad de Nariño", periodo: "2021 to 2026", detalle: "Focus on automation and control. Graduated on December 18, 2026." },
      { titulo: "Software Engineering, in progress", lugar: "Universidad Cooperativa de Colombia", periodo: "sixth semester from Feb 2027" },
      { titulo: "Technician in IT Support and Systems", lugar: "INETCOL", periodo: "2022" },
      { titulo: "Technician in Specialty Coffee Production", lugar: "SENA, Nariño", periodo: "2020" },
    ],
    reconocimientos: [
      "Degree project graded Meritorious, Universidad de Nariño, 2026.",
      "Social Management of Knowledge award and Special Mention for Social Innovation and Methodology, Universidad de Nariño Social Interaction Gala, December 9, 2026.",
    ],
    habilidades: [
      ["Electronics", "ESP32, Arduino, I²C, PWM, sensors and actuators, PCB, MATLAB, Simulink, Autodesk Inventor, 3D printing"],
      ["Languages", "C/C++, Python, Java, TypeScript, JavaScript, Kotlin, Dart"],
      ["Software", "React, Next.js, Flutter, Jetpack Compose, Spring Boot, NestJS, FastAPI, PostgreSQL, MongoDB, Docker, Git"],
      ["Video and design", "Premiere Pro, After Effects, Photoshop"],
    ],
    cursos: "Python and data analysis, Universidad de Nariño, 40 hours, 2024. Digital photography, SENA, 40 hours, 2020.",
    idiomas: "Native Spanish. English proficiency requirement passed at Universidad de Nariño, 2024.",
  },
};
