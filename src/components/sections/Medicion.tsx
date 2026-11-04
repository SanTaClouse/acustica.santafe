import { DecayChart } from "./DecayChart";

// Cuando haya una medición real: cargar sus valores y pasar ejemplo={false}.
const MEDICION = { antes: 1.4, despues: 0.4, ejemplo: true };

// Bloque del RT60 para el público técnico (página de estudios).
export function Medicion() {
  return (
    <div className="mt-18 grid items-center gap-12 rounded-card bg-surface p-[clamp(24px,4vw,48px)] lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0">
      <div>
        <div className="eyebrow">Lo que medimos</div>
        <h3 className="mt-4 mb-3 text-[28px] font-light">
          Tiempo de reverberación, antes y después.
        </h3>
        <p className="text-small text-muted">
          El RT60 indica cuánto tarda el sonido en caer 60 dB. Una sala de voz o
          de grabación pide valores bajos y parejos.{" "}
          {MEDICION.ejemplo
            ? "Así se ve una mejora típica (ejemplo ilustrativo)."
            : "Así cambió en uno de nuestros proyectos."}
        </p>
      </div>
      <DecayChart antes={MEDICION.antes} despues={MEDICION.despues} />
    </div>
  );
}
