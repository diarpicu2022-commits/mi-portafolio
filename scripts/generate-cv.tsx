/**
 * Genera los CV en español e inglés en public/ desde data/cv.ts y data/projects.ts.
 * Uso: npm run cv
 *
 * Una página y una sola columna, con el nombre en la primera línea y texto real, para que lo lean bien
 * una persona y un filtro automático. El dibujo solo decora la cabecera.
 * Fuentes: instancias estáticas de assets/fuentes (scripts/fuentes-estaticas.py).
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import { Document, Font, Image, Link, Page, Polygon, StyleSheet, Svg, Text, View, renderToFile } from "@react-pdf/renderer";

import { cv, type Puesto } from "../data/cv";
import { LINKEDIN_PROFILE, PORTFOLIO_URL, getPortfolio, locales, type Locale } from "../data/portfolio";

const recurso = (...ruta: string[]) => path.join(process.cwd(), "assets", ...ruta);
Font.register({ family: "Titular", src: recurso("fuentes", "Anybody-Titular.ttf"), fontWeight: 900 });
Font.register({
  family: "Zen",
  fonts: [
    { src: recurso("fuentes", "ZenKaku-Medium.ttf"), fontWeight: 500 },
    { src: recurso("fuentes", "ZenKaku-Bold.ttf"), fontWeight: 700 },
  ],
});
// Sin guiones automáticos: un filtro automático lee mejor las palabras enteras.
Font.registerHyphenationCallback((palabra) => [palabra]);

const C = { agua: "#7dc0bd", durazno: "#ffb872", tinta: "#14264d", tenue: "#40527a", papel: "#ffffff" };
const A4 = { ancho: 595.28, alto: 841.89 };
const M = 40;
const CABECERA = 152;
const personaje = { data: readFileSync(recurso("cv", "personaje.png")), format: "png" as const };

const s = StyleSheet.create({
  pagina: { backgroundColor: C.papel, color: C.tinta, fontFamily: "Zen", fontWeight: 500, fontSize: 9.4, lineHeight: 1.38, paddingHorizontal: M, paddingBottom: 22 },
  fondo: { position: "absolute", left: 0, top: 0 },
  personaje: { position: "absolute", right: 40, top: 6, width: 112 },
  cabecera: { height: CABECERA, paddingTop: 22, width: 400 },
  nombre: { fontFamily: "Titular", fontWeight: 900, fontSize: 31, lineHeight: 0.95, textTransform: "uppercase" },
  oficio: { fontWeight: 700, fontSize: 11, marginTop: 7 },
  contacto: { flexDirection: "row", flexWrap: "wrap", marginTop: 3 },
  enlace: { color: C.tinta, textDecoration: "underline" },
  separa: { marginRight: 12 },
  seccion: { marginTop: 10 },
  titulo: { fontFamily: "Titular", fontWeight: 900, fontSize: 13, lineHeight: 1, textTransform: "uppercase", marginBottom: 3.5 },
  puesto: { marginBottom: 4.5 },
  fila: { flexDirection: "row", justifyContent: "space-between" },
  negrita: { fontWeight: 700 },
  crece: { flex: 1, paddingRight: 12 },
  fecha: { color: C.tenue },
  logro: { flexDirection: "row", paddingLeft: 2 },
  vineta: { width: 9 },
});

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <View style={s.seccion}>
      <Text style={s.titulo}>{titulo}</Text>
      {children}
    </View>
  );
}

function PuestoCv({ p }: { p: Puesto }) {
  return (
    <View style={s.puesto} wrap={false}>
      <View style={s.fila}>
        <Text style={s.crece}><Text style={s.negrita}>{p.cargo}</Text>, {p.lugar}</Text>
        <Text style={s.fecha}>{p.periodo}</Text>
      </View>
      {p.logros.map((l) => (
        <View key={l} style={s.logro}>
          <Text style={s.vineta}>•</Text>
          <Text style={s.crece}>{l}</Text>
        </View>
      ))}
    </View>
  );
}

function Cv({ locale }: { locale: Locale }) {
  const t = cv[locale];
  const { identity, projects } = getPortfolio(locale);
  const porId = new Map(projects.map((p) => [p.id, p]));
  const portafolio = `${PORTFOLIO_URL}${locale === "es" ? "" : "/en"}`;
  const baja = CABECERA - 26;

  return (
    <Document title={`CV · ${identity.name}`} author={identity.name} subject={t.oficio} language={locale}>
      <Page size="A4" style={s.pagina}>
        <Svg style={s.fondo} width={A4.ancho} height={CABECERA}>
          <Polygon points={`0,0 ${A4.ancho},0 ${A4.ancho},${baja} 0,${CABECERA - 6}`} fill={C.agua} />
        </Svg>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- Image de react-pdf, solo decora. */}
        <Image src={personaje} style={s.personaje} />

        <View style={s.cabecera}>
          <Text style={s.nombre}>{identity.name}</Text>
          <Text style={s.oficio}>{t.oficio}</Text>
          <View style={s.contacto}>
            <Text style={s.separa}>{t.ciudad}</Text>
            <Link src={`mailto:${identity.email}`} style={[s.enlace, s.separa]}>{identity.email}</Link>
            <Link src={LINKEDIN_PROFILE} style={[s.enlace, s.separa]}>LinkedIn</Link>
            <Link src={identity.github} style={[s.enlace, s.separa]}>GitHub</Link>
            <Link src={portafolio} style={s.enlace}>{t.portafolio}</Link>
          </View>
        </View>

        <View style={{ marginTop: 4 }}><Text style={s.titulo}>{t.titulos.perfil}</Text><Text>{t.perfil}</Text></View>
        <Seccion titulo={t.titulos.experiencia}>{t.experiencia.map((p) => <PuestoCv key={p.lugar} p={p} />)}</Seccion>
        <Seccion titulo={t.titulos.proyectos}>
          {t.proyectos.map(({ id, texto }) => {
            const p = porId.get(id)!;
            return (
              <View key={id} style={s.fila}>
                <Text style={s.crece}><Text style={s.negrita}>{p.name}.</Text> {texto}</Text>
                <Link src={p.links[0].url} style={s.enlace}>{t.codigo}</Link>
              </View>
            );
          })}
        </Seccion>
        <Seccion titulo={t.titulos.formacion}>
          {t.formacion.map((f) => (
            <View key={f.titulo}>
              <View style={s.fila}>
                <Text style={s.crece}><Text style={s.negrita}>{f.titulo}</Text>. {f.lugar}</Text>
                <Text style={s.fecha}>{f.periodo}</Text>
              </View>
              {f.detalle && <Text>{f.detalle}</Text>}
            </View>
          ))}
        </Seccion>
        <Seccion titulo={t.titulos.reconocimientos}>{t.reconocimientos.map((r) => <Text key={r}>{r}</Text>)}</Seccion>
        <Seccion titulo={t.titulos.habilidades}>
          {t.habilidades.map(([grupo, lista]) => <Text key={grupo}><Text style={s.negrita}>{grupo}:</Text> {lista}</Text>)}
        </Seccion>
        <Seccion titulo={t.titulos.cursos}><Text>{t.cursos}</Text></Seccion>
        <Seccion titulo={t.titulos.idiomas}><Text>{t.idiomas}</Text></Seccion>
      </Page>
    </Document>
  );
}

async function generar() {
  for (const locale of locales) {
    const salida = path.join(process.cwd(), "public", getPortfolio(locale).cvPath);
    await renderToFile(<Cv locale={locale} />, salida);
    console.log(`CV (${locale}) → ${salida}`);
  }
}
void generar();
