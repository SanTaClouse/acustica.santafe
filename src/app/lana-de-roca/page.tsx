import Link from "next/link";
import { getCatalog } from "@/content/catalog";
import { breadcrumbs, JsonLd, pageMetadata } from "@/content/seo";
import { MaterialCard } from "@/components/materiales/MaterialCard";
import { PaginaCabecera } from "@/components/materiales/PaginaCabecera";
import { Faq, type Pregunta } from "@/components/sections/Closing";
import { Section, SectionHead } from "@/components/ui/Section";

export const metadata = pageMetadata({
  path: "/lana-de-roca",
  title: "Lana de roca en Santa Fe: rollos y placas a pedido",
  description:
    "Lana de roca de 50 y 100 kg/m³ y a granel, a pedido en Santa Fe. Te ayudamos a elegir densidad y espesor para paneles, tabiques y salas.",
});

const ELEGIR = [
  ["Para rellenar un marco o un tabique", "Rollo de 50 kg/m³"],
  [
    "Para que quede firme o a la vista detrás de una tela",
    "Placa de 100 kg/m³",
  ],
  ["Para huecos y rincones irregulares", "Granel"],
] as const;

const PREGUNTAS_LANA: Pregunta[] = [
  [
    "¿Tienen stock?",
    "Trabajamos a pedido. Decinos cuántos metros necesitás y te confirmamos precio, disponibilidad y plazo.",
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
        titulo="Lana de roca en Santa Fe, a pedido."
        lead="La misma que usamos en nuestros paneles. Decinos qué vas a armar y te ayudamos a elegir densidad y espesor."
        ancla="#materiales"
        accion="Ver presentaciones"
        foto="/productos/fab-lana-50.jpg"
        alt="Rollo de lana de roca con foil de aluminio en una cara"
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

      <Section id="cual-elegir">
        <SectionHead eyebrow="Cuál elegir" title="Según lo que vas a armar." />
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
