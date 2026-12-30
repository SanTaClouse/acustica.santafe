import Link from "next/link";
import { getCatalog } from "@/content/catalog";
import { breadcrumbs, JsonLd, pageMetadata } from "@/content/seo";
import { AddServiceButton } from "@/components/cart/AddToCart";
import { MaterialCard } from "@/components/materiales/MaterialCard";
import { PaginaCabecera } from "@/components/materiales/PaginaCabecera";
import { Faq, type Pregunta } from "@/components/sections/Closing";
import { FotoFabricante } from "@/components/ui/FotoFabricante";
import { Section, SectionHead } from "@/components/ui/Section";

export const metadata = pageMetadata({
  path: "/aislacion",
  title: "Aislación acústica: paredes, pisos y ruido de pisadas",
  description:
    "Materiales para que el ruido no pase: manta bajo contrapiso para pisadas, relleno de tabiques, barreras y membranas. Proyectos de aislación desde Santa Fe.",
});

const DIFERENCIA = [
  {
    titulo: "Absorber",
    texto:
      "Baja el eco dentro de la sala. Se resuelve con paneles, nubes y trampas a la vista.",
    señal: "Lo necesitás si adentro retumba o no se entiende lo que se habla.",
  },
  {
    titulo: "Aislar",
    texto:
      "Frena el ruido que pasa de un ambiente a otro. Se resuelve con peso, relleno y uniones selladas, dentro de la pared o del piso.",
    señal: "Lo necesitás si escuchás al vecino, o el vecino a vos.",
  },
];

// Índice Rw publicado por el fabricante de la lana de PET, en dB.
const TABIQUES = [
  ["Placa simple, vacío", "95 mm", 38, "38 dB"],
  ["Placa simple, con lana de PET", "95 mm", 43, "43 dB"],
  ["Doble placa, con lana de PET", "120 mm", 49.5, "49 a 50 dB"],
  ["Doble estructura y doble placa, con lana", "230 mm", 60, "60 dB"],
] as const;

// Ensayo del fabricante (L'nT), leído de su gráfico: Hz, losa sola y con manta.
const PISADAS = [
  [125, 60, 54],
  [250, 75, 66],
  [500, 70, 40],
  [1000, 68, 45],
  [2000, 58, 32],
] as const;

const PREGUNTAS_AISLACION: Pregunta[] = [
  [
    "¿Los paneles acústicos frenan el ruido del vecino?",
    "No. Los paneles bajan el eco dentro de tu ambiente. Para que el ruido no pase hay que intervenir la pared, el piso, el techo o las aberturas.",
  ],
  [
    "¿Puedo colocar la manta sobre un piso terminado?",
    "Va entre la losa y el contrapiso, así que se coloca en obra nueva o en una reforma que levante el piso.",
  ],
  [
    "¿Cuánto voy a bajar el ruido en mi casa?",
    "Depende de toda la construcción, no solo del material. El sonido busca el punto más débil: una puerta liviana o una rendija arruinan una buena pared. Por eso conviene revisar el lugar antes de comprar.",
  ],
  [
    "¿Venden solo el material?",
    "Barreras, membranas, rellenos y bandas van dentro de un proyecto: primero vemos por dónde pasa el ruido y después elegimos. La manta EcoFiber Floor y la lana de roca sí se venden sueltas.",
  ],
];

const jsonLd = {
  "@graph": [
    breadcrumbs([["Aislación", "/aislacion"]]),
    {
      "@type": "FAQPage",
      mainEntity: PREGUNTAS_AISLACION.map(([pregunta, respuesta]) => ({
        "@type": "Question",
        name: pregunta,
        acceptedAnswer: { "@type": "Answer", text: respuesta },
      })),
    },
  ],
};

