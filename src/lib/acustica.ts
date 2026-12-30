// Estimación de la absorción, la difusión y la aislación de cada producto a
// partir de sus materiales. Es un cálculo, no un ensayo de laboratorio: la web y
// las fichas internas siempre lo aclaran.

export const BANDAS = [125, 250, 500, 1000, 2000, 4000] as const;

const C = 343; // velocidad del sonido, m/s
const RHO_C = 413; // impedancia del aire, Pa·s/m
const promedio = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

type Complejo = { re: number; im: number };
const cx = (re: number, im = 0): Complejo => ({ re, im });
const sum = (a: Complejo, b: Complejo) => cx(a.re + b.re, a.im + b.im);
const mul = (a: Complejo, b: Complejo) =>
  cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a: Complejo, b: Complejo) => {
  const d = b.re * b.re + b.im * b.im;
  return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const abs2 = (a: Complejo) => a.re * a.re + a.im * a.im;
const cos = ({ re, im }: Complejo) =>
  cx(Math.cos(re) * Math.cosh(im), -Math.sin(re) * Math.sinh(im));
const sin = ({ re, im }: Complejo) =>
  cx(Math.sin(re) * Math.cosh(im), Math.cos(re) * Math.sinh(im));

// ---------------------------------------------------------------- Absorción
// Capas en serie (matrices de transferencia), lana según Miki (1990), reacción
// local e incidencia difusa (fórmula de Paris, de 0 a 90°).

// pared: apoyado sobre una superficie rígida. libre: el sonido llega por las dos
// caras (nubes, móviles); el valor es por m² de cada cara. esquina: panel plano
// que cruza un rincón, con el hueco triangular vacío atrás.
export type Montaje = "pared" | "libre" | "esquina";

export type Armado = {
  lana: number; // mm de material poroso, en total
  // Lana en capas de distinta densidad, de adelante hacia atrás.
  capas?: { lana: number; densidad: number }[];
  aire?: number; // mm de cámara detrás
  densidad?: number; // kg/m³ de la lana de roca
  resistividad?: number; // Pa·s/m²: para materiales que no son lana de roca
  foil?: boolean; // foil de aluminio en la cara de atrás de la lana
  ancho?: number; // mm del panel: solo para la esquina
  // Listones delante: espesor en mm y parte de la superficie que queda abierta.
  listones?: { espesor: number; abertura: number };
};

export type Absorcion = {
  bandas: number[]; // un coeficiente (0 a 1) por cada frecuencia de BANDAS
  nrc: number; // promedio de 250, 500, 1000 y 2000 Hz, redondeado a 0,05
};

// Resistencia al flujo de la lana de roca: 12.000 Pa·s/m² a 40 kg/m³, y crece con
// la densidad según Bies y Hansen. Si el proveedor informa la suya, usar esa.
export const resistividadLana = (densidad: number) =>
  12_000 * (densidad / 40) ** 1.53;

const DENSIDAD = 50; // la lana de uso habitual
const MASA_FOIL = 0.1; // kg/m², aluminio sobre papel (valor típico)

type Matriz = [Complejo, Complejo, Complejo, Complejo];
const IDENTIDAD: Matriz = [cx(1), cx(0), cx(0), cx(1)];
const por = (a: Matriz, b: Matriz): Matriz => [
  sum(mul(a[0], b[0]), mul(a[1], b[2])),
  sum(mul(a[0], b[1]), mul(a[1], b[3])),
  sum(mul(a[2], b[0]), mul(a[3], b[2])),
  sum(mul(a[2], b[1]), mul(a[3], b[3])),
];

function capa(z: Complejo, k: Complejo, metros: number): Matriz {
  const kd = mul(k, cx(metros));
  const js = mul(cx(0, 1), sin(kd));
  return [cos(kd), mul(z, js), div(js, z), cos(kd)];
}

function capas(f: number, a: Armado, aire: number): Matriz[] {
  const k0 = (2 * Math.PI * f) / C;
  const porosa = (mm: number, resistividad: number) => {
    const x = f / resistividad;
    return capa(
      cx(1 + 0.07 * x ** -0.632, -0.107 * x ** -0.632),
      cx(k0 * (1 + 0.109 * x ** -0.618), -k0 * 0.16 * x ** -0.618),
      mm / 1000,
    );
  };
  const lista = a.capas
    ? a.capas.map((c) => porosa(c.lana, resistividadLana(c.densidad)))
    : [
        porosa(
          a.lana,
          a.resistividad ?? resistividadLana(a.densidad ?? DENSIDAD),
        ),
      ];
  if (a.foil)
    lista.push([
      cx(1),
      cx(0, (2 * Math.PI * f * MASA_FOIL) / RHO_C),
      cx(0),
      cx(1),
    ]);
  if (aire > 0) lista.push(capa(cx(1), cx(k0), aire / 1000));
  return lista;
}

// Absorción en campo difuso, a partir de la absorción en cada ángulo.
function difusa(alfa: (cosTita: number) => number): number {
  const n = 180;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) * Math.PI) / 2 / n;
    total += alfa(Math.cos(t)) * Math.sin(2 * t);
  }
  return (total * Math.PI) / 2 / n;
}

