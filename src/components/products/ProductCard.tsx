"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { Producto } from "@/content/catalog";
import { COLOR_A_ELECCION } from "@/content/site";
import { productItem } from "@/lib/cart";
import { formatARS } from "@/lib/cotizador";
import { buttonClass } from "@/components/ui/button";
import { controlClass, labelClass } from "@/components/ui/field";
import { QtyControl } from "@/components/ui/QtyControl";
import { cart } from "@/components/cart/cart-store";
import { FichaAcustica } from "./FichaAcustica";
import { COLOR_SIN_TELA, ProductShape } from "./ProductShape";

function Opcion({
  label,
  value,
  opciones,
  onChange,
}: {
  label: string;
  value: string;
  opciones: string[];
  onChange: (v: string) => void;
}) {
  const id = useId();
  if (opciones.length < 2)
    return (
      <p className="text-small">
        <span className="text-muted">{label}:</span> {value}
      </p>
    );
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={controlClass}
      >
        {opciones.map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>
    </div>
  );
}

// El título sigue el orden de la página: h4 dentro de un grupo, h3 suelto.
export function ProductCard({
  producto: p,
  titulo: Titulo = "h4",
}: {
  producto: Producto;
  titulo?: "h3" | "h4";
}) {
  const [medida, setMedida] = useState(p.medidas[0]);
  const [espesor, setEspesor] = useState(p.espesores[0] ?? "");
  const [qty, setQty] = useState(1);

  return (
    <article className="flex min-w-0 flex-col gap-3.5">
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-card bg-surface">
        {p.imagen ? (
          <Image
            src={p.imagen}
            alt={p.nombre}
            fill
            sizes="(min-width: 981px) 368px, (min-width: 721px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <ProductShape
            forma={p.forma}
            color={p.tela ? "#3A3D40" : COLOR_SIN_TELA}
            className="h-auto w-[72%] overflow-visible"
          />
        )}
      </div>
      <Titulo className="text-h3 leading-tight font-medium tracking-[-0.01em]">
        {p.nombre}
      </Titulo>
      <p className="text-small text-muted">
        {p.resumen} {p.detalle}
      </p>

      <FichaAcustica
        tecnico={p.tecnico}
        opcion={Math.max(0, p.espesores.indexOf(espesor))}
      />

      <div className="mt-1 grid gap-2.5">
        <Opcion
          label="Medida"
          value={medida}
          opciones={p.medidas}
          onChange={setMedida}
        />
        {espesor && (
          <Opcion
            label="Espesor"
            value={espesor}
            opciones={p.espesores}
            onChange={setEspesor}
          />
        )}
        {p.tela && (
          <p className="text-small">
            <span className="text-muted">Tela:</span>{" "}
            {COLOR_A_ELECCION.toLowerCase()}
          </p>
        )}
        {p.precioDesde && (
          <p className="font-medium">Desde {formatARS(p.precioDesde)}</p>
        )}
      </div>

      <div className="mt-auto flex items-center gap-2.5 pt-1.5">
        <QtyControl
          value={qty}
          onChange={(d) => setQty((q) => Math.max(1, q + d))}
        />
        <button
          type="button"
          aria-label={`Agregar ${p.nombre}`}
          onClick={() =>
            cart.add(productItem(p, { medida, espesor, tela: p.tela }, qty))
          }
          className={buttonClass({
            size: "sm",
            className: "flex-1 justify-center",
          })}
        >
          Agregar
        </button>
      </div>
    </article>
  );
}
