import Image from "next/image";

/**
 * El personaje está separado en piezas del mismo tamaño, una encima de otra. Cada pieza gira en su articulación.
 * El giro sale del CSS. En quien camina depende de --fase (cuánto ha caminado) y --paso (qué tan largo es el paso).
 */
function Pieza({ n, sizes, className, siempre }: { n: string; sizes: string; className?: string; siempre?: boolean }) {
  return (
    <Image
      className={className}
      src={`/camino/personaje-${n}.webp`}
      alt=""
      fill
      sizes={sizes}
      quality={85}
      {...(siempre ? { preload: true, "data-hora": "siempre" } : {})}
    />
  );
}

function Brazo({ lado, sizes }: { lado: "lejos" | "brazo"; sizes: string }) {
  return (
    <span className={`cm-pj-${lado}`}>
      <Pieza n="c-brazo-alto" sizes={sizes} />
      <span><Pieza n="c-brazo-bajo" sizes={sizes} /></span>
    </span>
  );
}

/** Camina, corre, salta, se agacha, se sienta, se cuelga y señala. La postura la ponen las variables del contenedor. */
export function Caminante({ sizes }: { sizes: string }) {
  return (
    <span className="cm-pj cm-pj-camina" data-fuera="" aria-hidden="true">
      <span className="cm-pj-tronco">
        <span className="cm-pj-alto"><Brazo lado="lejos" sizes={sizes} /></span>
        <span className="cm-pj-atras">
          <Pieza n="c-atras-muslo" sizes={sizes} />
          <span><Pieza n="c-atras-pie" sizes={sizes} /></span>
        </span>
        <Pieza n="c-cadera" sizes={sizes} />
        <span className="cm-pj-frente">
          <Pieza n="c-frente-muslo" sizes={sizes} />
          <span><Pieza n="c-frente-pie" sizes={sizes} /></span>
        </span>
        <span className="cm-pj-alto">
          <Pieza n="c-mochila" sizes={sizes} className="cm-pj-mochila" />
          <Pieza n="c-pecho" sizes={sizes} />
          <span className="cm-pj-cabeza">
            <Pieza n="c-cabeza" sizes={sizes} />
            <Pieza n="c-cabeza" sizes={sizes} className="cm-pj-pelo" />
            <Pieza n="c-parpado" sizes={sizes} className="cm-parpados" />
          </span>
          <Brazo lado="brazo" sizes={sizes} />
        </span>
      </span>
    </span>
  );
}

/** Escribe en el portátil, mira la pantalla y levanta la cabeza. */
export function Sentado({ sizes }: { sizes: string }) {
  return (
    <span className="cm-pj cm-pj-sentado" data-fuera="" aria-hidden="true">
      <Pieza n="p-cuerpo" sizes={sizes} />
      <span className="cm-pj-teclea"><Pieza n="p-mano" sizes={sizes} /></span>
      <span className="cm-pj-cabeza">
        <Pieza n="p-cabeza" sizes={sizes} />
        <Pieza n="p-parpado" sizes={sizes} className="cm-parpados" />
      </span>
    </span>
  );
}

/** De espaldas. Voltea la cabeza hacia cada pantalla que llega. */
export function DeEspaldas({ sizes }: { sizes: string }) {
  return (
    <span className="cm-pj cm-pj-espalda" data-fuera="" aria-hidden="true">
      <Pieza n="e-cuerpo" sizes={sizes} />
      <span className="cm-pj-cabeza">
        <Pieza n="e-cabeza" sizes={sizes} />
        <Pieza n="e-parpado" sizes={sizes} className="cm-parpados" />
      </span>
    </span>
  );
}

/** De frente. Saluda con la mano y sigue el ratón con la cabeza. */
export function DeFrente({ sizes }: { sizes: string }) {
  return (
    <>
      <Pieza n="mano" sizes={sizes} className="cm-mano" />
      <Pieza n="f-cuerpo" sizes={sizes} siempre />
      <span className="cm-pj-cabeza cm-pj-cabeza-frente">
        <span>
          <Pieza n="f-cabeza" sizes={sizes} siempre />
          <Pieza n="parpados" sizes={sizes} className="cm-parpados" />
        </span>
      </span>
    </>
  );
}

/** De cuerpo entero y de frente, saludando. Para despedidas y bienvenidas fuera de la portada. */
export function Saluda({ sizes }: { sizes: string }) {
  return (
    <span className="cm-pj cm-pj-saluda" data-fuera="" aria-hidden="true">
      <Pieza n="mano" sizes={sizes} className="cm-mano" />
      <Pieza n="f-cuerpo" sizes={sizes} />
      <span className="cm-pj-cabeza cm-pj-cabeza-frente">
        <span>
          <Pieza n="f-cabeza" sizes={sizes} />
          <Pieza n="parpados" sizes={sizes} className="cm-parpados" />
        </span>
      </span>
    </span>
  );
}

/** Dibujos de una sola pieza, uno por acción. El número es ancho entre alto. */
const ESTAMPAS = {
  camara: 320 / 938,
  baila: 366 / 934,
  taza: 290 / 929,
  control: 689 / 783,
  suelda: 698 / 773,
  palomitas: 592 / 651,
  diploma: 398 / 749,
  trofeo: 314 / 980,
  libro: 370 / 871,
  trabaja: 469 / 970,
} as const;

/** Diego haciendo una cosa concreta. Llena el alto de su caja y se apoya en el piso. */
export function Estampa({ n, sizes }: { n: keyof typeof ESTAMPAS; sizes: string }) {
  return (
    <span className="cm-pj cm-pj-estampa" data-estampa={n} data-fuera="" aria-hidden="true" style={{ aspectRatio: ESTAMPAS[n] }}>
      <Pieza n={n} sizes={sizes} />
    </span>
  );
}
