import "server-only";
import { z } from "zod";
import data from "./products.json";

// El catálogo se valida al importarse: si products.json tiene un error,
// falla el build (y el preview) en lugar de romper la página en producción.

const id = z
  .string()
  .regex(/^[a-z0-9-]+$/, "solo minúsculas, números y guiones");
const texto = z.string().trim().min(1);

// Dato acústico de cada producto (ver src/lib/acustica.ts). Medidas en mm.
const mm = z.number().positive();
const armadoSchema = z.strictObject({
  lana: mm,
  capas: z
    .array(z.strictObject({ lana: mm, densidad: z.number().positive() }))
    .min(2)
    .optional(),
  aire: mm.optional(),
  densidad: z.number().positive().optional(),
  resistividad: z.number().positive().optional(),
  foil: z.boolean().optional(),
  ancho: mm.optional(),
  listones: z
    .strictObject({ espesor: mm, abertura: z.number().positive().max(1) })
    .optional(),
});
const porosaSchema = z.strictObject({
  tipo: z.literal("porosa"),
  montaje: z.enum(["pared", "libre", "esquina"]),
  // Uno por cada espesor que se elige en la tarjeta, en el mismo orden.
  armados: z.array(armadoSchema).min(1),
});
const tecnicoSchema = z.discriminatedUnion("tipo", [
  porosaSchema,
  z.strictObject({
    tipo: z.literal("difusor"),
    modelo: z.enum(["qrd", "skyline"]),
    n: z.number().int().positive(),
    modulo: mm,
    profundidad: mm,
  }),
]);

const productoSchema = z.object({
  id,
  nombre: texto,
  publicado: z.boolean(),
  categoria: id,
  forma: z.enum([
    "rect",
    "nube",
    "baffle",
    "trampa",
    "hex",
    "tri",
    "difusor",
    "listones",
    "movil",
  ]),
  resumen: texto,
  detalle: texto,
  medidas: z.array(texto).min(1),
  espesores: z.array(texto),
  tela: z.boolean(),
  fabricado: z.boolean(),
  tecnico: tecnicoSchema,
  precioDesde: z.number().int().positive().optional(),
  imagen: texto.optional(),
});

const piezaSchema = z.object({
  cantidad: z.number().int().positive(),
  nombre: texto,
  medida: texto.optional(),
  armado: texto.optional(), // espesor, relleno y densidad
  foto: texto.optional(),
  // Para estimar la absorción de un panel de pared.
  tecnico: armadoSchema.optional(),
});

const kitSchema = z
  .object({
    id,
    nombre: texto,
    publicado: z.boolean(),
    resumen: texto,
    piezas: z.array(piezaSchema).min(1),
    precioDesde: z.number().int().positive().optional(),
    imagen: texto.optional(), // render de la sala con el kit armado
  })
  // Un kit a medio definir no se publica: genera consultas sin respuesta.
  .superRefine((k, ctx) => {
    if (!k.publicado) return;
    const falta = [
      ...(k.imagen ? [] : ["imagen"]),
      ...k.piezas.flatMap((p) =>
        (["medida", "armado", "foto"] as const)
          .filter((campo) => !p[campo])
          .map((campo) => `${campo} de "${p.nombre}"`),
      ),
    ];
    if (falta.length)
      ctx.addIssue({
        code: "custom",
        message: `kit "${k.id}": para publicarlo falta ${falta.join(", ")}`,
      });
  });

const precio = z.number().int().nonnegative();

// Tarifas del cotizador «Diseñá tu panel» (copia de la pestaña del Sheet).
const cotizadorSchema = z
  .object({
    _nota: z.string().optional(),
    espesores: z
      .array(
        z.object({
          nombre: texto,
          precioM2: precio,
          porDefecto: z.boolean().optional(),
        }),
      )
      .min(1),
    formas: z
      .array(
        z.object({
          id: z.enum(["rect", "hex", "tri"]),
          nombre: texto,
          recargo: precio,
        }),
      )
      .min(1),
    kitTecho: precio.nullable(),
    medidaMin: z.number().int().positive(),
    medidaMax: z.number().int().positive(),
  })
  .refine((c) => c.medidaMin < c.medidaMax, {
    message: "cotizador: la medida mínima debe ser menor que la máxima",
  });

