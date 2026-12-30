import { Section, SectionHead } from "@/components/ui/Section";
import { ClapChart } from "./ClapChart";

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

// Cuando haya una medición real: cargar sus valores y pasar ejemplo={false}.
const MEDICION = { antes: 1.4, despues: 0.4, ejemplo: true };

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
      <div className="mt-18 grid items-center gap-12 rounded-card bg-surface p-[clamp(24px,4vw,48px)] lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0">
        <div>
          <div className="eyebrow">Lo que medimos</div>
          <h3 className="mt-4 mb-3 text-[28px] font-light">
            Cuánto dura un aplauso en tu sala.
          </h3>
          <p className="text-small text-muted">
            Si el sonido queda dando vueltas, las palabras se pisan. Medimos ese
            tiempo antes de empezar y otra vez al terminar. Se llama tiempo de
            reverberación, o RT60.{" "}
            {MEDICION.ejemplo
              ? "El dibujo es un ejemplo ilustrativo."
              : "Los valores son de uno de nuestros proyectos."}
          </p>
        </div>
        <ClapChart antes={MEDICION.antes} despues={MEDICION.despues} />
      </div>
    </Section>
  );
}
