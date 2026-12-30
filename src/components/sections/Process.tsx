import { Section, SectionHead } from "@/components/ui/Section";
import { Medicion } from "./Medicion";

const PASOS = [
  ["Consulta", "Nos contás qué hacés en el espacio y qué te molesta."],
  ["Medición", "Vamos al lugar y medimos cómo suena hoy."],
  ["Evaluación", "Definimos qué hace falta, cuánto y dónde."],
  [
    "Proyecto 3D",
    "Dibujamos los planos y el render, con un presupuesto detallado.",
  ],
  ["Fabricación", "Hacemos a medida todo lo que el proyecto necesita."],
  [
    "Instalación y verificación",
    "Colocamos, volvemos a medir y te entregamos los resultados.",
  ],
];

export function Process() {
  return (
    <Section id="proceso">
      <SectionHead
        eyebrow="Cómo funciona"
        title="Así hacemos un proyecto."
        lead="Seis pasos. Sabés qué vas a recibir, cuánto cuesta y cuándo, antes de empezar la obra."
      />
      <ol className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {PASOS.map(([titulo, texto], i) => (
          <li key={titulo} className="min-w-0 border-t border-fg pt-6">
            <div className="text-[13px] font-semibold tracking-[0.1em] text-accent tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-3.5 mb-3">{titulo}</h3>
            <p className="text-small text-muted">{texto}</p>
          </li>
        ))}
      </ol>
      <Medicion />
    </Section>
  );
}
