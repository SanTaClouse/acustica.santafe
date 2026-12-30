import { Section, SectionHead } from "@/components/ui/Section";

export type Pregunta = readonly [pregunta: string, respuesta: string];

// Cada respuesta contesta en la primera frase y después explica. Sin datos que
// el catálogo todavía no definió (plazos, garantía, factura, cuotas) ni precios.
export const NO_AISLAN =
  "No. Los paneles acondicionan: mejoran cómo suena el espacio por dentro (eco, reverberación, graves). Aislar evita que el sonido entre o salga, y requiere obra en paredes, puertas y ventanas. Si tu problema es de aislamiento, te lo decimos antes de que compres nada.";

export const PREGUNTAS: Pregunta[] = [
  [
    "¿Cuánto cuestan los paneles?",
    "Depende de la medida, el espesor, el color y la cantidad, y en un proyecto también del espacio y la instalación. Por eso no publicamos precios: sumá los productos a «Mi consulta» o contanos tu espacio por WhatsApp (medidas, una foto y para qué lo usás) y te pasamos un presupuesto para tu caso.",
  ],
  [
    "¿Puedo comprar solo paneles, sin contratar un proyecto?",
    "Sí. Elegí los productos y mandanos la consulta. Si no sabés cuántos ni dónde van, contanos el espacio y te recomendamos qué conviene, para que no compres de más ni en el lugar equivocado.",
  ],
  ["¿Los paneles acústicos aíslan el sonido?", NO_AISLAN],
  [
    "¿De qué están hechos?",
    "Los paneles son de lana de roca de alta densidad, con marco de madera y una tela acústica tensada que deja pasar el sonido hasta el material que lo absorbe. Los difusores son de madera. Los fabricamos nosotros, en Santa Fe.",
  ],
  [
    "¿Hacen medidas y colores a pedido?",
    "Sí, fabricamos a medida y el color es a elección: lo definimos con vos según el espacio y las telas disponibles. Si necesitás uno en particular, por ejemplo el de tu marca, buscamos el más cercano.",
  ],
  [
    "¿Cuánto tarda la entrega?",
    "Depende de si tenemos la medida y el color en stock o hay que fabricarlos. Te confirmamos el plazo junto con el presupuesto, antes de que pagues.",
  ],
  [
    "¿Envían a todo el país?",
    "Sí. Despachamos desde Santa Fe y te cotizamos el envío a tu ciudad junto con el presupuesto.",
  ],
  [
    "¿Los puedo instalar yo?",
    "Sí. Los paneles de pared se cuelgan como un cuadro, y te indicamos dónde va cada pieza para que rindan. Si preferís que lo hagamos nosotros, coordinamos la instalación según tu ciudad y el tamaño de la obra.",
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
