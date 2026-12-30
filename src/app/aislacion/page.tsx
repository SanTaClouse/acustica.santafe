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
  title: "Aislación acústica y térmica: techos, paredes y pisos",
  description:
    "Manta aluminizada para techos y steel frame, relleno de tabiques, barreras y membranas. Proyectos de aislación desde Santa Fe.",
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

const FLEX = [
  ["Presentación", "Rollo de 15 m² y 50 mm"],
  ["Material", "Fibra de poliéster, 525 g/m²"],
  ["Cara de aluminio", "Barrera de vapor"],
  ["Colocación", "No pica: se corta y se coloca sin equipo especial"],
] as const;

const PREGUNTAS_AISLACION: Pregunta[] = [
  [
    "¿Los paneles acústicos frenan el ruido del vecino?",
    "No. Los paneles bajan el eco dentro de tu ambiente. Para que el ruido no pase hay que intervenir la pared, el piso, el techo o las aberturas.",
  ],
  [
    "¿La manta aluminizada frena el ruido?",
    "Ayuda como relleno, pero sola no alcanza. Su fuerte es el calor y la humedad. Para el ruido importan más las placas y las uniones de la pared o el techo.",
  ],
  [
    "¿Cuánto voy a bajar el ruido en mi casa?",
    "Depende de toda la construcción, no solo del material. El sonido busca el punto más débil: una puerta liviana o una rendija arruinan una buena pared. Por eso conviene revisar el lugar antes de comprar.",
  ],
  [
    "¿Venden solo el material?",
    "Barreras, membranas, rellenos y bandas van dentro de un proyecto: primero vemos por dónde pasa el ruido y después elegimos. La manta EcoFiber Flex y la lana de roca sí se venden sueltas.",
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
        lead="Voces, música, pasos o máquinas: cada ruido pasa por un lugar distinto y se frena con un material distinto."
        ancla="#materiales"
        accion="Ver materiales"
        foto="/productos/fab-tabique.jpg"
        alt="Tabique de construcción en seco relleno con lana de PET, a medio cerrar"
      />

      <Section id="flex">
        <div className="grid gap-12 rounded-card bg-surface p-[clamp(24px,5vw,64px)] lg:grid-cols-[1fr_1.25fr] [&>*]:min-w-0">
          <FotoFabricante
            src="/productos/fab-flex.jpg"
            alt="Obra en steel frame con las paredes cubiertas de manta aluminizada antes de cerrarlas"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5]"
          />
          <div className="self-center">
            <div className="eyebrow">Techos, galpones y steel frame</div>
            <h2 className="mt-4.5">EcoFiber Flex, la manta aluminizada.</h2>
            <p className="mt-6 lead">
              Frena el calor y la humedad en una sola capa. Va bajo la chapa,
              dentro de la pared o alrededor de conductos de aire. La tenemos en
              Santa Fe.
            </p>
            <dl className="mt-8">
              {FLEX.map(([nombre, valor]) => (
                <div
                  key={nombre}
                  className="grid gap-x-6 gap-y-1 border-t border-line py-3 md:grid-cols-[10rem_1fr]"
                >
                  <dt className="text-muted">{nombre}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <AddServiceButton
                id="ecofiber-flex"
                nombre="EcoFiber Flex, manta aluminizada"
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
