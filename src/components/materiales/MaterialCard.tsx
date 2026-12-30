import type { Material } from "@/content/catalog";
import { AddServiceButton } from "@/components/cart/AddToCart";
import { FichaAcustica } from "@/components/products/FichaAcustica";
import { buttonClass } from "@/components/ui/button";
import { FotoFabricante } from "@/components/ui/FotoFabricante";
import { lanaDeRocaUrl } from "@/lib/whatsapp";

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
        {m.pagina === "lana-de-roca" ? (
          <a
            href={lanaDeRocaUrl(m.nombre)}
            target="_blank"
            rel="noopener"
            aria-label={`Pedir ${m.nombre} por WhatsApp`}
            className={buttonClass()}
          >
            Pedir por WhatsApp
          </a>
        ) : (
          <AddServiceButton
            id={m.id}
            nombre={m.nombre}
            detalle="Dentro de un proyecto"
            texto="Sumar a mi proyecto"
          />
        )}
      </div>
    </article>
  );
}
