import Link from "next/link";
import { getCatalog } from "@/content/catalog";
import { breadcrumbs, JsonLd, pageMetadata } from "@/content/seo";
import { MaterialCard } from "@/components/materiales/MaterialCard";
import { PaginaCabecera } from "@/components/materiales/PaginaCabecera";
import { Faq, type Pregunta } from "@/components/sections/Closing";
import { buttonClass } from "@/components/ui/button";
import { Section, SectionHead } from "@/components/ui/Section";
import { lanaDeRocaUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  path: "/lana-de-roca",
  title: "Lana de roca en Santa Fe: rollos, placas y granel",
  description:
    "Lana de roca de 50 y 100 kg/m³ y a granel en Santa Fe, con envío coordinado. Comparación con lana de vidrio para tabiques, techos y obra.",
});

const ELEGIR = [
  ["Para rellenar un marco o un tabique", "Rollo de 50 kg/m³"],
  [
    "Para que quede firme o a la vista detrás de una tela",
    "Placa de 100 kg/m³",
  ],
  ["Para huecos y rincones irregulares", "Granel"],
] as const;

// Vale para lanas sin revestimiento, en construcción en seco.
const COMPARACION = [
  ["Frío y calor", "Muy buena", "Muy buena: a igual espesor rinden parecido"],
  [
    "Ruido dentro de un tabique",
    "Muy buena",
    "Muy buena: pesan más las placas y las uniones",
  ],
  [
    "Fuego",
    "No es combustible y soporta más de 1.000 °C",
    "No es combustible, pero se funde cerca de los 600 °C",
  ],
  [
    "Firmeza",
    "Desde rollo flexible hasta placa rígida",
    "Rollo liviano, necesita estructura que lo sostenga",
  ],
  ["Peso", "Más pesada", "Mucho más liviana"],
  ["Costo por m²", "Más alto", "Bastante más bajo"],
] as const;

const CONVIENE = [
  {
    titulo: "Elegí lana de roca",
    texto:
      "Cerca de calor o fuego, en salas de máquinas, detrás de una tela o cuando la placa tiene que sostenerse sola.",
  },
  {
    titulo: "Elegí lana de vidrio",
    texto:
      "En techos y tabiques comunes de muchos metros, donde manda el costo y el material queda encerrado.",
  },
];

const PREGUNTAS_LANA: Pregunta[] = [
  [
    "¿Cómo la pido?",
    "Por WhatsApp, con la presentación, la cantidad y tu ciudad. Te pasamos precio, disponibilidad y plazo, y coordinamos el envío con vos.",
  ],
  [
    "¿Más densidad es mejor?",
    "No siempre. Para absorber, el espesor pesa más que la densidad: 50 mm rinden bastante más que 25. La densidad alta sirve cuando la placa tiene que sostenerse sola.",
  ],
  [
    "¿Con esto dejo de escuchar al vecino?",
    "Sola, no. Dentro de un tabique ayuda, pero la aislación depende de toda la pared: placas, estructura y uniones.",
  ],
  [
    "¿Cómo se manipula?",
    "Con guantes, barbijo, anteojos y manga larga, porque las fibras irritan. En un panel siempre va cubierta con friselina y tela.",
  ],
];

const jsonLd = {
  "@graph": [
    breadcrumbs([
      ["Aislación", "/aislacion"],
      ["Lana de roca", "/lana-de-roca"],
    ]),
    {
      "@type": "FAQPage",
      mainEntity: PREGUNTAS_LANA.map(([pregunta, respuesta]) => ({
        "@type": "Question",
        name: pregunta,
        acceptedAnswer: { "@type": "Answer", text: respuesta },
      })),
    },
  ],
};

export default function LanaDeRoca() {
  const materiales = getCatalog().materiales.filter(
    (m) => m.pagina === "lana-de-roca",
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <PaginaCabecera
        nombre="Lana de roca"
        titulo="Lana de roca en Santa Fe."
        lead="La misma que usamos en nuestros paneles. Decinos qué vas a armar, te ayudamos a elegir y coordinamos el envío."
        ancla="#materiales"
        accion="Ver presentaciones"
        foto="/productos/fab-lana-50.jpg"
        alt="Rollo de lana de roca con foil de aluminio en una cara"
        whatsapp={lanaDeRocaUrl()}
      />

      <Section id="materiales">
        <SectionHead
          eyebrow="Presentaciones"
          title="Rollo, placa o granel."
          lead="El dato de absorción es un cálculo nuestro para el material apoyado contra la pared, no un ensayo."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {materiales.map((m) => (
            <MaterialCard key={m.id} material={m} />
          ))}
        </div>
      </Section>

      <Section id="roca-o-vidrio">
        <SectionHead
          eyebrow="Para la obra"
          title="¿Lana de roca o lana de vidrio?"
          lead="En un tabique común aíslan parecido. Cambian la resistencia al fuego, la firmeza y el costo."
        />
        <table className="block w-full text-left md:table">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr>
              <th className="py-4 pr-6 font-normal text-muted">Qué comparar</th>
              <th className="py-4 pr-6 font-medium">Lana de roca</th>
              <th className="py-4 font-medium">Lana de vidrio</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {COMPARACION.map(([tema, roca, vidrio]) => (
              <tr
                key={tema}
                className="block border-t border-line py-4 md:table-row md:py-0"
              >
                <th className="block pb-2 font-medium md:table-cell md:w-1/4 md:py-4 md:pr-6 md:font-normal md:text-muted">
                  {tema}
                </th>
                <td className="block md:table-cell md:py-4 md:pr-6">
                  <span className="text-muted md:hidden">Roca: </span>
                  {roca}
                </td>
                <td className="mt-1 block md:mt-0 md:table-cell md:py-4">
                  <span className="text-muted md:hidden">Vidrio: </span>
                  {vidrio}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-muted">
          Valores orientativos para lanas sin revestimiento. La resistencia al
          fuego de una pared depende del sistema completo, no solo de la lana.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CONVIENE.map((c) => (
            <div
              key={c.titulo}
              className="rounded-card border border-line p-[clamp(24px,4vw,40px)]"
            >
              <h3 className="text-[24px] font-light">{c.titulo}</h3>
              <p className="mt-3 text-muted">{c.texto}</p>
            </div>
          ))}
        </div>
        <a
          href={lanaDeRocaUrl("no sé cuál me conviene")}
          target="_blank"
          rel="noopener"
          className={buttonClass({ className: "mt-8" })}
        >
          Consultar cuál me conviene
        </a>
      </Section>

      <Section id="cual-elegir">
        <SectionHead
          eyebrow="Qué presentación"
          title="Según lo que vas a armar."
        />
        <dl>
          {ELEGIR.map(([uso, material]) => (
            <div
              key={uso}
              className="grid gap-x-6 gap-y-1 border-t border-line py-4 md:grid-cols-2"
            >
              <dt className="text-muted">{uso}</dt>
              <dd className="font-medium">{material}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-muted">
          ¿Lo querés terminado?{" "}
          <Link href="/#productos" className="text-fg underline">
            Mirá los paneles que fabricamos
          </Link>
          .
        </p>
      </Section>

      <Faq preguntas={PREGUNTAS_LANA} titulo="Antes de encargarla." />
    </>
  );
}