export default function Aislacion() {
  const materiales = getCatalog().materiales.filter(
    (m) => m.pagina === "aislacion",
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <PaginaCabecera
        nombre="Aislación"
        titulo="Que se escuche menos del otro lado."
        lead="Pisadas, voces, música o máquinas: cada ruido pasa por un lugar distinto y se frena con un material distinto."
        ancla="#materiales"
        accion="Ver materiales"
        foto="/productos/fab-tabique.jpg"
        alt="Tabique de construcción en seco relleno con lana de PET, a medio cerrar"
      />

      <Section id="pisadas">
        <div className="grid gap-12 rounded-card bg-surface p-[clamp(24px,5vw,64px)] lg:grid-cols-[1fr_1.25fr] [&>*]:min-w-0">
          <FotoFabricante
            src="/productos/fab-floor.jpg"
            alt="Corte de un entrepiso con la manta entre la losa y el contrapiso: arriba un chico salta y abajo una persona trabaja tranquila"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[5/7]"
          />
          <div>
            <div className="eyebrow">Ruido de pisadas</div>
            <h2 className="mt-4.5">
              EcoFiber Floor, la manta bajo contrapiso.
            </h2>
            <p className="mt-6 lead">
              Se coloca entre la losa y el contrapiso y corta la vibración de
              pasos, golpes y muebles arrastrados. La tenemos en Santa Fe.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {(
                [
                  ["Losa sola", "70 dB"],
                  ["Con la manta", "51 dB"],
                ] as const
              ).map(([nombre, valor]) => (
                <div key={nombre} className="border-t border-line pt-3">
                  <dt className="text-small text-muted">{nombre}</dt>
                  <dd className="text-[clamp(34px,4vw,52px)] font-light tabular-nums">
                    {valor}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-muted">
              Ruido de impacto que llega al ambiente de abajo (L&apos;nT,w),
              según el fabricante. Menos es mejor.
            </p>
            <div
              className="mt-6 overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Ruido de impacto por frecuencia"
            >
              <table className="w-full text-left text-small tabular-nums">
                <thead className="text-muted">
                  <tr>
                    <th className="py-2 pr-3 font-normal">Hz</th>
                    {PISADAS.map(([f]) => (
                      <th key={f} className="py-2 pr-3 font-normal">
                        {f.toLocaleString("es-AR")}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(["Losa sola", "Con la manta"] as const).map((n, i) => (
                    <tr key={n} className="border-t border-line">
                      <th className="py-2 pr-3 font-medium">{n}</th>
                      {PISADAS.map((fila) => (
                        <td key={fila[0]} className="py-2 pr-3">
                          {fila[i + 1]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-muted">
              Decibeles en cada frecuencia. Valores aproximados, leídos del
              gráfico del fabricante.
            </p>
            <p className="mt-6 text-small">
              Rollo de 1,90 × 30 m (57 m²) y 8 mm de espesor. Fibra de poliéster
              con film plástico en una cara. Incluye cinta para las uniones.
            </p>
            <div className="mt-8">
              <AddServiceButton
                id="ecofiber-floor"
                nombre="EcoFiber Floor, manta bajo contrapiso"
                detalle="Material"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="absorber-o-aislar">
        <SectionHead
          eyebrow="Antes de comprar"
          title="Absorber no es aislar."
          lead="Son dos problemas distintos. Con el material equivocado, el ruido sigue igual."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {DIFERENCIA.map((d) => (
            <div
              key={d.titulo}
              className="rounded-card border border-line p-[clamp(24px,4vw,40px)]"
            >
              <h3 className="text-[28px] font-light">{d.titulo}</h3>
              <p className="mt-3 text-muted">{d.texto}</p>
              <p className="mt-5 border-t border-line pt-4 text-small">
                {d.señal}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="tabiques">
        <SectionHead
          eyebrow="Paredes en seco"
          title="El mismo tabique, cuatro resultados."
          lead="Rellenar un tabique vacío ya suma 5 dB. Sumar placas y separar las estructuras suma mucho más."
        />
        <dl>
          {TABIQUES.map(([nombre, ancho, db, valor]) => (
            <div
              key={nombre}
              className="grid gap-x-6 gap-y-2 border-t border-line py-4 md:grid-cols-[1.1fr_1.4fr] md:items-center"
            >
              <dt>
                {nombre}{" "}
                <span className="text-small whitespace-nowrap text-muted">
                  · {ancho}
                </span>
              </dt>
              <dd className="flex items-center gap-4">
                <span aria-hidden="true" className="h-3 flex-1 bg-line">
                  <span
                    className="block h-full bg-accent"
                    style={{ width: `${(db / 60) * 100}%` }}
                  />
                </span>
                <span className="w-24 text-right font-medium whitespace-nowrap tabular-nums">
                  {valor}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-muted">
          Índice Rw según el fabricante, con lana de PET de 525 g/m² (en doble
          placa, 525 o 700 g/m²). Más es mejor. En una obra el resultado baja
          por puertas, ventanas y encuentros.
        </p>
      </Section>

      <Section id="materiales">
        <SectionHead
          eyebrow="Materiales"
          title="Según por dónde pasa el ruido."
          lead="No los fabricamos nosotros: los elegimos y los sumamos a tu proyecto, después de ver el lugar."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {materiales.map((m) => (
            <MaterialCard key={m.id} material={m} />
          ))}
        </div>
        <p className="mt-8 text-muted">
          ¿Buscás lana de roca?{" "}
          <Link href="/lana-de-roca" className="text-fg underline">
            Mirá las presentaciones
          </Link>
          .
        </p>
      </Section>

      <Faq
        preguntas={PREGUNTAS_AISLACION}
        titulo="Lo que conviene saber antes."
      />
    </>
  );
}
