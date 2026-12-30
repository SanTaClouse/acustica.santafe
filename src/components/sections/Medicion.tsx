import { ClapChart } from "./ClapChart";

// Cuando haya una medición real: cargar sus valores y pasar ejemplo={false}.
const MEDICION = { antes: 1.4, despues: 0.4, ejemplo: true };

// Qué es el RT60, con un aplauso. Va en la home y en la página de estudios.
export function Medicion() {
  return (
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
  );
}