const servicioSchema = z.object({
  id,
  nombre: texto,
  etiqueta: texto,
  resumen: texto,
  incluye: z.array(texto).min(1),
  destacado: z.boolean().optional(),
});

// Productos de otros fabricantes. Sin precio ni proveedor: esos datos están en las
// fichas internas, no en la web. Las fotos son del fabricante y se rotulan así.
const complementoSchema = z.object({
  id,
  nombre: texto,
  publicado: z.boolean(),
  necesidad: texto,
  resumen: texto,
  aclaracion: texto,
  tecnico: porosaSchema.optional(),
  imagen: texto,
  alt: texto,
  enlace: texto.optional(),
});

// Materiales de /aislacion y /lana-de-roca.
const materialSchema = z.object({
  id,
  nombre: texto,
  publicado: z.boolean(),
  pagina: z.enum(["aislacion", "lana-de-roca"]),
  necesidad: texto,
  resumen: texto,
  datos: z.array(z.tuple([texto, texto])).min(1),
  tecnico: porosaSchema.optional(),
  imagen: texto.optional(),
  alt: texto.optional(),
});

const catalogSchema = z
  .object({
    _nota: z.string().optional(),
    categorias: z.array(z.object({ id, nombre: texto, resumen: texto })).min(1),
    productos: z.array(productoSchema).min(1),
    kits: z.array(kitSchema),
    complementos: z.array(complementoSchema),
    materiales: z.array(materialSchema),
    cotizador: cotizadorSchema,
    servicios: z.array(servicioSchema),
  })
  .superRefine((c, ctx) => {
    const unicos = (lista: { id: string }[], nombre: string) => {
      const vistos = new Set<string>();
      for (const { id } of lista) {
        if (vistos.has(id))
          ctx.addIssue({
            code: "custom",
            message: `${nombre}: id repetido "${id}"`,
          });
        vistos.add(id);
      }
    };
    unicos(c.categorias, "categorias");
    unicos([...c.productos, ...c.kits], "productos y kits");
    // Comparten espacio en la consulta: un id repetido los pisaría.
    unicos(
      [...c.servicios, ...c.complementos, ...c.materiales],
      "servicios, complementos y materiales",
    );

    const categorias = new Set(c.categorias.map((x) => x.id));
    for (const p of c.productos) {
      if (!categorias.has(p.categoria)) {
        ctx.addIssue({
          code: "custom",
          message: `producto "${p.id}": la categoría "${p.categoria}" no existe`,
        });
      }
      const armados = p.tecnico.tipo === "porosa" && p.tecnico.armados.length;
      if (armados && armados !== Math.max(1, p.espesores.length)) {
        ctx.addIssue({
          code: "custom",
          message: `producto "${p.id}": hace falta un armado por cada espesor`,
        });
      }
    }
  });

export type Catalog = z.infer<typeof catalogSchema>;
export type Categoria = Catalog["categorias"][number];
export type Producto = Catalog["productos"][number];
export type Kit = Catalog["kits"][number];
export type Material = Catalog["materiales"][number];
export type Servicio = Catalog["servicios"][number];
export type Cotizador = Catalog["cotizador"];

const resultado = catalogSchema.safeParse(data);
if (!resultado.success) {
  throw new Error(
    `products.json no es válido:\n${z.prettifyError(resultado.error)}`,
  );
}

// Lo que no está publicado no llega a la página, a Google ni al sitemap.
const catalog: Catalog = {
  ...resultado.data,
  productos: resultado.data.productos.filter((p) => p.publicado),
  kits: resultado.data.kits.filter((k) => k.publicado),
  complementos: resultado.data.complementos.filter((c) => c.publicado),
  materiales: resultado.data.materiales.filter((m) => m.publicado),
};

export function getCatalog(): Catalog {
  return catalog;
}
