// Un aplauso dibujado como nota de voz: cada barra es cuánto se escucha en ese
// instante. El largo sale del tiempo de reverberación (RT60), en segundos.
const BARRAS = 50;
const SEGUNDOS = 1.5;
const PASO = 10;
const ALTO = 72;
// Variación fija para que parezca una onda y no una escalera.
const ONDA = [1, 0.72, 0.9, 0.58, 0.84, 0.66, 0.95, 0.54];

const fmt = (seg: number) =>
  seg.toLocaleString("es-AR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  });

function Onda({
  nombre,
  rt60,
  color,
}: {
  nombre: string;
  rt60: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-small text-muted">{nombre}</span>
        <span className="text-[32px] leading-none font-light tracking-[-0.03em]">
          {fmt(rt60)} s
        </span>
      </div>
      <svg
        viewBox={`0 0 ${BARRAS * PASO} ${ALTO}`}
        aria-hidden="true"
        className="mt-3 block h-auto w-full"
      >
        {Array.from({ length: BARRAS }, (_, i) => {
          const nivel = 1 - (i * SEGUNDOS) / BARRAS / rt60;
          const h =
            nivel > 0 ? Math.max(6, ALTO * nivel * ONDA[i % ONDA.length]) : 4;
          return (
            <rect
              key={i}
              x={i * PASO + 2}
              y={((ALTO - h) / 2).toFixed(1)}
              width="6"
              height={h.toFixed(1)}
              rx={nivel > 0 ? 3 : 2}
              fill={nivel > 0 ? color : "var(--color-line)"}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function ClapChart({
  antes,
  despues,
}: {
  antes: number;
  despues: number;
}) {
  return (
    <div className="grid gap-9">
      <Onda nombre="Antes" rt60={antes} color="var(--color-muted)" />
      <Onda
        nombre="Con tratamiento"
        rt60={despues}
        color="var(--color-accent)"
      />
    </div>
  );
}
