import type { Producto } from "@/content/catalog";
import {
  absorcion,
  BANDAS,
  difusion,
  usoSegunNrc,
  type Uso,
} from "@/lib/acustica";

const USOS: Record<Uso, string> = {
  tratamiento: "Tratamiento acústico",
  voz: "Control de la voz",
  estetico: "Estético",
};
const coma = (n: number) => n.toFixed(2).replace(".", ",");
const hz = (f: number) => (f >= 1000 ? `${f / 1000}k` : String(f));

function Dato({
  uso,
  titulo,
  valor,
  children,
}: {
  uso: string;
  titulo: string;
  valor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card bg-surface p-4">
      <div className="text-[13px] font-medium text-accent">{uso}</div>
      <div className="mt-1 flex items-baseline justify-between gap-3">
        <span className="text-small text-muted">{titulo}</span>
        <span className="text-xl font-medium whitespace-nowrap tabular-nums">
          {valor}
        </span>
      </div>
      {children}
    </div>
  );
}

// Barras por banda de octava, de 0 a 1.
function Curva({ bandas, nota }: { bandas: number[]; nota: string }) {
  return (
    <>
      <dl className="mt-3 grid grid-cols-6 gap-1.5 text-center text-xs tabular-nums">
        {BANDAS.map((f, i) => (
          <div key={f} className="flex flex-col-reverse">
            <dt className="text-muted">{hz(f)}</dt>
            <dd>
              {coma(bandas[i])}
              <span
                aria-hidden="true"
                className="mt-1 flex h-10 items-end bg-line"
              >
                <span
                  className="w-full bg-accent"
                  style={{ height: `${Math.round(bandas[i] * 100)}%` }}
                />
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-muted">{nota}</p>
    </>
  );
}

const NOTAS = {
  pared: "Absorción por frecuencia (Hz).",
  esquina: "Absorción por frecuencia (Hz), cruzada en la esquina.",
  libre: "Absorción por frecuencia (Hz), por cada cara.",
};

export function FichaAcustica({
  tecnico: t,
  opcion = 0,
}: {
  tecnico: Producto["tecnico"];
  opcion?: number; // posición del espesor elegido
}) {
  if (t.tipo === "difusor") {
    const { bandas, desdeHz } = difusion(t);
    return (
      <Dato
        uso="Difusión"
        titulo="Reparte desde (estimado)"
        valor={`${desdeHz.toLocaleString("es-AR")} Hz`}
      >
        <Curva
          bandas={bandas}
          nota="Difusión por frecuencia (Hz). 0 refleja como una pared lisa; 1 reparte parejo."
        />
      </Dato>
    );
  }

  const { bandas, nrc } = absorcion(t.armados[opcion], t.montaje);
  // Un panel colgado trabaja con las dos caras.
  const uso = usoSegunNrc(t.montaje === "libre" ? nrc * 2 : nrc);
  return (
    <Dato uso={USOS[uso]} titulo="NRC estimado" valor={coma(nrc)}>
      <Curva bandas={bandas} nota={NOTAS[t.montaje]} />
    </Dato>
  );
}
