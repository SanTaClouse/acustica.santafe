"use client";

import { useState } from "react";
import type { Categoria, Producto } from "@/content/catalog";
import { ProductCard } from "./ProductCard";

// Los grupos filtrados se ocultan en lugar de desmontarse: así cada tarjeta
// conserva la medida y cantidad elegidas, y todas quedan en el HTML.
// Las páginas por rubro muestran una selección corta, sin filtros.
export function ProductCatalog({
  productos,
  categorias,
  filtros = true,
}: {
  productos: Producto[];
  categorias: Categoria[];
  filtros?: boolean;
}) {
  const [filtro, setFiltro] = useState("todos");
  const grupos = categorias
    .map((c) => ({
      ...c,
      productos: productos.filter((p) => p.categoria === c.id),
    }))
    .filter((c) => c.productos.length);

  return (
    <>
      {filtros && (
        <div
          role="group"
          aria-label="Filtrar por categoría"
          className="mb-12 flex flex-wrap gap-2"
        >
          {[{ id: "todos", nombre: "Todos" }, ...grupos].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === filtro}
              onClick={() => setFiltro(c.id)}
              className="rounded-full border border-line px-4.5 py-2.75 text-sm leading-none font-medium text-muted aria-pressed:border-fg aria-pressed:text-fg"
            >
              {c.nombre}
            </button>
          ))}
        </div>
      )}
      {!filtros && (
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {productos.map((p) => (
            <ProductCard key={p.id} producto={p} titulo="h3" />
          ))}
        </div>
      )}
      <div className="grid gap-20">
        {filtros &&
          grupos.map((c) => (
            <div key={c.id} hidden={filtro !== "todos" && c.id !== filtro}>
              <div className="mb-8 border-t border-fg pt-6">
                <h3 className="text-[32px] font-light tracking-[-0.02em]">
                  {c.nombre}
                </h3>
                <p className="mt-2 max-w-[60ch] text-muted">{c.resumen}</p>
              </div>
              <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {c.productos.map((p) => (
                  <ProductCard key={p.id} producto={p} />
                ))}
              </div>
            </div>
          ))}
      </div>
      <p className="mt-12 max-w-[75ch] text-sm text-muted">
        <b className="font-medium text-fg">Sobre los datos acústicos.</b> El NRC
        va de 0 (refleja todo) a 1 (absorbe todo). Las curvas de absorción y de
        difusión son estimaciones por cálculo, según el material y las medidas,
        no ensayos de laboratorio. El resultado real depende de la sala: por eso
        medimos antes y después.
      </p>
    </>
  );
}
