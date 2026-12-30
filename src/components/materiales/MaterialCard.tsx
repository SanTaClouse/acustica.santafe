import type { Material } from "@/content/catalog";
import { AddServiceButton } from "@/components/cart/AddToCart";
import { FichaAcustica } from "@/components/products/FichaAcustica";
import { FotoFabricante } from "@/components/ui/FotoFabricante";

export function MaterialCard({ material: m }: { material: Material }) {
  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-card border border-line p-7">
      {m.imagen && <FotoFabricante src={m.imagen} alt={m.alt ?? m.nombre} />}
      <div className="eyebrow">{m.necesidad}</div>
      <h3 className="text-[24px] font-light tracking-[-0.02em]">{m.nombre}</h3>
      <p className="text-muted">{m.resumen}</p>
      <dl className="text-small">
        {m.datos.map(([nombre, valor]) => (
          <div
            key={nombre}
            className="grid grid-cols-[7.5rem_1fr] gap-3 border-t border-line py-2.5"
          >
            <dt className="text-muted">{nombre}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
      {m.tecnico && <FichaAcustica tecnico={m.tecnico} />}
      <div className="mt-auto pt-3">
        <AddServiceButton id={m.id} nombre={m.nombre} detalle="Material" />
      </div>
    </article>
  );
}
