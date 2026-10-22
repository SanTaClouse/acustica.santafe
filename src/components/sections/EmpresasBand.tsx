import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";

const RUBROS = [
  "Oficinas y coworkings",
  "Salas de reunión",
  "Restaurantes y bares",
  "Auditorios",
  "Colegios y universidades",
  "Productoras",
];

// Puerta de entrada de la home a /empresas.
export function EmpresasBand() {
  return (
    <Container className="pt-(--section)">
      <div className="grid gap-10 rounded-card bg-surface p-[clamp(28px,5vw,64px)] lg:grid-cols-[1.2fr_1fr] lg:items-end [&>*]:min-w-0">
        <div>
          <div className="eyebrow">Empresas e instituciones</div>
          <h2 className="mt-4.5">
            Proyectos completos, de la medición a la obra.
          </h2>
          <p className="mt-6 lead">
            Relevamos el espacio, presentamos una propuesta con render 3D,
            fabricamos a medida, instalamos y verificamos el resultado con una
            medición final.
          </p>
        </div>
        <div>
          <ul className="flex flex-wrap gap-2">
            {RUBROS.map((r) => (
              <li
                key={r}
                className="rounded-full border border-line px-3.5 py-1.5 text-sm"
              >
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/empresas#propuesta" className={buttonClass()}>
              Pedir una propuesta
            </Link>
            <Link
              href="/empresas"
              className={buttonClass({ variant: "ghost" })}
            >
              Cómo trabajamos con empresas
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
