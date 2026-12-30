// Lógica pura de «Diseñá tu panel»: medidas y texto de la consulta. No muestra
// precios: se cotiza por WhatsApp.
import type { Cotizador } from "@/content/catalog";
import { COLOR_A_ELECCION } from "@/content/site";
import type { CartItem } from "./cart";

export type Forma = Cotizador["formas"][number]["id"];
export type Ubicacion = "pared" | "techo";

export type Diseno = {
  forma: Forma;
  ancho: number; // cm; en hexágonos y triángulos, el ancho total de la pieza
  alto: number; // cm; solo cuenta en la forma rectangular
  espesor: string;
  ubicacion: Ubicacion;
};

// Alto real de la pieza, para dibujarla: en hexágonos y triángulos sale del ancho.
export function altoDe(forma: Forma, ancho: number, alto: number): number {
  return forma === "rect" ? alto : (Math.sqrt(3) / 2) * ancho;
}

export function medidaValida(cm: number, c: Cotizador): boolean {
  return Number.isFinite(cm) && cm >= c.medidaMin && cm <= c.medidaMax;
}

export function disenoValido(d: Diseno, c: Cotizador): boolean {
  return (
    medidaValida(d.ancho, c) &&
    (d.forma !== "rect" || medidaValida(d.alto, c)) &&
    c.espesores.some((e) => e.nombre === d.espesor)
  );
}

const ARS = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

// "$ 86.400", con espacio común (Intl usa uno de no separación).
export function formatARS(n: number): string {
  return ARS.format(n).replace(/\s/g, " ");
}

export function medidasTexto(d: Diseno): string {
  return d.forma === "rect"
    ? `${d.ancho} × ${d.alto} cm`
    : `${d.ancho} cm de ancho`;
}

function ubicacionTexto(d: Diseno): string {
  if (d.ubicacion === "techo") return "Techo, con kit de suspensión";
  if (d.forma !== "rect") return "Pared";
  return d.alto > d.ancho ? "Pared, vertical" : "Pared, horizontal";
}

// Ítem de «Mi consulta»: el detalle viaja tal cual en el mensaje de WhatsApp.
export function designItem(
  d: Diseno,
  c: Cotizador,
  qty: number,
): CartItem | null {
  if (!disenoValido(d, c)) return null;
  const forma = c.formas.find((f) => f.id === d.forma)?.nombre ?? d.forma;
  const detalle = [
    forma,
    medidasTexto(d),
    d.espesor,
    COLOR_A_ELECCION,
    ubicacionTexto(d),
  ].join(" · ");
  return { key: `diseno|${detalle}`, nombre: "Panel a medida", detalle, qty };
}
