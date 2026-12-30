"use client";

import Image from "next/image";
import type { Kit } from "@/content/catalog";
import { COLOR_A_ELECCION } from "@/content/site";
import { absorcion } from "@/lib/acustica";
import { kitItem } from "@/lib/cart";
import { formatARS } from "@/lib/cotizador";
import { cart } from "@/components/cart/cart-store";
import { buttonClass } from "@/components/ui/button";

export function KitCard({ kit: k }: { kit: Kit }) {
  return (
    <article className="flex min-w-0 flex-col gap-3.5">
      {k.imagen && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-surface">
          <Image
            src={k.imagen}
            alt={`${k.nombre} instalado en una sala`}
            fill
            sizes="(min-width: 981px) 368px, (min-width: 721px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <h3>{k.nombre}</h3>
      <p className="text-small text-muted">{k.resumen}</p>
      <div className="text-small">
        <div className="font-medium">Qué incluye</div>
        <ul className="mt-1.5">
          {k.piezas.map((p) => (
            <li
              key={p.nombre}
              className="flex gap-3.5 border-t border-line py-3"
            >
              {p.foto && (
                <Image
                  src={p.foto}
                  alt={p.nombre}
                  width={88}
                  height={88}
                  className="size-22 flex-none rounded-card object-cover"
                />
              )}
              <div className="min-w-0">
                <div className="font-medium">
                  {p.cantidad} × {p.nombre}
                </div>
                <div>{p.medida}</div>
                <div className="text-muted">{p.armado}</div>
                {p.tecnico && (
                  <div className="text-muted">
                    NRC estimado:{" "}
                    {absorcion(p.tecnico, "pared")
                      .nrc.toFixed(2)
                      .replace(".", ",")}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-line pt-2 text-muted">
          {COLOR_A_ELECCION}
        </p>
      </div>
      <div className="mt-auto grid gap-2.5 pt-1.5">
        {k.precioDesde && (
          <p className="font-medium">Desde {formatARS(k.precioDesde)}</p>
        )}
        <button
          type="button"
          aria-label={`Agregar ${k.nombre}`}
          onClick={() => cart.add(kitItem(k))}
          className={buttonClass({ size: "sm", className: "justify-center" })}
        >
          Agregar
        </button>
      </div>
    </article>
  );
}
