import Link from "next/link";
import { getCatalog } from "@/content/catalog";
import { AddServiceButton } from "@/components/cart/AddToCart";
import { FichaAcustica } from "@/components/products/FichaAcustica";
import { buttonClass } from "@/components/ui/button";
import { FotoFabricante } from "@/components/ui/FotoFabricante";
import { Section, SectionHead } from "@/components/ui/Section";

// Productos de otros fabricantes, ordenados por lo que el cliente quiere resolver.
export function Complementos() {
  const { complementos } = getCatalog();
  if (!complementos.length) return null;
  return (
    <Section id="complementos">
      <SectionHead
        eyebrow="Complementos"
        title="Lo que un panel no resuelve."
        lead="No los fabricamos nosotros: los elegimos y los vendemos solos o dentro de tu proyecto."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {complementos.map((c) => (
          <article
            key={c.id}
            className="flex min-w-0 flex-col gap-4 rounded-card border border-line p-7"
          >
            <FotoFabricante src={c.imagen} alt={c.alt} />
            <div className="eyebrow">{c.necesidad}</div>
            <h3 className="text-[24px] font-light tracking-[-0.02em]">
              {c.nombre}
            </h3>
            <p className="text-muted">{c.resumen}</p>
            <p className="border-t border-line pt-4 text-small">
              {c.aclaracion}
            </p>
            {c.tecnico && <FichaAcustica tecnico={c.tecnico} />}
            <div className="mt-auto flex flex-wrap gap-3 pt-3">
              <AddServiceButton
                id={c.id}
                nombre={c.nombre}
                detalle="Material"
              />
              {c.enlace && (
                <Link
                  href={c.enlace}
                  aria-label={`Ver más sobre ${c.nombre}`}
                  className={buttonClass({ variant: "ghost" })}
                >
                  Ver más
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-muted">
        También conseguimos{" "}
        <Link href="/lana-de-roca" className="text-fg underline">
          lana de roca a pedido
        </Link>
        .
      </p>
    </Section>
  );
}