function contraPared(f: number, a: Armado, aire: number): number {
  const m = capas(f, a, aire).reduce(por, IDENTIDAD);
  let z = div(m[0], m[2]);
  if (a.listones) {
    // Las ranuras concentran el sonido y suman la masa de aire que se mueve en
    // ellas (con corrección de extremos, tomada como un listón más).
    const { espesor, abertura } = a.listones;
    const masa = ((2 * Math.PI * f) / C) * ((2 * espesor) / 1000);
    z = div(sum(z, cx(0, masa)), cx(abertura));
  }
  return difusa(
    (c) => (4 * z.re * c) / ((z.re * c + 1) ** 2 + (z.im * c) ** 2),
  );
}

// Lo que no se refleja ni atraviesa el panel, promediado entre las dos caras.
function colgado(f: number, a: Armado, aire: number): number {
  const lista = capas(f, a, aire);
  return promedio(
    [lista, [...lista].reverse()].map((l) => {
      const m = l.reduce(por, IDENTIDAD);
      return difusa((c) => {
        const p = sum(m[0], mul(m[1], cx(c)));
        const v = sum(m[2], mul(m[3], cx(c)));
        const zc = mul(div(p, v), cx(c));
        const r = div(sum(zc, cx(-1)), sum(zc, cx(1)));
        const t = div(sum(cx(1), r), p);
        return 1 - abs2(r) - abs2(t);
      });
    }),
  );
}

function coeficiente(f: number, a: Armado, montaje: Montaje): number {
  const aire = a.aire ?? 0;
  if (montaje === "pared") return contraPared(f, a, aire);
  if (montaje === "esquina") {
    // El hueco va de 0 en los bordes a medio ancho en el centro.
    const n = 24;
    const fondo = (a.ancho ?? 600) / 2;
    return promedio(
      Array.from({ length: n }, (_, i) =>
        contraPared(f, a, ((i + 0.5) / n) * fondo),
      ),
    );
  }
  // El modelo supone un panel infinito y exagera los graves de uno real (el
  // sonido lo rodea): nunca se informa más que el mismo panel contra la pared.
  return Math.min(contraPared(f, a, aire), colgado(f, a, aire));
}

export function absorcion(armado: Armado, montaje: Montaje): Absorcion {
  const bandas = BANDAS.map((f) => coeficiente(f, armado, montaje));
  return { bandas, nrc: Math.round(promedio(bandas.slice(1, 5)) * 20) / 20 };
}

export type Uso = "tratamiento" | "voz" | "estetico";

// Debajo de 0,30 el producto se presenta como estético, no como tratamiento.
export function usoSegunNrc(nrc: number): Uso {
  return nrc >= 0.6 ? "tratamiento" : nrc >= 0.3 ? "voz" : "estetico";
}

