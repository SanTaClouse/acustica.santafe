import Image from "next/image";
import Link from "next/link";
import foto from "@/assets/empresas-band.jpg";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";

// Puerta de entrada de la home a /empresas. Render ilustrativo.
export function EmpresasBand() {
  return (
    <Container className="pt-(--section)">
      <div className="grid overflow-hidden rounded-card bg-surface lg:grid-cols-2 [&>*]:min-w-0">
        <Image
          src={foto}
          alt="Sala de reuniones con una nube acústica suspendida sobre la mesa"
          sizes="(min-width: 1024px) 50vw, 100vw"
          placeholder="blur"
          className="aspect-[4/3] h-full w-full object-cover object-[50%_25%]"
        />
        <div className="flex flex-col justify-center p-[clamp(28px,5vw,64px)]">
          <div className="eyebrow">Empresas e instituciones</div>
          <h2 className="mt-4.5">¿Un proyecto para tu empresa?</h2>
          <p className="mt-6 lead">
            Oficinas, restaurantes, auditorios y productoras. Nos encargamos de
            todo, de la medición a la instalación.
          </p>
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
