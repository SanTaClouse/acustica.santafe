import { Section, SectionHead } from "@/components/ui/Section";

export type Pregunta = readonly [pregunta: string, respuesta: string];

export const PREGUNTAS: Pregunta[] = [
  [
    "¿Trabajan fuera de Santa Fe?",
    "Sí, trabajamos en todo el país. Los productos se envían, y el asesoramiento y los proyectos se coordinan según el lugar y la escala de la obra.",
  ],
  [
    "¿Puedo comprar solo paneles, sin contratar un proyecto?",
    "Sí. Armá tu consulta con los productos que necesitás. Si no sabés cuántos ni dónde ponerlos, te recomendamos empezar por el asesoramiento: evita comprar de más o en el lugar equivocado.",
  ],
  [
    "¿Acondicionar es lo mismo que insonorizar?",
    "No. Acondicionar mejora cómo suena el sonido dentro de la sala (eco, reverberación, graves). Insonorizar evita que el sonido entre o salga, y requiere intervenir paredes, puertas y ventanas. Los paneles no aíslan.",
  ],
  [
    "¿Cuánto cuesta?",
    "Depende del volumen del recinto, su geometría, los materiales, el objetivo acústico y la complejidad de la obra. Por eso no publicamos precios fijos: con tu consulta te pasamos un presupuesto concreto.",
  ],
];

export function Faq({
  preguntas = PREGUNTAS,
  titulo = "Antes de escribirnos.",
}: {
  preguntas?: Pregunta[];
  titulo?: string;
}) {
  return (
    <Section id="faq">
      <SectionHead eyebrow="Preguntas frecuentes" title={titulo} />
      <div className="border-t border-line">
        {preguntas.map(([pregunta, respuesta]) => (
          <details key={pregunta} className="group border-b border-line">
            <summary className="flex list-none justify-between gap-6 py-6.5 text-xl after:text-[26px] after:leading-none after:font-light after:text-muted after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
              {pregunta}
            </summary>
            <p className="max-w-[68ch] pb-7 text-muted">{respuesta}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