// ---------------------------------------------------------------- Difusión
// Coeficiente de difusión normalizado (ISO 17497-2) calculado con el modelo de
// Fraunhofer para una pieza sola: 0 es una pared lisa, 1 reparte parejo.

// profundidad: mm entre la parte más alta y la más baja. modulo: mm de cada
// ranura o taco. n: ranuras, o tacos por lado (número primo).
export type Difusor = {
  modelo: "qrd" | "skyline";
  n: number;
  modulo: number;
  profundidad: number;
};

// Fondo de cada ranura (una fila) o de cada taco (n filas), en metros. Las dos
// secuencias son de residuos cuadráticos; la del Skyline va centrada en la pieza.
function fondos({ modelo, n, profundidad }: Difusor): number[][] {
  const centro = modelo === "skyline" ? (n - 1) / 2 : 0;
  const residuo = (i: number, j: number) =>
    ((i - centro) ** 2 + (modelo === "skyline" ? (j - centro) ** 2 : 0)) % n;
  const filas = Array.from({ length: modelo === "qrd" ? 1 : n }, (_, j) =>
    Array.from({ length: n }, (_, i) => residuo(i, j)),
  );
  const max = Math.max(...filas.flat());
  return filas.map((f) => f.map((s) => ((s / max) * profundidad) / 1000));
}

function coefDifusion(f: number, columnas: Complejo[], modulo: number): number {
  const k = (2 * Math.PI * f) / C;
  const w = modulo / 1000;
  return promedio(
    [-60, -30, 0, 30, 60].map((fuente) => {
      const energia: number[] = [];
      for (let r = -90; r <= 90; r += 5) {
        const s =
          Math.sin((r * Math.PI) / 180) + Math.sin((fuente * Math.PI) / 180);
        const u = (k * w * s) / 2;
        const p = columnas
          .map((c, i) =>
            mul(c, cx(Math.cos(k * i * w * s), Math.sin(k * i * w * s))),
          )
          .reduce(sum);
        energia.push(abs2(p) * (u ? (Math.sin(u) / u) ** 2 : 1));
      }
      const total = energia.reduce((a, b) => a + b, 0);
      const cuad = energia.reduce((a, b) => a + b * b, 0);
      return (total ** 2 - cuad) / ((energia.length - 1) * cuad);
    }),
  );
}

function difusionEn(f: number, d: Difusor): number {
  const k = (2 * Math.PI * f) / C;
  const filas = fondos(d);
  // Cada columna suma lo que devuelven sus tacos, con el retardo de ida y vuelta.
  const columnas = filas[0].map((_, i) =>
    filas
      .map((fila) => cx(Math.cos(2 * k * fila[i]), -Math.sin(2 * k * fila[i])))
      .reduce(sum),
  );
  const lisa = coefDifusion(
    f,
    columnas.map(() => cx(1)),
    d.modulo,
  );
  return Math.max(0, (coefDifusion(f, columnas, d.modulo) - lisa) / (1 - lisa));
}

export type Difusion = { bandas: number[]; desdeHz: number };

export function difusion(d: Difusor): Difusion {
  // Cada banda de octava es el promedio de 9 frecuencias.
  const banda = (f: number, octavas: number) =>
    promedio(
      Array.from({ length: 9 }, (_, i) =>
        difusionEn(f * 2 ** (octavas * ((i - 4) / 9)), d),
      ),
    );
  // Primer tercio de octava en que la pieza ya reparte de forma apreciable.
  const tercios = [
    250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000,
  ];
  return {
    bandas: BANDAS.map((f) => banda(f, 1)),
    desdeHz: tercios.find((f) => banda(f, 1 / 3) >= 0.2) ?? 4000,
  };
}

// ---------------------------------------------------------------- Aislación
// Ley de masas en campo difuso para una lámina sola, en dB. No es la aislación de
// una pared terminada, que depende de todo el armado.
export const aislacion = (kgM2: number) =>
  BANDAS.map((f) => Math.max(0, 20 * Math.log10(kgM2 * f) - 47));
