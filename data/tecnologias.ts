import type { Locale } from "@/data/portfolio";

/**
 * Tecnologías con el proyecto donde se usó cada una. Sale de las dependencias de cada repositorio, no de memoria.
 * `en` lista ids de data/projects.ts (enlazan al caso de estudio) o claves de `otros`.
 */
export const otros: Record<string, Record<Locale, string>> = {
  senal: { es: "Señal Digital", en: "Señal Digital" },
  pasto: { es: "Pasto Noticias", en: "Pasto Noticias" },
  sitio: { es: "este portafolio", en: "this portfolio" },
  npk: { es: "el sensor NPK", en: "the NPK sensor" },
  chaski: { es: "Chaski", en: "Chaski" },
  carrera: { es: "la carrera de Electrónica", en: "my Electronics degree" },
};

type Tec = { nombre: string; icono?: string; en: string[] };

export const cajas: { titulo: Record<Locale, string>; items: Tec[] }[] = [
  {
    titulo: { es: "Lenguajes", en: "Languages" },
    items: [
      { nombre: "TypeScript", icono: "siTypescript", en: ["notascan", "agropulse", "harmonia", "hidromon", "sitio"] },
      { nombre: "JavaScript", icono: "siJavascript", en: ["setpasto", "proxy-ia"] },
      { nombre: "Java", icono: "siOpenjdk", en: ["agropulse", "proxy-ia", "tower-defense"] },
      { nombre: "Kotlin", icono: "siKotlin", en: ["campuswatch", "senal"] },
      { nombre: "Python", icono: "siPython", en: ["ecovolt", "ecos"] },
      { nombre: "Dart", icono: "siDart", en: ["siscan", "pasto"] },
      { nombre: "C++", icono: "siCplusplus", en: ["agropulse"] },
      { nombre: "GDScript", icono: "siGodotengine", en: ["ecos"] },
    ],
  },
  {
    titulo: { es: "Web", en: "Web" },
    items: [
      { nombre: "React", icono: "siReact", en: ["notascan", "agropulse", "harmonia", "proxy-ia", "sitio"] },
      { nombre: "Next.js", icono: "siNextdotjs", en: ["sitio"] },
      { nombre: "Tailwind CSS", icono: "siTailwindcss", en: ["notascan", "setpasto", "senal", "sitio"] },
      { nombre: "Vite", icono: "siVite", en: ["harmonia", "agropulse", "proxy-ia"] },
      { nombre: "Three.js", icono: "siThreedotjs", en: ["agropulse"] },
      { nombre: "GSAP", icono: "siGsap", en: ["agropulse"] },
    ],
  },
  {
    titulo: { es: "Electrónica", en: "Electronics" },
    items: [
      { nombre: "ESP32", icono: "siEspressif", en: ["siscan", "agropulse"] },
      { nombre: "Arduino", icono: "siArduino", en: ["agropulse"] },
      { nombre: "PlatformIO", icono: "siPlatformio", en: ["agropulse"] },
      { nombre: "MATLAB", en: ["carrera"] },
      { nombre: "Simulink", en: ["carrera"] },
    ],
  },
  {
    titulo: { es: "Servidor", en: "Server" },
    items: [
      { nombre: "Spring Boot", icono: "siSpringboot", en: ["agropulse", "proxy-ia"] },
      { nombre: "NestJS", icono: "siNestjs", en: ["hidromon"] },
      { nombre: "Express", icono: "siExpress", en: ["harmonia", "setpasto"] },
      { nombre: "FastAPI", icono: "siFastapi", en: ["ecovolt"] },
      { nombre: "Ktor", icono: "siKtor", en: ["senal"] },
    ],
  },
  {
    titulo: { es: "Datos", en: "Data" },
    items: [
      { nombre: "PostgreSQL", icono: "siPostgresql", en: ["hidromon", "agropulse"] },
      { nombre: "Supabase", icono: "siSupabase", en: ["agropulse"] },
      { nombre: "MongoDB", icono: "siMongodb", en: ["harmonia"] },
      { nombre: "Redis", icono: "siRedis", en: ["harmonia"] },
      { nombre: "SQLite", icono: "siSqlite", en: ["campuswatch", "agropulse"] },
    ],
  },
  {
    titulo: { es: "Apps y juegos", en: "Apps and games" },
    items: [
      { nombre: "Flutter", icono: "siFlutter", en: ["siscan", "pasto"] },
      { nombre: "Jetpack Compose", icono: "siJetpackcompose", en: ["campuswatch", "senal"] },
      { nombre: "Wear OS", icono: "siWearos", en: ["campuswatch"] },
      { nombre: "Tauri", icono: "siTauri", en: ["notascan"] },
      { nombre: "Godot", icono: "siGodotengine", en: ["ecos"] },
    ],
  },
  {
    titulo: { es: "Video y diseño", en: "Video and design" },
    items: [
      { nombre: "Photoshop", en: ["pasto", "chaski"] },
      { nombre: "After Effects", en: ["chaski"] },
      { nombre: "Premiere Pro", en: ["chaski"] },
      { nombre: "Remotion", en: ["pasto"] },
      { nombre: "Autodesk Inventor", icono: "siAutodesk", en: ["npk"] },
    ],
  },
  {
    titulo: { es: "Despliegue", en: "Deployment" },
    items: [
      { nombre: "Docker", icono: "siDocker", en: ["agropulse", "proxy-ia"] },
      { nombre: "Vercel", icono: "siVercel", en: ["sitio", "pasto"] },
      { nombre: "GitHub", icono: "siGithub", en: ["sitio", "siscan", "ecos", "agropulse"] },
    ],
  },
];
