import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-(--section)">
      <div className="eyebrow">Error 404</div>
      <h1 className="mt-5.5 mb-6.5 max-w-[16ch]">Esta página no existe.</h1>
      <p className="lead">
        Puede que el enlace esté mal escrito o que la página se haya movido.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className={buttonClass()}>
          Ir al inicio
        </Link>
        <Link href="/empresas" className={buttonClass({ variant: "ghost" })}>
          Proyectos para empresas
        </Link>
      </div>
    </Container>
  );
}
